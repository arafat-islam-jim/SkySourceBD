import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  generateTotpSecret,
  getAuthContext,
  getClientIp,
  hashPassword,
  requirePermission,
  verifyPassword,
  verifyTotp,
} from "@/lib/auth";
import { logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "settings", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  if (searchParams.get("backup") === "1") {
    const [categories, brands, products, customers, orders, coupons, shippingZones, settings] =
      await Promise.all([
        prisma.category.findMany(),
        prisma.brand.findMany(),
        prisma.product.findMany(),
        prisma.customer.findMany(),
        prisma.order.findMany({ include: { items: true } }),
        prisma.coupon.findMany(),
        prisma.shippingZone.findMany(),
        prisma.setting.findMany(),
      ]);
    await logActivity({
      adminId: guard.auth.admin.id,
      action: "BACKUP",
      module: "settings",
      details: "Exported full JSON database backup",
      ipAddress: getClientIp(req),
    });
    return new NextResponse(
      JSON.stringify({ exportedAt: new Date().toISOString(), categories, brands, products, customers, orders, coupons, shippingZones, settings }, null, 2),
      {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition": `attachment; filename="skysource-admin-backup-${new Date().toISOString().slice(0, 10)}.json"`,
        },
      }
    );
  }

  const [settings, sessions, loginHistory] = await Promise.all([
    prisma.setting.findMany({ orderBy: { group: "asc" } }),
    prisma.session.findMany({
      where: { adminId: guard.auth.admin.id },
      select: { id: true, ipAddress: true, userAgent: true, createdAt: true, expiresAt: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.loginHistory.findMany({
      orderBy: { createdAt: "desc" },
      take: 25,
    }),
  ]);

  const map: Record<string, string> = {};
  for (const s of settings) map[s.key] = s.value;

  return NextResponse.json({
    settings: map,
    sessions,
    currentSessionId: guard.auth.sessionId,
    loginHistory,
    twoFactorEnabled: guard.auth.admin.twoFactorEnabled,
  });
}

const settingsUpdate = z.object({
  kind: z.literal("SETTINGS"),
  group: z.string(),
  values: z.record(z.string()),
});

export async function POST(req: Request) {
  const auth = await getAuthContext();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  if (body.kind === "SETTINGS") {
    const guard = await requirePermission(req, "settings", "write");
    if (guard.error) return guard.error;
    const parsed = settingsUpdate.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid settings" }, { status: 400 });

    for (const [key, value] of Object.entries(parsed.data.values)) {
      await prisma.setting.upsert({
        where: { key },
        update: { value, group: parsed.data.group },
        create: { key, group: parsed.data.group, value },
      });
    }
    await logActivity({
      adminId: auth.admin.id,
      action: "UPDATE",
      module: "settings",
      details: `Updated ${parsed.data.group} settings`,
      ipAddress: getClientIp(req),
    });
    return NextResponse.json({ ok: true });
  }

  if (body.kind === "CHANGE_PASSWORD") {
    const { currentPassword, newPassword } = body;
    if (!currentPassword || !newPassword || String(newPassword).length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
    }
    const admin = await prisma.admin.findUnique({ where: { id: auth.admin.id } });
    if (!admin || !verifyPassword(String(currentPassword), admin.passwordHash)) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }
    await prisma.admin.update({
      where: { id: admin.id },
      data: { passwordHash: hashPassword(String(newPassword)) },
    });
    await logActivity({
      adminId: auth.admin.id,
      action: "PASSWORD_CHANGE",
      module: "settings",
      details: "Admin password updated",
      ipAddress: getClientIp(req),
    });
    return NextResponse.json({ ok: true });
  }

  if (body.kind === "SETUP_2FA") {
    const secret = generateTotpSecret();
    await prisma.admin.update({ where: { id: auth.admin.id }, data: { twoFactorSecret: secret } });
    const uri = `otpauth://totp/SkySourceAdmin:${encodeURIComponent(auth.admin.email)}?secret=${secret}&issuer=SkySourceAdmin`;
    return NextResponse.json({ secret, uri });
  }

  if (body.kind === "ENABLE_2FA") {
    const admin = await prisma.admin.findUnique({ where: { id: auth.admin.id } });
    if (!admin?.twoFactorSecret) return NextResponse.json({ error: "Run 2FA setup first." }, { status: 400 });
    if (!verifyTotp(admin.twoFactorSecret, String(body.code || ""))) {
      return NextResponse.json({ error: "Invalid 6-digit code." }, { status: 400 });
    }
    await prisma.admin.update({ where: { id: auth.admin.id }, data: { twoFactorEnabled: true } });
    return NextResponse.json({ ok: true });
  }

  if (body.kind === "DISABLE_2FA") {
    await prisma.admin.update({ where: { id: auth.admin.id }, data: { twoFactorEnabled: false, twoFactorSecret: null } });
    return NextResponse.json({ ok: true });
  }

  if (body.kind === "REVOKE_SESSION") {
    if (body.sessionId) {
      await prisma.session.deleteMany({ where: { id: body.sessionId, adminId: auth.admin.id } });
    }
    return NextResponse.json({ ok: true });
  }

  if (body.kind === "RESTORE_BACKUP") {
    const guard = await requirePermission(req, "settings", "write");
    if (guard.error) return guard.error;
    const backup = body.backup;
    if (!backup || typeof backup !== "object") {
      return NextResponse.json({ error: "Invalid backup JSON file." }, { status: 400 });
    }
    let restoredSettings = 0;
    if (Array.isArray(backup.settings)) {
      for (const s of backup.settings) {
        if (s?.key && typeof s.value === "string") {
          await prisma.setting.upsert({
            where: { key: s.key },
            update: { value: s.value, group: s.group || "general" },
            create: { key: s.key, value: s.value, group: s.group || "general" },
          });
          restoredSettings++;
        }
      }
    }
    let restoredCoupons = 0;
    if (Array.isArray(backup.coupons)) {
      for (const c of backup.coupons) {
        if (!c?.code) continue;
        await prisma.coupon.upsert({
          where: { code: c.code },
          update: {
            description: c.description ?? null,
            discountValue: Number(c.discountValue) || 10,
            status: c.status || "ACTIVE",
          },
          create: {
            code: c.code,
            description: c.description ?? null,
            discountType: c.discountType === "FIXED" ? "FIXED" : "PERCENTAGE",
            discountValue: Number(c.discountValue) || 10,
            minOrderAmount: Number(c.minOrderAmount) || 0,
            status: c.status || "ACTIVE",
          },
        });
        restoredCoupons++;
      }
    }
    await logActivity({
      adminId: auth.admin.id,
      action: "RESTORE_BACKUP",
      module: "settings",
      details: `Restored ${restoredSettings} settings and ${restoredCoupons} coupons from JSON backup`,
      ipAddress: getClientIp(req),
    });
    return NextResponse.json({ ok: true, restoredSettings, restoredCoupons });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
