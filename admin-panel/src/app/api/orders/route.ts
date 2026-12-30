import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "orders", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const status = searchParams.get("status") || "";
  const paymentStatus = searchParams.get("paymentStatus") || "";
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "12", 10)));

  const where: Record<string, unknown> = {};
  if (q) {
    where.OR = [
      { orderNumber: { contains: q } },
      { trackingNumber: { contains: q } },
      { customer: { name: { contains: q } } },
      { customer: { email: { contains: q } } },
    ];
  }
  if (status && status !== "ALL") where.status = status;
  if (paymentStatus && paymentStatus !== "ALL") where.paymentStatus = paymentStatus;

  const [total, items, countsRaw] = await Promise.all([
    prisma.order.count({ where }),
    prisma.order.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true, email: true, phone: true } },
        address: true,
        items: true,
        payments: true,
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);

  const counts: Record<string, number> = {};
  for (const c of countsRaw) counts[c.status] = c._count._all;

  return NextResponse.json({
    items,
    counts,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
}
