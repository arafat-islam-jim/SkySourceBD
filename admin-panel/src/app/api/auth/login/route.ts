import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  checkRateLimit,
  createSession,
  getClientIp,
  verifyPassword,
  verifyTotp,
} from "@/lib/auth";
import { logActivity } from "@/lib/audit";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
  totpCode: z.string().optional(),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`login:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Try again in ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  }

  const { email, password, totpCode } = parsed.data;
  const userAgent = req.headers.get("user-agent") ?? "";

  const admin = await prisma.admin.findUnique({
    where: { email: email.toLowerCase().trim() },
    include: {
      role: {
        include: {
          permissions: { include: { permission: true } },
        },
      },
    },
  });

  if (!admin || !verifyPassword(password, admin.passwordHash)) {
    await prisma.loginHistory.create({
      data: { adminId: admin?.id ?? null, email, success: false, ipAddress: ip, userAgent, reason: "Invalid credentials" },
    });
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  if (admin.status !== "ACTIVE") {
    await prisma.loginHistory.create({
      data: { adminId: admin.id, email, success: false, ipAddress: ip, userAgent, reason: "Account suspended" },
    });
    return NextResponse.json({ error: "Your admin account is disabled." }, { status: 403 });
  }

  if (admin.twoFactorEnabled && admin.twoFactorSecret) {
    if (!totpCode) {
      return NextResponse.json(
        { requiresTwoFactor: true, message: "Enter your 6-digit authenticator code." },
        { status: 200 }
      );
    }
    if (!verifyTotp(admin.twoFactorSecret, totpCode)) {
      await prisma.loginHistory.create({
        data: { adminId: admin.id, email, success: false, ipAddress: ip, userAgent, reason: "Invalid 2FA code" },
      });
      return NextResponse.json({ error: "Invalid 2FA code." }, { status: 401 });
    }
  }

  const { csrfToken } = await createSession(admin.id, ip, userAgent);

  await prisma.admin.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  await prisma.loginHistory.create({
    data: { adminId: admin.id, email, success: true, ipAddress: ip, userAgent, reason: "OK" },
  });

  await logActivity({
    adminId: admin.id,
    action: "LOGIN",
    module: "auth",
    details: `Signed in from ${ip}`,
    ipAddress: ip,
  });

  const permissions =
    admin.role.slug === "super-admin"
      ? ["*"]
      : admin.role.permissions.map((rp) => rp.permission.key);

  return NextResponse.json({
    csrfToken,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      avatarUrl: admin.avatarUrl,
      twoFactorEnabled: admin.twoFactorEnabled,
      role: { id: admin.role.id, name: admin.role.name, slug: admin.role.slug },
      permissions,
    },
  });
}
