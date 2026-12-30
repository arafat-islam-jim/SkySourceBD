import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

function getDateRange(range: string | null, start: string | null, end: string | null) {
  const now = new Date();
  const startOfDay = (d: Date) => {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  };
  const endOfDay = (d: Date) => {
    const x = new Date(d);
    x.setHours(23, 59, 59, 999);
    return x;
  };

  switch (range) {
    case "today":
      return { from: startOfDay(now), to: endOfDay(now) };
    case "yesterday": {
      const y = new Date(now);
      y.setDate(y.getDate() - 1);
      return { from: startOfDay(y), to: endOfDay(y) };
    }
    case "7d": {
      const d = new Date(now);
      d.setDate(d.getDate() - 6);
      return { from: startOfDay(d), to: endOfDay(now) };
    }
    case "month": {
      const d = new Date(now.getFullYear(), now.getMonth(), 1);
      return { from: startOfDay(d), to: endOfDay(now) };
    }
    case "custom": {
      const f = start ? new Date(start) : new Date(now.getTime() - 29 * 86400000);
      const t = end ? new Date(end) : now;
      return { from: startOfDay(f), to: endOfDay(t) };
    }
    case "30d":
    default: {
      const d = new Date(now);
      d.setDate(d.getDate() - 29);
      return { from: startOfDay(d), to: endOfDay(now) };
    }
  }
}

export async function GET(req: Request) {
  const guard = await requirePermission(req, "dashboard", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "30d";
  const { from, to } = getDateRange(range, searchParams.get("start"), searchParams.get("end"));

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const [
    ordersInRange,
    allOrders,
    totalProducts,
    totalCustomers,
    lowStockProducts,
    recentOrders,
    recentCustomers,
    topItems,
    monthlyOrders,
    dailyOrders,
  ] = await Promise.all([
    prisma.order.findMany({
      where: { createdAt: { gte: from, lte: to } },
      select: { totalAmount: true, status: true, paymentStatus: true, createdAt: true },
    }),
    prisma.order.findMany({
      select: { totalAmount: true, status: true, paymentStatus: true },
    }),
    prisma.product.count(),
    prisma.customer.count(),
    prisma.product.findMany({
      where: { stockQty: { lte: 10 } },
      include: { category: true, images: { take: 1 } },
      orderBy: { stockQty: "asc" },
      take: 6,
    }),
    prisma.order.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: { customer: { select: { name: true, email: true } } },
    }),
    prisma.customer.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { orders: true } } },
    }),
    prisma.orderItem.groupBy({
      by: ["productId", "productName", "sku"],
      _sum: { quantity: true, lineTotal: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 6,
    }),
    prisma.order.aggregate({
      where: { createdAt: { gte: monthStart }, status: { not: "CANCELLED" } },
      _sum: { totalAmount: true },
    }),
    prisma.order.aggregate({
      where: { createdAt: { gte: todayStart }, status: { not: "CANCELLED" } },
      _sum: { totalAmount: true },
      _count: { _all: true },
    }),
  ]);

  const nonCancelledAll = allOrders.filter((o) => o.status !== "CANCELLED");
  const totalRevenue = nonCancelledAll.reduce((s, o) => s + o.totalAmount, 0);
  const totalSales = ordersInRange
    .filter((o) => o.status !== "CANCELLED")
    .reduce((s, o) => s + o.totalAmount, 0);

  const statusCounts = {
    pending: allOrders.filter((o) => ["NEW", "PENDING"].includes(o.status)).length,
    completed: allOrders.filter((o) => o.status === "DELIVERED").length,
    cancelled: allOrders.filter((o) => o.status === "CANCELLED").length,
    processing: allOrders.filter((o) => ["CONFIRMED", "PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY"].includes(o.status)).length,
    returns: allOrders.filter((o) => ["RETURN_REQUESTED", "REFUNDED"].includes(o.status)).length,
  };

  // Build daily revenue chart series within range
  const dayBuckets = new Map<string, { date: string; revenue: number; orders: number }>();
  for (const o of ordersInRange) {
    const key = o.createdAt.toISOString().slice(0, 10);
    const cur = dayBuckets.get(key) ?? { date: key, revenue: 0, orders: 0 };
    cur.orders += 1;
    if (o.status !== "CANCELLED") cur.revenue += o.totalAmount;
    dayBuckets.set(key, cur);
  }
  const revenueChart = Array.from(dayBuckets.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({
      ...d,
      label: new Date(d.date + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      revenue: Math.round(d.revenue),
    }));

  const orderStatusChart = [
    { name: "Delivered", value: statusCounts.completed, color: "#10b981" },
    { name: "In Progress", value: statusCounts.processing, color: "#0e6b7e" },
    { name: "Pending/New", value: statusCounts.pending, color: "#f58220" },
    { name: "Cancelled", value: statusCounts.cancelled, color: "#ef4444" },
    { name: "Returns", value: statusCounts.returns, color: "#8b5cf6" },
  ].filter((x) => x.value > 0);

  return NextResponse.json({
    range: { key: range, from: from.toISOString(), to: to.toISOString() },
    stats: {
      totalRevenue: Math.round(totalRevenue),
      totalSales: Math.round(totalSales),
      totalOrders: allOrders.length,
      rangeOrders: ordersInRange.length,
      totalProducts,
      totalCustomers,
      pendingOrders: statusCounts.pending,
      completedOrders: statusCounts.completed,
      cancelledOrders: statusCounts.cancelled,
      lowStockCount: lowStockProducts.length,
      monthlyRevenue: Math.round(monthlyOrders._sum.totalAmount ?? 0),
      dailySales: Math.round(dailyOrders._sum.totalAmount ?? 0),
      dailyOrderCount: dailyOrders._count._all,
    },
    charts: {
      revenueChart,
      orderStatusChart,
    },
    recentOrders,
    recentCustomers,
    bestSellingProducts: topItems.map((t) => ({
      productId: t.productId,
      name: t.productName,
      sku: t.sku,
      soldQty: t._sum.quantity ?? 0,
      revenue: Math.round(t._sum.lineTotal ?? 0),
    })),
    lowStockProducts,
  });
}
