import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { createNotification, logActivity } from "@/lib/audit";

const adjustSchema = z.object({
  productId: z.string(),
  mode: z.enum(["ADD", "REMOVE", "SET"]),
  quantity: z.coerce.number().int().nonnegative(),
  reason: z.string().min(2),
  reference: z.string().optional(),
  reorderLevel: z.coerce.number().int().nonnegative().optional(),
});

export async function GET(req: Request) {
  const guard = await requirePermission(req, "inventory", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const filter = searchParams.get("filter") || "ALL";
  const q = (searchParams.get("q") || "").trim();

  const where: Record<string, unknown> = {};
  if (q) {
    where.OR = [{ name: { contains: q } }, { sku: { contains: q } }];
  }
  if (filter === "OUT") where.stockQty = 0;
  if (filter === "LOW") where.AND = [{ stockQty: { gt: 0 } }, { stockQty: { lte: 10 } }];

  const [products, history] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { name: true } }, inventory: true, images: { take: 1 } },
      orderBy: { stockQty: "asc" },
    }),
    prisma.stockHistory.findMany({
      include: {
        product: { select: { name: true, sku: true } },
        admin: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 40,
    }),
  ]);

  const summary = {
    totalSkus: products.length,
    totalUnits: products.reduce((s, p) => s + p.stockQty, 0),
    lowStock: products.filter((p) => p.stockQty > 0 && p.stockQty <= p.lowStockLevel).length,
    outOfStock: products.filter((p) => p.stockQty === 0).length,
  };

  return NextResponse.json({ products, history, summary });
}

export async function POST(req: Request) {
  const guard = await requirePermission(req, "inventory", "write");
  if (guard.error) return guard.error;

  const parsed = adjustSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid stock adjustment" }, { status: 400 });

  const { productId, mode, quantity, reason, reference, reorderLevel } = parsed.data;
  const prod = await prisma.product.findUnique({ where: { id: productId } });
  if (!prod) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  const prev = prod.stockQty;
  const next = mode === "ADD" ? prev + quantity : mode === "REMOVE" ? Math.max(0, prev - quantity) : quantity;
  const newStatus = next === 0 ? "OUT_OF_STOCK" : prod.status === "OUT_OF_STOCK" ? "ACTIVE" : prod.status;

  await prisma.product.update({
    where: { id: productId },
    data: {
      stockQty: next,
      lowStockLevel: reorderLevel ?? prod.lowStockLevel,
      status: newStatus,
    },
  });

  await prisma.inventory.upsert({
    where: { productId },
    update: {
      availableQty: next,
      reorderLevel: reorderLevel ?? prod.lowStockLevel,
      lastRestocked: mode === "ADD" ? new Date() : undefined,
    },
    create: {
      productId,
      sku: prod.sku,
      availableQty: next,
      reorderLevel: reorderLevel ?? prod.lowStockLevel,
      lastRestocked: new Date(),
    },
  });

  const log = await prisma.stockHistory.create({
    data: {
      productId,
      adminId: guard.auth.admin.id,
      changeType: mode === "ADD" ? "RESTOCK" : mode === "REMOVE" ? "DEDUCTION" : "ADJUSTMENT",
      quantityDiff: next - prev,
      previousQty: prev,
      newQty: next,
      reason,
      reference: reference || null,
    },
  });

  if (next <= (reorderLevel ?? prod.lowStockLevel)) {
    await createNotification({
      type: "STOCK",
      title: next === 0 ? "Out of Stock Alert" : "Low Stock Alert",
      message: `${prod.name} (${prod.sku}) now has ${next} units available.`,
      link: "/inventory",
    });
  }

  await logActivity({
    adminId: guard.auth.admin.id,
    action: "STOCK_ADJUST",
    module: "inventory",
    entityId: productId,
    details: `${prod.sku}: ${prev} -> ${next} (${reason})`,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ ok: true, previousQty: prev, newQty: next, log });
}
