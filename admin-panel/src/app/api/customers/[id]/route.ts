import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const patchSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().min(6).optional(),
  status: z.enum(["ACTIVE", "BLOCKED"]).optional(),
  notes: z.string().optional().nullable(),
});

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "customers", "read");
  if (guard.error) return guard.error;
  const { id } = await params;

  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      addresses: true,
      orders: {
        orderBy: { createdAt: "desc" },
        include: { items: true },
      },
      reviews: { include: { product: { select: { name: true } } } },
    },
  });
  if (!customer) return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  return NextResponse.json(customer);
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "customers", "write");
  if (guard.error) return guard.error;
  const { id } = await params;

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const updated = await prisma.customer.update({ where: { id }, data: parsed.data });
  await logActivity({
    adminId: guard.auth.admin.id,
    action: "UPDATE",
    module: "customers",
    entityId: id,
    details: `Updated customer ${updated.name} (status: ${updated.status})`,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json(updated);
}
