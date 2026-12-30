"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Shield, Pencil } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatDateTime } from "@/lib/format";

interface StaffItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  department: string | null;
  status: string;
  roleId: string;
  role: { id: string; name: string; slug: string };
}

interface RoleItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  permissions: Array<{ permission: { id: string; key: string } }>;
  _count: { admins: number; staff: number };
}

interface PermItem {
  id: string;
  key: string;
  module: string;
  action: string;
}

interface LogItem {
  id: string;
  action: string;
  module: string;
  details: string | null;
  ipAddress: string | null;
  createdAt: string;
  admin?: { name: string; email: string } | null;
}

export default function StaffPage() {
  const { toast, can } = useAdmin();
  const [staff, setStaff] = useState<StaffItem[]>([]);
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [perms, setPerms] = useState<PermItem[]>([]);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [roleModal, setRoleModal] = useState(false);
  const [newRole, setNewRole] = useState({ name: "", description: "" });
  const [permRole, setPermRole] = useState<RoleItem | null>(null);
  const [checkedPerms, setCheckedPerms] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", department: "Operations", roleId: "", status: "ACTIVE" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ staff: StaffItem[]; roles: RoleItem[]; permissions: PermItem[]; logs: LogItem[] }>("/api/staff");
      setStaff(res.staff);
      setRoles(res.roles);
      setPerms(res.permissions);
      setLogs(res.logs);
      if (res.roles.length > 0 && !form.roleId) setForm((f) => ({ ...f, roleId: res.roles[0].id }));
    } finally {
      setLoading(false);
    }
  }, [form.roleId]);

  useEffect(() => { load(); }, [load]);

  const handleSaveStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/staff", {
      method: "POST",
      body: JSON.stringify({ kind: "STAFF", ...(editingStaffId ? { id: editingStaffId } : {}), ...form }),
    });
    toast(editingStaffId ? "Staff updated" : "Staff member added");
    setOpen(false);
    setEditingStaffId(null);
    load();
  };

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch("/api/staff", { method: "POST", body: JSON.stringify({ kind: "CREATE_ROLE", ...newRole }) });
      toast("Custom role created");
      setRoleModal(false);
      setNewRole({ name: "", description: "" });
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const openPermEditor = (r: RoleItem) => {
    setPermRole(r);
    setCheckedPerms(r.permissions.map((p) => p.permission.id));
  };

  const savePermissions = async () => {
    if (!permRole) return;
    try {
      await apiFetch("/api/staff", {
        method: "POST",
        body: JSON.stringify({ kind: "ROLE_PERMISSIONS", roleId: permRole.id, permissionIds: checkedPerms }),
      });
      toast(`Permissions updated for ${permRole.name}`);
      setPermRole(null);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Admin & Staff Management (RBAC)"
        subtitle="Manage staff accounts, roles, backend permission matrices, and audit logs"
        actions={can("staff", "write") && (
          <>
            <button type="button" onClick={() => setRoleModal(true)} className={btnSecondaryCls}>
              <Shield className="h-4 w-4" /> Add Role
            </button>
            <button type="button" onClick={() => { setEditingStaffId(null); setForm({ name: "", email: "", phone: "", department: "Operations", roleId: roles[0]?.id ?? "", status: "ACTIVE" }); setOpen(true); }} className={btnPrimaryCls}>
              <Plus className="h-4 w-4" /> Add Staff
            </button>
          </>
        )}
      />

      {/* Roles Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {roles.map((r) => (
          <Card key={r.id} className="p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold flex items-center gap-1.5"><Shield className="h-4 w-4 text-brand-600" /> {r.name}</h3>
                <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold">{r.permissions.length} perms</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">{r.description}</p>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400">{r._count.admins} admin · {r._count.staff} staff</span>
              {can("staff", "write") && r.slug !== "super-admin" && (
                <button type="button" onClick={() => openPermEditor(r)} className="font-semibold text-brand-600 hover:underline">Edit Permissions</button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Staff Table */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Staff Directory</h2></div>
        {loading ? <LoadingTable rows={4} cols={5} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr><th className="px-4 py-3">Staff</th><th className="px-4 py-3">Department</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Action</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {staff.map((s) => (
                  <tr key={s.id}>
                    <td className="px-4 py-3"><p className="font-semibold">{s.name}</p><p className="text-[11px] text-slate-500">{s.email}</p></td>
                    <td className="px-4 py-3">{s.department || "—"}</td>
                    <td className="px-4 py-3 font-semibold text-brand-700 dark:text-brand-300">{s.role.name}</td>
                    <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                    <td className="px-4 py-3 text-right space-x-1">
                      {can("staff", "write") && (
                        <button type="button" onClick={() => { setEditingStaffId(s.id); setForm({ name: s.name, email: s.email, phone: s.phone ?? "", department: s.department ?? "", roleId: s.roleId, status: s.status }); setOpen(true); }} className="p-1.5 text-brand-600"><Pencil className="h-4 w-4" /></button>
                      )}
                      {can("staff", "delete") && (
                        <button type="button" onClick={async () => { await apiFetch(`/api/staff?id=${s.id}`, { method: "DELETE" }); toast("Staff removed"); load(); }} className="p-1.5 text-rose-600"><Trash2 className="h-4 w-4" /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Activity Logs */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Staff &amp; Admin Activity Logs</h2></div>
        <div className="overflow-x-auto max-h-80">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 sticky top-0 dark:bg-slate-800">
              <tr><th className="px-4 py-2.5">Time</th><th className="px-4 py-2.5">Admin</th><th className="px-4 py-2.5">Action</th><th className="px-4 py-2.5">Module</th><th className="px-4 py-2.5">Details</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="px-4 py-2 text-slate-500 whitespace-nowrap">{formatDateTime(l.createdAt)}</td>
                  <td className="px-4 py-2 font-medium">{l.admin?.name ?? "System"}</td>
                  <td className="px-4 py-2 font-mono text-[11px]">{l.action}</td>
                  <td className="px-4 py-2">{l.module}</td>
                  <td className="px-4 py-2 text-slate-500">{l.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editingStaffId ? "Edit Staff Member" : "Add Staff Member"} size="md">
        <form onSubmit={handleSaveStaff} className="space-y-3 text-xs">
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
          <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
          <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} />
          <input placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className={inputCls} />
          <select value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })} className={inputCls}>
            {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>{editingStaffId ? "Save Changes" : "Add Staff"}</button>
          </div>
        </form>
      </Modal>

      <Modal open={roleModal} onClose={() => setRoleModal(false)} title="Create Custom Role" size="sm">
        <form onSubmit={handleCreateRole} className="space-y-3 text-xs">
          <input required placeholder="Role Name (e.g. Warehouse Supervisor)" value={newRole.name} onChange={(e) => setNewRole({ ...newRole, name: e.target.value })} className={inputCls} />
          <textarea rows={2} placeholder="Role description" value={newRole.description} onChange={(e) => setNewRole({ ...newRole, description: e.target.value })} className={inputCls} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setRoleModal(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Create Role</button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(permRole)} onClose={() => setPermRole(null)} title={`Permissions — ${permRole?.name ?? ""}`} size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs max-h-96 overflow-y-auto">
            {perms.map((p) => (
              <label key={p.id} className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checkedPerms.includes(p.id)}
                  onChange={(e) => setCheckedPerms((prev) => e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id))}
                />
                <span className="font-mono text-[11px]">{p.key}</span>
              </label>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setPermRole(null)} className={btnSecondaryCls}>Cancel</button>
            <button type="button" onClick={savePermissions} className={btnPrimaryCls}>Save Permissions</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
