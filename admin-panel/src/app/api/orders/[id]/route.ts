import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { createNotification, logActivity } from "@/lib/audit";

const patchSchema = z.object({
  status: z
    .enum([
      "NEW",
      "PENDING",
      "CONFIRMED",
      "PROCESSING",
      "SHIPPED",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
      "CANCELLED",
      "RETURN_REQUESTED",
      "REFUNDED",
    ])
    .optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]).optional(),
  deliveryPartner: z.string().optional().nullable(),
  trackingNumber: z.string().optional().nullable(),
  estimatedDelivery: z.string().optional().nullable(),
  internalNotes: z.string().optional().nullable(),
});

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "orders", "read");
  if (guard.error) return guard.error;
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      customer: { include: { addresses: true } },
      address: true,
      shippingZone: true,
      coupon: true,
      items: { include: { product: { include: { images: { take: 1 } } } } },
      payments: { include: { transactions: true } },
      returns: true,
      refunds: true,
    },
  });
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json(order);
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requirePermission(req, "orders", "write");
  if (guard.error) return guard.error;
  const { id } = await params;

  const existing = await prisma.order.findUnique({ where: { id }, include: { items: true } });
  if (!existing) return NextResponse.json({ error: "Order not found" }, { status: 404 });

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid order update" }, { status: 400 });

  const data = parsed.data;
  const updated = await prisma.order.update({
    where: { id },
    data: {
      status: data.status,
      paymentStatus: data.paymentStatus,
      deliveryPartner: data.deliveryPartner,
      trackingNumber: data.trackingNumber,
      estimatedDelivery: data.estimatedDelivery ? new Date(data.estimatedDelivery) : undefined,
      internalNotes: data.internalNotes,
    },
    include: { customer: true, address: true, items: true, payments: true },
  });

  // Sync payment status row if updated
  if (data.paymentStatus) {
    const mapped =
      data.paymentStatus === "PAID"
        ? "SUCCESS"
        : data.paymentStatus === "FAILED"
        ? "FAILED"
        : data.paymentStatus === "REFUNDED"
        ? "REFUNDED"
        : "PENDING";
    await prisma.payment.updateMany({
      where: { orderId: id },
      data: { status: mapped, paidAt: mapped === "SUCCESS" ? new Date() : undefined },
    });
  }

  // Automatic stock restock if cancelled from active status
  if (data.status === "CANCELLED" && existing.status !== "CANCELLED") {
    for (const item of existing.items) {
      if (!item.productId) continue;
      const prod = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!prod) continue;
      const newQty = prod.stockQty + item.quantity;
      await prisma.product.update({
        where: { id: prod.id },
        data: { stockQty: newQty, status: prod.status === "OUT_OF_STOCK" ? "ACTIVE" : prod.status },
      });
      await prisma.inventory.updateMany({ where: { productId: prod.id }, data: { availableQty: newQty } });
      await prisma.stockHistory.create({
        data: {
          productId: prod.id,
          adminId: guard.auth.admin.id,
          changeType: "RETURN",
          quantityDiff: item.quantity,
          previousQty: prod.stockQty,
          newQty,
          reason: `Auto-restocked from cancelled order ${existing.orderNumber}`,
          reference: existing.orderNumber,
        },
      });
    }
    await createNotification({
      type: "ORDER",
      title: `Order ${existing.orderNumber} Cancelled`,
      message: "Stock quantities were automatically restored.",
      link: "/orders",
    });
  }

  await logActivity({
    adminId: guard.auth.admin.id,
    action: "UPDATE",
    module: "orders",
    entityId: id,
    details: `Updated ${existing.orderNumber}: ${JSON.stringify(data)}`,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(updated);
}
