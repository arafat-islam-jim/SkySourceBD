import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { createNotification, logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "returns", "read");
  if (guard.error) return guard.error;

  const [returns, refunds] = await Promise.all([
    prisma.returnRequest.findMany({
      include: {
        order: { select: { orderNumber: true, totalAmount: true, paymentMethod: true } },
        customer: { select: { name: true, email: true, phone: true } },
        refund: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.refund.findMany({
      include: {
        order: { select: { orderNumber: true, customer: { select: { name: true } } } },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  return NextResponse.json({ returns, refunds });
}

const actionSchema = z.object({
  type: z.enum(["RETURN_ACTION", "REFUND_ACTION"]),
  id: z.string(),
  action: z.enum(["APPROVE", "REJECT", "PROCESS_REFUND"]),
  resolution: z.string().optional(),
  amount: z.coerce.number().positive().optional(),
});

export async function PATCH(req: Request) {
  const guard = await requirePermission(req, "returns", "write");
  if (guard.error) return guard.error;

  const parsed = actionSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { type, id, action, resolution, amount } = parsed.data;

  if (type === "RETURN_ACTION") {
    const ret = await prisma.returnRequest.findUnique({ where: { id }, include: { order: true } });
    if (!ret) return NextResponse.json({ error: "Return request not found" }, { status: 404 });

    const status = action === "APPROVE" ? "APPROVED" : action === "REJECT" ? "REJECTED" : "REFUNDED";
    await prisma.returnRequest.update({ where: { id }, data: { status, resolution: resolution || null } });

    if (action === "APPROVE" && amount) {
      await prisma.refund.upsert({
        where: { returnRequestId: id },
        update: { amount, status: "PENDING" },
        create: {
          orderId: ret.orderId,
          returnRequestId: id,
          amount,
          method: ret.order.paymentMethod,
          status: "PENDING",
          reason: resolution || ret.reason,
        },
      });
    }

    await createNotification({
      type: "RETURN",
      title: `Return ${status}`,
      message: `${ret.order.orderNumber} return marked as ${status}.`,
      link: "/returns",
    });

    await logActivity({
      adminId: guard.auth.admin.id,
      action: `RETURN_${status}`,
      module: "returns",
      entityId: id,
      details: `${ret.order.orderNumber}: ${resolution || ret.reason}`,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ ok: true });
  }

  const ref = await prisma.refund.findUnique({ where: { id }, include: { order: true } });
  if (!ref) return NextResponse.json({ error: "Refund not found" }, { status: 404 });
  const refStatus = action === "REJECT" ? "REJECTED" : "PROCESSED";
  await prisma.refund.update({
    where: { id },
    data: { status: refStatus, processedAt: refStatus === "PROCESSED" ? new Date() : null },
  });
  if (refStatus === "PROCESSED") {
    await prisma.order.update({
      where: { id: ref.orderId },
      data: { paymentStatus: "REFUNDED", status: "REFUNDED" },
    });
  }
  await logActivity({
    adminId: guard.auth.admin.id,
    action: `REFUND_${refStatus}`,
    module: "returns",
    entityId: id,
    details: `${ref.order.orderNumber} refund ${refStatus}`,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ ok: true });
}
