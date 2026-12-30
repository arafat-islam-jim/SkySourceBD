import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const schema = z.object({
  name: z.string().min(2),
  region: z.string().min(2),
  insideCityCharge: z.coerce.number().nonnegative(),
  outsideCityCharge: z.coerce.number().nonnegative(),
  freeShippingMin: z.coerce.number().nonnegative().optional().nullable(),
  partnerName: z.string().optional().nullable(),
  estimatedDays: z.string().default("2-4 Business Days"),
  status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
});

export async function GET(req: Request) {
  const guard = await requirePermission(req, "shipping", "read");
  if (guard.error) return guard.error;
  const [zones, shipments] = await Promise.all([
    prisma.shippingZone.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.order.findMany({
      where: { status: { in: ["CONFIRMED", "PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"] } },
      include: { customer: { select: { name: true } }, shippingZone: { select: { name: true } } },
      orderBy: { updatedAt: "desc" },
      take: 25,
    }),
  ]);
  return NextResponse.json({ zones, shipments });
}

export async function POST(req: Request) {
  const guard = await requirePermission(req, "shipping", "write");
  if (guard.error) return guard.error;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid zone data" }, { status: 400 });

  const zone = await prisma.shippingZone.create({ data: parsed.data });
  await logActivity({ adminId: guard.auth.admin.id, action: "CREATE", module: "shipping", entityId: zone.id, details: `Created zone ${zone.name}`, ipAddress: getClientIp(req) });
  return NextResponse.json(zone, { status: 201 });
}
