import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "customers", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const status = searchParams.get("status") || "";
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "12", 10)));

  const where: Record<string, unknown> = {};
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { email: { contains: q } },
      { phone: { contains: q } },
    ];
  }
  if (status && status !== "ALL") where.status = status;

  const [total, items] = await Promise.all([
    prisma.customer.count({ where }),
    prisma.customer.findMany({
      where,
      include: {
        addresses: { take: 1, where: { isDefault: true } },
        orders: { select: { totalAmount: true, status: true, createdAt: true } },
        _count: { select: { orders: true, reviews: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);

  const enriched = items.map((c) => {
    const spent = c.orders
      .filter((o) => o.status !== "CANCELLED")
      .reduce((s, o) => s + o.totalAmount, 0);
    return {
      ...c,
      totalSpent: Math.round(spent),
    };
  });

  return NextResponse.json({
    items: enriched,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
}
