import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";
import { slugify } from "@/lib/format";

const brandSchema = z.object({
  name: z.string().min(2),
  logoUrl: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
});

export async function GET(req: Request) {
  const guard = await requirePermission(req, "brands", "read");
  if (guard.error) return guard.error;
  const items = await prisma.brand.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const guard = await requirePermission(req, "brands", "write");
  if (guard.error) return guard.error;
  const parsed = brandSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid brand data" }, { status: 400 });

  const item = await prisma.brand.create({
    data: {
      name: parsed.data.name,
      slug: slugify(parsed.data.name) + "-" + Date.now().toString(36).slice(-3),
      logoUrl: parsed.data.logoUrl || null,
      description: parsed.data.description || null,
      status: parsed.data.status,
    },
  });
  await logActivity({ adminId: guard.auth.admin.id, action: "CREATE", module: "brands", entityId: item.id, details: `Created brand ${item.name}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item, { status: 201 });
}
