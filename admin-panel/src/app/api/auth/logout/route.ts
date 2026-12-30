import { NextResponse } from "next/server";
import { clearSessionCookie, getAuthContext, getClientIp } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

export async function POST(req: Request) {
  const auth = await getAuthContext();
  if (auth) {
    await logActivity({
      adminId: auth.admin.id,
      action: "LOGOUT",
      module: "auth",
      details: "Signed out",
      ipAddress: getClientIp(req),
    });
  }
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
