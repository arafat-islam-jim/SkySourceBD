import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "reports", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const report = searchParams.get("type") || "sales";

  if (report === "daily" || report === "weekly" || report === "monthly" || report === "yearly") {
    const orders = await prisma.order.findMany({
      where: { status: { not: "CANCELLED" } },
      select: { totalAmount: true, discountAmount: true, shippingCharge: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });

    const buckets = new Map<string, { orders: number; gross: number; discount: number; shipping: number }>();
    for (const o of orders) {
      const d = o.createdAt;
      let key = d.toISOString().slice(0, 10);
      if (report === "monthly") {
        key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      } else if (report === "yearly") {
        key = String(d.getFullYear());
      } else if (report === "weekly") {
        const start = new Date(d);
        start.setDate(d.getDate() - d.getDay());
        key = `Week of ${start.toISOString().slice(0, 10)}`;
      }
      const cur = buckets.get(key) ?? { orders: 0, gross: 0, discount: 0, shipping: 0 };
      cur.orders += 1;
      cur.gross += o.totalAmount;
      cur.discount += o.discountAmount;
      cur.shipping += o.shippingCharge;
      buckets.set(key, cur);
    }

    const label = report.charAt(0).toUpperCase() + report.slice(1);
    return NextResponse.json({
      title: `${label} Sales & Revenue Report`,
      headers: ["Period", "Orders", "Gross Revenue (BDT)", "Discounts (BDT)", "Shipping (BDT)"],
      rows: Array.from(buckets.entries()).map(([k, v]) => [
        k,
        v.orders,
        Math.round(v.gross),
        Math.round(v.discount),
        Math.round(v.shipping),
      ]),
    });
  }

  if (report === "best-sellers") {
    const items = await prisma.orderItem.groupBy({
      by: ["sku", "productName"],
      _sum: { quantity: true, lineTotal: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 50,
    });
    return NextResponse.json({
      title: "Best Selling Products Report",
      headers: ["Rank", "SKU", "Product Name", "Units Sold", "Total Revenue (BDT)"],
      rows: items.map((it, idx) => [
        idx + 1,
        it.sku,
        it.productName,
        it._sum.quantity ?? 0,
        Math.round(it._sum.lineTotal ?? 0),
      ]),
    });
  }

  if (report === "products") {
    const products = await prisma.product.findMany({
      include: { category: { select: { name: true } }, brand: { select: { name: true } } },
      orderBy: { stockQty: "desc" },
    });
    return NextResponse.json({
      title: "Product Report",
      headers: ["SKU", "Name", "Category", "Brand", "Regular Price", "Discount Price", "Stock", "Status"],
      rows: products.map((p) => [p.sku, p.name, p.category?.name ?? "", p.brand?.name ?? "", p.regularPrice, p.discountPrice ?? "", p.stockQty, p.status]),
    });
  }

  if (report === "customers") {
    const customers = await prisma.customer.findMany({ include: { orders: { select: { totalAmount: true, status: true } } } });
    return NextResponse.json({
      title: "Customer Report",
      headers: ["Name", "Email", "Phone", "Orders", "Total Spent (BDT)", "Status"],
      rows: customers.map((c) => [
        c.name,
        c.email,
        c.phone,
        c.orders.length,
        Math.round(c.orders.filter((o) => o.status !== "CANCELLED").reduce((s, o) => s + o.totalAmount, 0)),
        c.status,
      ]),
    });
  }

  if (report === "inventory") {
    const inv = await prisma.product.findMany({ orderBy: { stockQty: "asc" } });
    return NextResponse.json({
      title: "Inventory Report",
      headers: ["SKU", "Product", "Stock Qty", "Reorder Level", "Unit Price", "Stock Value (BDT)", "Status"],
      rows: inv.map((p) => [p.sku, p.name, p.stockQty, p.lowStockLevel, p.discountPrice ?? p.regularPrice, Math.round(p.stockQty * (p.discountPrice ?? p.regularPrice)), p.status]),
    });
  }

  if (report === "payments") {
    const payments = await prisma.payment.findMany({ include: { order: { select: { orderNumber: true } } }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({
      title: "Payment Report",
      headers: ["Order #", "Method", "Amount (BDT)", "Status", "Gateway Ref", "Date"],
      rows: payments.map((p) => [p.order.orderNumber, p.method, p.amount, p.status, p.gatewayRef ?? "", p.createdAt.toISOString().slice(0, 10)]),
    });
  }

  if (report === "returns") {
    const refunds = await prisma.refund.findMany({ include: { order: { select: { orderNumber: true } } }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({
      title: "Return & Refund Report",
      headers: ["Order #", "Amount (BDT)", "Method", "Status", "Reason", "Date"],
      rows: refunds.map((r) => [r.order.orderNumber, r.amount, r.method, r.status, r.reason ?? "", r.createdAt.toISOString().slice(0, 10)]),
    });
  }

  const orders = await prisma.order.findMany({
    include: { customer: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({
    title: "Sales & Order Report",
    headers: ["Order #", "Customer", "Date", "Items Total", "Discount", "Shipping", "Grand Total (BDT)", "Payment", "Status"],
    rows: orders.map((o) => [
      o.orderNumber,
      o.customer.name,
      o.createdAt.toISOString().slice(0, 10),
      o.subtotal,
      o.discountAmount,
      o.shippingCharge,
      o.totalAmount,
      o.paymentStatus,
      o.status,
    ]),
  });
}
