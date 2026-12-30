import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "reports", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const report = searchParams.get("type") || "sales";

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

  // Default: sales & orders summary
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
