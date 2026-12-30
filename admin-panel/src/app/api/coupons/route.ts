import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const schema = z.object({
  code: z.string().min(3),
  description: z.string().optional().nullable(),
  discountType: z.enum(["PERCENTAGE", "FIXED"]),
  discountValue: z.coerce.number().positive(),
  minOrderAmount: z.coerce.number().nonnegative().default(0),
  maxDiscount: z.coerce.number().nonnegative().optional().nullable(),
  usageLimit: z.coerce.number().int().positive().optional().nullable(),
  expiresAt: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
});

export async function GET(req: Request) {
  const guard = await requirePermission(req, "coupons", "read");
  if (guard.error) return guard.error;
  const items = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const guard = await requirePermission(req, "coupons", "write");
  if (guard.error) return guard.error;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid coupon details" }, { status: 400 });

  const item = await prisma.coupon.create({
    data: {
      ...parsed.data,
      code: parsed.data.code.toUpperCase().trim(),
      expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
    },
  });
  await logActivity({ adminId: guard.auth.admin.id, action: "CREATE", module: "coupons", entityId: item.id, details: `Created coupon ${item.code}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item, { status: 201 });
}
