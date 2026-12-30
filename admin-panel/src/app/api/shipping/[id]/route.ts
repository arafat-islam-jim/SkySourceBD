import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const patchSchema = z.object({
  name: z.string().min(2).optional(),
  region: z.string().min(2).optional(),
  insideCityCharge: z.coerce.number().nonnegative().optional(),
  outsideCityCharge: z.coerce.number().nonnegative().optional(),
  freeShippingMin: z.coerce.number().nonnegative().optional().nullable(),
  partnerName: z.string().optional().nullable(),
  estimatedDays: z.string().optional(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "shipping", "write");
  if (guard.error) return guard.error;
  const { id } = await params;
  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid zone data" }, { status: 400 });

  const item = await prisma.shippingZone.update({ where: { id }, data: parsed.data });
  await logActivity({ adminId: guard.auth.admin.id, action: "UPDATE", module: "shipping", entityId: id, details: `Updated shipping zone ${item.name}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "shipping", "delete");
  if (guard.error) return guard.error;
  const { id } = await params;
  await prisma.shippingZone.delete({ where: { id } });
  await logActivity({ adminId: guard.auth.admin.id, action: "DELETE", module: "shipping", entityId: id, details: `Deleted zone ${id}`, ipAddress: getClientIp(req) });
  return NextResponse.json({ ok: true });
}
