import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const patchSchema = z.object({
  code: z.string().min(3).optional(),
  description: z.string().optional().nullable(),
  discountType: z.enum(["PERCENTAGE", "FIXED"]).optional(),
  discountValue: z.coerce.number().positive().optional(),
  minOrderAmount: z.coerce.number().nonnegative().optional(),
  maxDiscount: z.coerce.number().nonnegative().optional().nullable(),
  usageLimit: z.coerce.number().int().positive().optional().nullable(),
  expiresAt: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "coupons", "write");
  if (guard.error) return guard.error;
  const { id } = await params;
  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const item = await prisma.coupon.update({
    where: { id },
    data: {
      ...parsed.data,
      code: parsed.data.code ? parsed.data.code.toUpperCase() : undefined,
      expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : undefined,
    },
  });
  await logActivity({ adminId: guard.auth.admin.id, action: "UPDATE", module: "coupons", entityId: id, details: `Updated coupon ${item.code}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "coupons", "delete");
  if (guard.error) return guard.error;
  const { id } = await params;
  await prisma.coupon.delete({ where: { id } });
  await logActivity({ adminId: guard.auth.admin.id, action: "DELETE", module: "coupons", entityId: id, details: `Deleted coupon ${id}`, ipAddress: getClientIp(req) });
  return NextResponse.json({ ok: true });
}
