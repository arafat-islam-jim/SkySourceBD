import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "./prisma";
import type { ActionKey, ModuleKey } from "./permissions";

export const SESSION_COOKIE = "admin_session";
export const CSRF_COOKIE = "admin_csrf";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

// ================= Password Hashing (scrypt + timingSafeEqual) =================
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hexHash] = stored.split(":");
  if (!salt || !hexHash) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hexHash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

// ================= Token Hashing =================
export function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

// ================= Rate Limiter (sliding window) =================
const loginBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, maxAttempts = 12, windowMs = 60_000) {
  const now = Date.now();
  const bucket = loginBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    loginBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (bucket.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }
  bucket.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

// ================= RFC 6238 TOTP (2FA) =================
const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function generateTotpSecret(bytes = 20): string {
  const buf = crypto.randomBytes(bytes);
  let bits = "";
  for (const byte of buf) {
    bits += byte.toString(2).padStart(8, "0");
  }
  let secret = "";
  for (let i = 0; i + 5 <= bits.length; i += 5) {
    secret += BASE32_ALPHABET[parseInt(bits.slice(i, i + 5), 2)];
  }
  return secret;
}

function base32ToBuffer(input: string): Buffer {
  const cleaned = input.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = "";
  for (const ch of cleaned) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx >= 0) bits += idx.toString(2).padStart(5, "0");
  }
  const out: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    out.push(parseInt(bits.slice(i, i + 8), 2));
  }
  return Buffer.from(out);
}

export function verifyTotp(secret: string, token: string, window = 1): boolean {
  const clean = token.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(clean)) return false;
  const key = base32ToBuffer(secret);
  const counter = Math.floor(Date.now() / 30_000);
  for (let offset = -window; offset <= window; offset++) {
    const buf = Buffer.alloc(8);
    buf.writeBigUInt64BE(BigInt(counter + offset));
    const hmac = crypto.createHmac("sha1", key).update(buf).digest();
    const pos = hmac[hmac.length - 1] & 0x0f;
    const code =
      (((hmac[pos] & 0x7f) << 24) |
        ((hmac[pos + 1] & 0xff) << 16) |
        ((hmac[pos + 2] & 0xff) << 8) |
        (hmac[pos + 3] & 0xff)) %
      1_000_000;
    if (code.toString().padStart(6, "0") === clean) return true;
  }
  return false;
}

// ================= Session Management =================
export interface AuthContext {
  sessionId: string;
  csrfToken: string;
  admin: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    avatarUrl: string | null;
    status: string;
    twoFactorEnabled: boolean;
    role: {
      id: string;
      name: string;
      slug: string;
    };
    permissions: string[];
  };
}

export async function createSession(
  adminId: string,
  ipAddress?: string,
  userAgent?: string
) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const csrfToken = crypto.randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      tokenHash: sha256(rawToken),
      csrfToken,
      adminId,
      ipAddress: ipAddress?.slice(0, 80) ?? null,
      userAgent: userAgent?.slice(0, 220) ?? null,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === "production" && process.env.SECURE_COOKIES === "true";

  cookieStore.set(SESSION_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    expires: expiresAt,
  });

  cookieStore.set(CSRF_COOKIE, csrfToken, {
    httpOnly: false,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    expires: expiresAt,
  });

  return { csrfToken, expiresAt };
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  if (raw) {
    await prisma.session
      .deleteMany({ where: { tokenHash: sha256(raw) } })
      .catch(() => {});
  }
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete(CSRF_COOKIE);
}

export async function getAuthContext(): Promise<AuthContext | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  if (!raw) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: sha256(raw) },
    include: {
      admin: {
        include: {
          role: {
            include: {
              permissions: {
                include: { permission: true },
              },
            },
          },
        },
      },
    },
  });

  if (!session) return null;
  if (session.expiresAt.getTime() < Date.now()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  if (session.admin.status !== "ACTIVE") return null;

  const permKeys =
    session.admin.role.slug === "super-admin"
      ? ["*"]
      : session.admin.role.permissions.map((rp) => rp.permission.key);

  return {
    sessionId: session.id,
    csrfToken: session.csrfToken,
    admin: {
      id: session.admin.id,
      name: session.admin.name,
      email: session.admin.email,
      phone: session.admin.phone,
      avatarUrl: session.admin.avatarUrl,
      status: session.admin.status,
      twoFactorEnabled: session.admin.twoFactorEnabled,
      role: {
        id: session.admin.role.id,
        name: session.admin.role.name,
        slug: session.admin.role.slug,
      },
      permissions: permKeys,
    },
  };
}

export function hasPermission(
  auth: AuthContext,
  module: ModuleKey,
  action: ActionKey
): boolean {
  if (auth.admin.role.slug === "super-admin") return true;
  if (auth.admin.permissions.includes("*")) return true;
  return auth.admin.permissions.includes(`${module}:${action}`);
}

export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "127.0.0.1";
}

export async function requirePermission(
  req: Request,
  module: ModuleKey,
  action: ActionKey
): Promise<{ auth: AuthContext; error?: never } | { auth?: never; error: NextResponse }> {
  const auth = await getAuthContext();
  if (!auth) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      ),
    };
  }

  // CSRF check for mutating methods (header must match DB session CSRF token when supplied by browser)
  const method = req.method.toUpperCase();
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    const headerToken = req.headers.get("x-csrf-token");
    if (headerToken && headerToken !== auth.csrfToken) {
      return {
        error: NextResponse.json(
          { error: "Invalid CSRF token." },
          { status: 403 }
        ),
      };
    }
  }

  if (!hasPermission(auth, module, action)) {
    return {
      error: NextResponse.json(
        { error: `Forbidden. Missing permission: ${module}:${action}` },
        { status: 403 }
      ),
    };
  }

  return { auth };
}
