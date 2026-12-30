import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  sku: z.string().min(2).optional(),
  description: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  subcategory: z.string().optional().nullable(),
  brandId: z.string().optional().nullable(),
  regularPrice: z.coerce.number().positive().optional(),
  discountPrice: z.coerce.number().nonnegative().optional().nullable(),
  stockQty: z.coerce.number().int().nonnegative().optional(),
  lowStockLevel: z.coerce.number().int().nonnegative().optional(),
  size: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isFlashSale: z.boolean().optional(),
  status: z.enum(["ACTIVE", "DRAFT", "OUT_OF_STOCK", "ARCHIVED"]).optional(),
  images: z.array(z.string()).optional(),
  variants: z
    .array(
      z.object({
        sku: z.string().min(1),
        size: z.string().optional().nullable(),
        color: z.string().optional().nullable(),
        price: z.coerce.number().nonnegative(),
        stockQty: z.coerce.number().int().nonnegative(),
      })
    )
    .optional(),
});

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "products", "read");
  if (guard.error) return guard.error;
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      brand: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: true,
      inventory: true,
      stockHistory: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
  if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "products", "write");
  if (guard.error) return guard.error;
  const { id } = await params;

  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid product data", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { images, variants, ...data } = parsed.data;
  const updated = await prisma.product.update({
    where: { id },
    data: {
      ...data,
      sku: data.sku ? data.sku.toUpperCase() : undefined,
      ...(images
        ? {
            images: {
              deleteMany: {},
              create: images.map((url, idx) => ({
                url,
                alt: data.name ?? existing.name,
                isPrimary: idx === 0,
                sortOrder: idx,
              })),
            },
          }
        : {}),
      ...(variants
        ? {
            variants: {
              deleteMany: {},
              create: variants.map((v) => ({
                sku: v.sku.toUpperCase(),
                size: v.size || null,
                color: v.color || null,
                price: v.price,
                stockQty: v.stockQty,
              })),
            },
          }
        : {}),
    },
    include: { category: true, brand: true, images: true, variants: true },
  });

  if (typeof data.stockQty === "number" && data.stockQty !== existing.stockQty) {
    await prisma.inventory.upsert({
      where: { productId: id },
      update: { availableQty: data.stockQty },
      create: { productId: id, sku: updated.sku, availableQty: data.stockQty, reorderLevel: updated.lowStockLevel },
    });
    await prisma.stockHistory.create({
      data: {
        productId: id,
        adminId: guard.auth.admin.id,
        changeType: data.stockQty > existing.stockQty ? "RESTOCK" : "ADJUSTMENT",
        quantityDiff: data.stockQty - existing.stockQty,
        previousQty: existing.stockQty,
        newQty: data.stockQty,
        reason: "Updated from product editor",
      },
    });
  }

  await logActivity({
    adminId: guard.auth.admin.id,
    action: "UPDATE",
    module: "products",
    entityId: id,
    details: `Updated product ${updated.name}`,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "products", "delete");
  if (guard.error) return guard.error;
  const { id } = await params;

  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  await prisma.product.delete({ where: { id } });
  await logActivity({
    adminId: guard.auth.admin.id,
    action: "DELETE",
    module: "products",
    entityId: id,
    details: `Deleted product ${existing.name} (${existing.sku})`,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ ok: true });
}
