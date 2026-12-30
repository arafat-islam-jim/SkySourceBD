"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, ImagePlus } from "lucide-react";
import { Card, ConfirmDialog, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch } from "@/lib/format";

interface BrandItem {
  id: string;
  name: string;
  logoUrl: string | null;
  description: string | null;
  status: string;
  _count: { products: number };
}

export default function BrandsPage() {
  const { toast, can } = useAdmin();
  const [items, setItems] = useState<BrandItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BrandItem | null>(null);
  const [form, setForm] = useState({ name: "", logoUrl: "", description: "", status: "ACTIVE" });
  const [delTarget, setDelTarget] = useState<BrandItem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ items: BrandItem[] }>("/api/brands");
      setItems(res.items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await apiFetch(`/api/brands/${editing.id}`, { method: "PATCH", body: JSON.stringify(form) });
        toast("Brand updated");
      } else {
        await apiFetch("/api/brands", { method: "POST", body: JSON.stringify(form) });
        toast("Brand created");
      }
      setOpen(false);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const handleUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await apiFetch<{ url: string }>("/api/upload", { method: "POST", body: fd });
    setForm((f) => ({ ...f, logoUrl: res.url }));
  };

  const handleDelete = async () => {
    if (!delTarget) return;
    await apiFetch(`/api/brands/${delTarget.id}`, { method: "DELETE" });
    toast("Brand deleted");
    setDelTarget(null);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Brand Management"
        subtitle="Manage product brands, logos, descriptions, and active status"
        actions={can("brands", "write") && (
          <button type="button" onClick={() => { setEditing(null); setForm({ name: "", logoUrl: "", description: "", status: "ACTIVE" }); setOpen(true); }} className={btnPrimaryCls}>
            <Plus className="h-4 w-4" /> Add Brand
          </button>
        )}
      />

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={5} cols={4} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Products</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {items.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center font-bold text-brand-700 overflow-hidden shrink-0">
                          {b.logoUrl ? <img src={b.logoUrl} alt={b.name} className="h-full w-full object-contain p-1" /> : b.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{b.name}</p>
                          <p className="text-[11px] text-slate-500">{b.description || "—"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold">{b._count.products}</td>
                    <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                    <td className="px-4 py-3 text-right">
                      {can("brands", "write") && (
                        <button type="button" onClick={() => { setEditing(b); setForm({ name: b.name, logoUrl: b.logoUrl ?? "", description: b.description ?? "", status: b.status }); setOpen(true); }} className="rounded-lg p-1.5 text-brand-600 hover:bg-brand-50"><Pencil className="h-4 w-4" /></button>
                      )}
                      {can("brands", "delete") && (
                        <button type="button" onClick={() => setDelTarget(b)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit Brand" : "Add Brand"} size="md">
        <form onSubmit={handleSave} className="space-y-3.5">
          <div><label className="mb-1 block text-xs font-semibold">Brand Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} /></div>
          <div className="flex items-center gap-3">
            <input placeholder="Logo URL" value={form.logoUrl} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })} className={inputCls} />
            <label className={`${btnSecondaryCls} cursor-pointer shrink-0`}>
              <ImagePlus className="h-4 w-4" /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
            </label>
          </div>
          <div><label className="mb-1 block text-xs font-semibold">Description</label><textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputCls} /></div>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Brand</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(delTarget)} title="Delete Brand?" description={`Remove "${delTarget?.name}"?`} onCancel={() => setDelTarget(null)} onConfirm={handleDelete} />
    </div>
  );
}
