import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "content", "read");
  if (guard.error) return guard.error;

  const [banners, blocks, highlights] = await Promise.all([
    prisma.banner.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
    prisma.contentBlock.findMany({ orderBy: { key: "asc" } }),
    prisma.product.findMany({
      select: { id: true, name: true, sku: true, isFeatured: true, isBestSeller: true, isNewArrival: true, isFlashSale: true },
      orderBy: { name: "asc" },
    }),
  ]);
  return NextResponse.json({ banners, blocks, highlights });
}

const bannerSchema = z.object({
  id: z.string().optional(),
  kind: z.literal("BANNER"),
  title: z.string().min(2),
  subtitle: z.string().optional().nullable(),
  type: z.enum(["HERO", "PROMO"]).default("HERO"),
  imageUrl: z.string().min(1),
  linkUrl: z.string().optional().nullable(),
  sortOrder: z.coerce.number().int().default(0),
  status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
});

const blockSchema = z.object({
  kind: z.literal("BLOCK"),
  key: z.string().min(2),
  title: z.string().min(2),
  body: z.string(),
});

const flagSchema = z.object({
  kind: z.literal("PRODUCT_FLAGS"),
  productId: z.string(),
  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isFlashSale: z.boolean().optional(),
});

export async function POST(req: Request) {
  const guard = await requirePermission(req, "content", "write");
  if (guard.error) return guard.error;

  const body = await req.json();
  if (body.kind === "BANNER") {
    const parsed = bannerSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid banner" }, { status: 400 });
    const { id, kind: _k, ...data } = parsed.data;
    const item = id
      ? await prisma.banner.update({ where: { id }, data })
      : await prisma.banner.create({ data });
    await logActivity({ adminId: guard.auth.admin.id, action: id ? "UPDATE" : "CREATE", module: "content", entityId: item.id, details: `Banner ${item.title}`, ipAddress: getClientIp(req) });
    return NextResponse.json(item);
  }

  if (body.kind === "BLOCK") {
    const parsed = blockSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid content block" }, { status: 400 });
    const item = await prisma.contentBlock.upsert({
      where: { key: parsed.data.key },
      update: { title: parsed.data.title, body: parsed.data.body },
      create: { key: parsed.data.key, title: parsed.data.title, body: parsed.data.body },
    });
    await logActivity({ adminId: guard.auth.admin.id, action: "UPDATE", module: "content", entityId: item.id, details: `Updated content block ${item.key}`, ipAddress: getClientIp(req) });
    return NextResponse.json(item);
  }

  if (body.kind === "PRODUCT_FLAGS") {
    const parsed = flagSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid flags" }, { status: 400 });
    const { kind: _k, productId, ...flags } = parsed.data;
    const item = await prisma.product.update({ where: { id: productId }, data: flags });
    return NextResponse.json(item);
  }

  return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
}

export async function DELETE(req: Request) {
  const guard = await requirePermission(req, "content", "delete");
  if (guard.error) return guard.error;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing banner id" }, { status: 400 });
  await prisma.banner.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
