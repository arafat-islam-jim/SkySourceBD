import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "notifications", "read");
  if (guard.error) return guard.error;

  const items = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const unreadCount = items.filter((n) => !n.isRead).length;
  return NextResponse.json({ items, unreadCount });
}

export async function PATCH(req: Request) {
  const guard = await requirePermission(req, "notifications", "write");
  if (guard.error) return guard.error;

  const body = await req.json();
  if (body.markAll) {
    await prisma.notification.updateMany({ where: { isRead: false }, data: { isRead: true } });
    return NextResponse.json({ ok: true });
  }
  if (body.id) {
    await prisma.notification.update({ where: { id: body.id }, data: { isRead: Boolean(body.isRead ?? true) } });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}

export async function DELETE(req: Request) {
  const guard = await requirePermission(req, "notifications", "write");
  if (guard.error) return guard.error;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.notification.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
