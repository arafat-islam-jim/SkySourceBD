import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, requirePermission } from "@/lib/auth";
import { logActivity } from "@/lib/audit";

export async function GET(req: Request) {
  const guard = await requirePermission(req, "staff", "read");
  if (guard.error) return guard.error;

  const [staff, roles, permissions, logs] = await Promise.all([
    prisma.staff.findMany({
      include: { role: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.role.findMany({
      include: {
        permissions: { include: { permission: true } },
        _count: { select: { admins: true, staff: true } },
      },
      orderBy: { name: "asc" },
    }),
    prisma.permission.findMany({ orderBy: [{ module: "asc" }, { action: "asc" }] }),
    prisma.activityLog.findMany({
      include: { admin: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
      take: 60,
    }),
  ]);

  return NextResponse.json({ staff, roles, permissions, logs });
}

const staffSchema = z.object({
  kind: z.literal("STAFF"),
  id: z.string().optional(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  department: z.string().optional().nullable(),
  roleId: z.string(),
  status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
  notes: z.string().optional().nullable(),
});

const rolePermSchema = z.object({
  kind: z.literal("ROLE_PERMISSIONS"),
  roleId: z.string(),
  permissionIds: z.array(z.string()),
});

export async function POST(req: Request) {
  const guard = await requirePermission(req, "staff", "write");
  if (guard.error) return guard.error;

  const body = await req.json();
  if (body.kind === "CREATE_ROLE") {
    const roleName = String(body.name || "").trim();
    const desc = String(body.description || "").trim();
    if (roleName.length < 2) {
      return NextResponse.json({ error: "Role name required" }, { status: 400 });
    }
    const slug = roleName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    try {
      const role = await prisma.role.create({
        data: { name: roleName, slug, description: desc || null, isSystem: false },
      });
      await logActivity({
        adminId: guard.auth.admin.id,
        action: "CREATE_ROLE",
        module: "staff",
        entityId: role.id,
        details: `Created custom role ${role.name}`,
        ipAddress: getClientIp(req),
      });
      return NextResponse.json(role, { status: 201 });
    } catch {
      return NextResponse.json({ error: "Role already exists." }, { status: 400 });
    }
  }

  if (body.kind === "ROLE_PERMISSIONS") {
    const parsed = rolePermSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid permissions payload" }, { status: 400 });

    const role = await prisma.role.findUnique({ where: { id: parsed.data.roleId } });
    if (!role) return NextResponse.json({ error: "Role not found" }, { status: 404 });
    if (role.slug === "super-admin") {
      return NextResponse.json({ error: "Super Admin permissions cannot be restricted." }, { status: 400 });
    }

    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    if (parsed.data.permissionIds.length > 0) {
      await prisma.rolePermission.createMany({
        data: parsed.data.permissionIds.map((pid) => ({ roleId: role.id, permissionId: pid })),
      });
    }
    await logActivity({
      adminId: guard.auth.admin.id,
      action: "UPDATE_PERMISSIONS",
      module: "staff",
      entityId: role.id,
      details: `Updated ${parsed.data.permissionIds.length} permissions for ${role.name}`,
      ipAddress: getClientIp(req),
    });
    return NextResponse.json({ ok: true });
  }

  const parsed = staffSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid staff details" }, { status: 400 });

  const { id, kind: _k, ...data } = parsed.data;
  const item = id
    ? await prisma.staff.update({ where: { id }, data })
    : await prisma.staff.create({ data: { ...data, lastActive: new Date() } });

  await logActivity({
    adminId: guard.auth.admin.id,
    action: id ? "UPDATE" : "CREATE",
    module: "staff",
    entityId: item.id,
    details: `${id ? "Updated" : "Added"} staff ${item.name}`,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  const guard = await requirePermission(req, "staff", "delete");
  if (guard.error) return guard.error;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await prisma.staff.delete({ where: { id } });
  await logActivity({ adminId: guard.auth.admin.id, action: "DELETE", module: "staff", entityId: id, details: "Removed staff member", ipAddress: getClientIp(req) });
  return NextResponse.json({ ok: true });
}
