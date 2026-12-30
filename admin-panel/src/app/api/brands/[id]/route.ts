import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const patchSchema = z.object({
  name: z.string().min(2).optional(),
  logoUrl: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "brands", "write");
  if (guard.error) return guard.error;
  const { id } = await params;
  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const item = await prisma.brand.update({ where: { id }, data: parsed.data });
  await logActivity({ adminId: guard.auth.admin.id, action: "UPDATE", module: "brands", entityId: id, details: `Updated brand ${item.name}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "brands", "delete");
  if (guard.error) return guard.error;
  const { id } = await params;
  await prisma.brand.delete({ where: { id } });
  await logActivity({ adminId: guard.auth.admin.id, action: "DELETE", module: "brands", entityId: id, details: `Deleted brand ${id}`, ipAddress: getClientIp(req) });
  return NextResponse.json({ ok: true });
}
