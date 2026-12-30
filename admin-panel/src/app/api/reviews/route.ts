import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "reviews", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const where = status && status !== "ALL" ? { status } : {};

  const items = await prisma.review.findMany({
    where,
    include: {
      product: { select: { name: true, sku: true } },
      customer: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

const patchSchema = z.object({
  id: z.string(),
  status: z.enum(["PENDING", "APPROVED", "HIDDEN"]).optional(),
  adminReply: z.string().optional(),
});

export async function PATCH(req: Request) {
  const guard = await requirePermission(req, "reviews", "write");
  if (guard.error) return guard.error;

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid review update" }, { status: 400 });

  const item = await prisma.review.update({
    where: { id: parsed.data.id },
    data: {
      status: parsed.data.status,
      ...(parsed.data.adminReply !== undefined
        ? { adminReply: parsed.data.adminReply, repliedAt: new Date() }
        : {}),
    },
  });
  await logActivity({ adminId: guard.auth.admin.id, action: "UPDATE", module: "reviews", entityId: item.id, details: `Review status=${item.status}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  const guard = await requirePermission(req, "reviews", "delete");
  if (guard.error) return guard.error;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing review id" }, { status: 400 });

  await prisma.review.delete({ where: { id } });
  await logActivity({ adminId: guard.auth.admin.id, action: "DELETE", module: "reviews", entityId: id, details: "Deleted spam review", ipAddress: getClientIp(req) });
  return NextResponse.json({ ok: true });
}
