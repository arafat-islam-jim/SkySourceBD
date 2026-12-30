import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const patchSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  parentId: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "categories", "write");
  if (guard.error) return guard.error;
  const { id } = await params;
  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const item = await prisma.category.update({
    where: { id },
    data: { ...parsed.data, parentId: parsed.data.parentId === id ? null : parsed.data.parentId },
  });
  await logActivity({ adminId: guard.auth.admin.id, action: "UPDATE", module: "categories", entityId: id, details: `Updated ${item.name}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "categories", "delete");
  if (guard.error) return guard.error;
  const { id } = await params;
  await prisma.category.delete({ where: { id } });
  await logActivity({ adminId: guard.auth.admin.id, action: "DELETE", module: "categories", entityId: id, details: `Deleted category ${id}`, ipAddress: getClientIp(req) });
  return NextResponse.json({ ok: true });
}
