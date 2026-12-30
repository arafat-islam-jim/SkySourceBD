import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "marketing", "read");
  if (guard.error) return guard.error;

  const [campaigns, subscribers] = await Promise.all([
    prisma.campaign.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.newsletterSubscriber.findMany({ orderBy: { subscribedAt: "desc" } }),
  ]);
  return NextResponse.json({ campaigns, subscribers });
}

const campaignSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2),
  type: z.enum(["FLASH_SALE", "PROMO", "DISCOUNT"]),
  discountLabel: z.string().optional().nullable(),
  startDate: z.string(),
  endDate: z.string(),
  budget: z.coerce.number().nonnegative().default(0),
  status: z.enum(["ACTIVE", "SCHEDULED", "ENDED"]).default("ACTIVE"),
});

export async function POST(req: Request) {
  const guard = await requirePermission(req, "marketing", "write");
  if (guard.error) return guard.error;

  const parsed = campaignSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid campaign data" }, { status: 400 });

  const { id, ...d } = parsed.data;
  const item = id
    ? await prisma.campaign.update({
        where: { id },
        data: { ...d, startDate: new Date(d.startDate), endDate: new Date(d.endDate) },
      })
    : await prisma.campaign.create({
        data: { ...d, startDate: new Date(d.startDate), endDate: new Date(d.endDate) },
      });

  await logActivity({ adminId: guard.auth.admin.id, action: id ? "UPDATE" : "CREATE", module: "marketing", entityId: item.id, details: `Campaign ${item.name}`, ipAddress: getClientIp(req) });
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  const guard = await requirePermission(req, "marketing", "delete");
  if (guard.error) return guard.error;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const kind = searchParams.get("kind") || "campaign";
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  if (kind === "subscriber") {
    await prisma.newsletterSubscriber.delete({ where: { id } });
  } else {
    await prisma.campaign.delete({ where: { id } });
  }
  return NextResponse.json({ ok: true });
}
