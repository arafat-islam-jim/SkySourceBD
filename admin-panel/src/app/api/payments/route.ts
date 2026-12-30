import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { createNotification, logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "payments", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const method = searchParams.get("method") || "";

  const where: Record<string, unknown> = {};
  if (status && status !== "ALL") where.status = status;
  if (method && method !== "ALL") where.method = method;

  const [payments, transactions] = await Promise.all([
    prisma.payment.findMany({
      where,
      include: {
        order: { select: { orderNumber: true, customer: { select: { name: true, email: true } } } },
        transactions: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.transaction.findMany({
      include: { payment: { include: { order: { select: { orderNumber: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
  ]);

  const summary = {
    totalCollected: Math.round(payments.filter((p) => p.status === "SUCCESS").reduce((s, p) => s + p.amount, 0)),
    pendingAmount: Math.round(payments.filter((p) => p.status === "PENDING").reduce((s, p) => s + p.amount, 0)),
    failedCount: payments.filter((p) => p.status === "FAILED").length,
    codTotal: Math.round(payments.filter((p) => p.method === "COD").reduce((s, p) => s + p.amount, 0)),
  };

  return NextResponse.json({ payments, transactions, summary });
}

const refundSchema = z.object({
  paymentId: z.string(),
  amount: z.coerce.number().positive(),
  reason: z.string().min(2),
});

export async function POST(req: Request) {
  const guard = await requirePermission(req, "payments", "write");
  if (guard.error) return guard.error;

  const parsed = refundSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid refund request" }, { status: 400 });

  const payment = await prisma.payment.findUnique({ where: { id: parsed.data.paymentId }, include: { order: true } });
  if (!payment) return NextResponse.json({ error: "Payment not found" }, { status: 404 });

  await prisma.payment.update({ where: { id: payment.id }, data: { status: "REFUNDED" } });
  await prisma.order.update({ where: { id: payment.orderId }, data: { paymentStatus: "REFUNDED", status: "REFUNDED" } });
  await prisma.transaction.create({
    data: {
      paymentId: payment.id,
      txRef: `REF-${Date.now()}`,
      type: "REFUND",
      amount: parsed.data.amount,
      status: "SUCCESS",
      gateway: payment.method,
      metadata: parsed.data.reason,
    },
  });
  await prisma.refund.create({
    data: {
      orderId: payment.orderId,
      amount: parsed.data.amount,
      method: payment.method,
      status: "PROCESSED",
      reason: parsed.data.reason,
      processedAt: new Date(),
    },
  });

  await createNotification({
    type: "REFUND",
    title: `Refund Processed (${payment.order.orderNumber})`,
    message: `Refunded ৳ ${parsed.data.amount} via ${payment.method}.`,
    link: "/payments",
  });

  await logActivity({
    adminId: guard.auth.admin.id,
    action: "REFUND",
    module: "payments",
    entityId: payment.id,
    details: `Refunded ${parsed.data.amount} on ${payment.order.orderNumber}`,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ ok: true });
}
