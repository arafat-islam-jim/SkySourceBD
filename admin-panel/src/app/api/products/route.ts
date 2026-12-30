import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { createNotification, logActivity } from "@/lib/audit";
import { slugify } from "@/lib/format";

const productSchema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  description: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  subcategory: z.string().optional().nullable(),
  brandId: z.string().optional().nullable(),
  regularPrice: z.coerce.number().positive(),
  discountPrice: z.coerce.number().nonnegative().optional().nullable(),
  stockQty: z.coerce.number().int().nonnegative().default(0),
  lowStockLevel: z.coerce.number().int().nonnegative().default(10),
  size: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  isFlashSale: z.boolean().default(false),
  status: z.enum(["ACTIVE", "DRAFT", "OUT_OF_STOCK", "ARCHIVED"]).default("ACTIVE"),
  images: z.array(z.string()).default([]),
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
    .default([]),
});

export async function GET(req: Request) {
  const guard = await requirePermission(req, "products", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const categoryId = searchParams.get("categoryId") || "";
  const brandId = searchParams.get("brandId") || "";
  const status = searchParams.get("status") || "";
  const featured = searchParams.get("featured") || "";
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "10", 10)));

  const where: Record<string, unknown> = {};
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { sku: { contains: q } },
      { subcategory: { contains: q } },
    ];
  }
  if (categoryId) where.categoryId = categoryId;
  if (brandId) where.brandId = brandId;
  if (status) where.status = status;
  if (featured === "true") where.isFeatured = true;

  const [total, items] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      include: {
        category: { select: { id: true, name: true } },
        brand: { select: { id: true, name: true } },
        images: { orderBy: { sortOrder: "asc" } },
        variants: true,
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);

  return NextResponse.json({
    items,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
}

export async function POST(req: Request) {
  const guard = await requirePermission(req, "products", "write");
  if (guard.error) return guard.error;

  const body = await req.json();

  // Support bulk actions cleanly
  if (body?.bulkAction) {
    const ids: string[] = Array.isArray(body.ids) ? body.ids : [];
    if (ids.length === 0) {
      return NextResponse.json({ error: "No products selected." }, { status: 400 });
    }
    if (body.bulkAction === "DELETE") {
      const delGuard = await requirePermission(req, "products", "delete");
      if (delGuard.error) return delGuard.error;
      await prisma.product.deleteMany({ where: { id: { in: ids } } });
      await logActivity({
        adminId: guard.auth.admin.id,
        action: "BULK_DELETE",
        module: "products",
        details: `Deleted ${ids.length} products`,
        ipAddress: getClientIp(req),
      });
      return NextResponse.json({ ok: true, count: ids.length });
    }
    if (["ACTIVE", "DRAFT", "ARCHIVED"].includes(body.bulkAction)) {
      await prisma.product.updateMany({
        where: { id: { in: ids } },
        data: { status: body.bulkAction },
      });
      await logActivity({
        adminId: guard.auth.admin.id,
        action: "BULK_STATUS",
        module: "products",
        details: `Set ${ids.length} products to ${body.bulkAction}`,
        ipAddress: getClientIp(req),
      });
      return NextResponse.json({ ok: true, count: ids.length });
    }
  }

  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const slugBase = slugify(d.name) || "product";
  const slug = `${slugBase}-${Date.now().toString(36).slice(-4)}`;

  try {
    const product = await prisma.product.create({
      data: {
        name: d.name,
        slug,
        sku: d.sku.toUpperCase(),
        description: d.description || null,
        categoryId: d.categoryId || null,
        subcategory: d.subcategory || null,
        brandId: d.brandId || null,
        regularPrice: d.regularPrice,
        discountPrice: d.discountPrice || null,
        stockQty: d.stockQty,
        lowStockLevel: d.lowStockLevel,
        size: d.size || null,
        color: d.color || null,
        isFeatured: d.isFeatured,
        isBestSeller: d.isBestSeller,
        isNewArrival: d.isNewArrival,
        isFlashSale: d.isFlashSale,
        status: d.stockQty === 0 ? "OUT_OF_STOCK" : d.status,
        images: {
          create: d.images.map((url, idx) => ({
            url,
            alt: d.name,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        },
        variants: {
          create: d.variants.map((v) => ({
            sku: v.sku.toUpperCase(),
            size: v.size || null,
            color: v.color || null,
            price: v.price,
            stockQty: v.stockQty,
          })),
        },
        inventory: {
          create: {
            sku: d.sku.toUpperCase(),
            availableQty: d.stockQty,
            reorderLevel: d.lowStockLevel,
            lastRestocked: new Date(),
          },
        },
      },
      include: { category: true, brand: true, images: true, variants: true },
    });

    await prisma.stockHistory.create({
      data: {
        productId: product.id,
        adminId: guard.auth.admin.id,
        changeType: "RESTOCK",
        quantityDiff: d.stockQty,
        previousQty: 0,
        newQty: d.stockQty,
        reason: "Product created",
      },
    });

    if (d.stockQty <= d.lowStockLevel) {
      await createNotification({
        type: "STOCK",
        title: "Low Stock Alert",
        message: `${product.name} (${product.sku}) has ${d.stockQty} units.`,
        link: "/inventory",
      });
    }

    await logActivity({
      adminId: guard.auth.admin.id,
      action: "CREATE",
      module: "products",
      entityId: product.id,
      details: `Created product ${product.name} (${product.sku})`,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error && err.message.includes("Unique") ? "SKU already exists." : "Failed to create product." },
      { status: 400 }
    );
  }
}
