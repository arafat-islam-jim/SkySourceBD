import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";
import { slugify } from "@/lib/format";

const catSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  parentId: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
});

export async function GET(req: Request) {
  const guard = await requirePermission(req, "categories", "read");
  if (guard.error) return guard.error;
  const items = await prisma.category.findMany({
    include: {
      parent: { select: { id: true, name: true } },
      _count: { select: { products: true, children: true } },
    },
    orderBy: [{ parentId: "asc" }, { name: "asc" }],
  });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const guard = await requirePermission(req, "categories", "write");
  if (guard.error) return guard.error;
  const parsed = catSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid category data" }, { status: 400 });

  const slug = slugify(parsed.data.name) + "-" + Date.now().toString(36).slice(-3);
  const item = await prisma.category.create({
    data: {
      name: parsed.data.name,
      slug,
      description: parsed.data.description || null,
      imageUrl: parsed.data.imageUrl || null,
      parentId: parsed.data.parentId || null,
      status: parsed.data.status,
    },
  });
  await logActivity({
    adminId: guard.auth.admin.id,
    action: "CREATE",
    module: "categories",
    entityId: item.id,
    details: `Created category ${item.name}`,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json(item, { status: 201 });
}
