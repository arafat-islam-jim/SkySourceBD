import { prisma } from "./prisma";

export async function logActivity(params: {
  adminId?: string | null;
  action: string;
  module: string;
  entityId?: string | null;
  details?: string | null;
  ipAddress?: string | null;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        adminId: params.adminId ?? null,
        action: params.action,
        module: params.module,
        entityId: params.entityId ?? null,
        details: params.details?.slice(0, 500) ?? null,
        ipAddress: params.ipAddress ?? null,
      },
    });
  } catch {
    // Never fail business mutation due to audit write
  }
}

export async function createNotification(params: {
  type: "ORDER" | "CUSTOMER" | "STOCK" | "PAYMENT" | "RETURN" | "REFUND" | "SYSTEM";
  title: string;
  message: string;
  link?: string;
}) {
  try {
    await prisma.notification.create({
      data: {
        type: params.type,
        title: params.title,
        message: params.message,
        link: params.link ?? null,
      },
    });
  } catch {}
}
