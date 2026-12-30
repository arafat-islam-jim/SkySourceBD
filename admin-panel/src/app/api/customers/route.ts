import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { createNotification, logActivity } from "@/lib/audit";

const createCustomerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  notes: z.string().optional().nullable(),
});

export async function POST(req: Request) {
  const guard = await requirePermission(req, "customers", "write");
  if (guard.error) return guard.error;

  const parsed = createCustomerSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid name, email, and phone are required." }, { status: 400 });
  }

  try {
    const cust = await prisma.customer.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase().trim(),
        phone: parsed.data.phone,
        notes: parsed.data.notes || null,
      },
    });
    await createNotification({
      type: "CUSTOMER",
      title: "New Customer Added",
      message: `${cust.name} (${cust.email}) added by admin.`,
      link: "/customers",
    });
    await logActivity({
      adminId: guard.auth.admin.id,
      action: "CREATE",
      module: "customers",
      entityId: cust.id,
      details: `Added customer ${cust.name}`,
      ipAddress: getClientIp(req),
    });
    return NextResponse.json(cust, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Customer email already exists." }, { status: 400 });
  }
}

export async function GET(req: Request) {
  const guard = await requirePermission(req, "customers", "read");
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const status = searchParams.get("status") || "";
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "12", 10)));

  const where: Record<string, unknown> = {};
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { email: { contains: q } },
      { phone: { contains: q } },
    ];
  }
  if (status && status !== "ALL") where.status = status;

  const [total, items] = await Promise.all([
    prisma.customer.count({ where }),
    prisma.customer.findMany({
      where,
      include: {
        addresses: { take: 1, where: { isDefault: true } },
        orders: { select: { totalAmount: true, status: true, createdAt: true } },
        _count: { select: { orders: true, reviews: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);

  const enriched = items.map((c) => {
    const spent = c.orders
      .filter((o) => o.status !== "CANCELLED")
      .reduce((s, o) => s + o.totalAmount, 0);
    return {
      ...c,
      totalSpent: Math.round(spent),
    };
  });

  return NextResponse.json({
    items: enriched,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
}
