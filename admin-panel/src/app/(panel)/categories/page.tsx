"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, ImagePlus } from "lucide-react";
import { Card, ConfirmDialog, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch } from "@/lib/format";

interface CatItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  parentId: string | null;
  status: string;
  parent?: { id: string; name: string } | null;
  _count: { products: number; children: number };
}

export default function CategoriesPage() {
  const { toast, can } = useAdmin();
  const [items, setItems] = useState<CatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CatItem | null>(null);
  const [form, setForm] = useState({ name: "", description: "", imageUrl: "", parentId: "", status: "ACTIVE" });
  const [delTarget, setDelTarget] = useState<CatItem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ items: CatItem[] }>("/api/categories");
      setItems(res.items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const body = { ...form, parentId: form.parentId || null };
      if (editing) {
        await apiFetch(`/api/categories/${editing.id}`, { method: "PATCH", body: JSON.stringify(body) });
        toast("Category updated");
      } else {
        await apiFetch("/api/categories", { method: "POST", body: JSON.stringify(body) });
        toast("Category created");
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
    setForm((f) => ({ ...f, imageUrl: res.url }));
  };

  const handleDelete = async () => {
    if (!delTarget) return;
    await apiFetch(`/api/categories/${delTarget.id}`, { method: "DELETE" });
    toast("Category deleted");
    setDelTarget(null);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Category Management"
        subtitle="Organize parent categories, subcategories, images, and visibility"
        actions={can("categories", "write") && (
          <button type="button" onClick={() => { setEditing(null); setForm({ name: "", description: "", imageUrl: "", parentId: "", status: "ACTIVE" }); setOpen(true); }} className={btnPrimaryCls}>
            <Plus className="h-4 w-4" /> Add Category
          </button>
        )}
      />

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={5} cols={5} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Parent</th>
                  <th className="px-4 py-3">Products</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {items.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-slate-200 bg-white overflow-hidden shrink-0">
                          {c.imageUrl ? <img src={c.imageUrl} alt={c.name} className="h-full w-full object-contain p-0.5" /> : <div className="h-full w-full bg-slate-100" />}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{c.name}</p>
                          <p className="text-[11px] text-slate-500 line-clamp-1">{c.description || c.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{c.parent?.name ?? "Root"}</td>
                    <td className="px-4 py-3 font-semibold">{c._count.products}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-3 text-right">
                      {can("categories", "write") && (
                        <button type="button" onClick={() => { setEditing(c); setForm({ name: c.name, description: c.description ?? "", imageUrl: c.imageUrl ?? "", parentId: c.parentId ?? "", status: c.status }); setOpen(true); }} className="rounded-lg p-1.5 text-brand-600 hover:bg-brand-50"><Pencil className="h-4 w-4" /></button>
                      )}
                      {can("categories", "delete") && (
                        <button type="button" onClick={() => setDelTarget(c)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit Category" : "Add Category"} size="md">
        <form onSubmit={handleSave} className="space-y-3.5">
          <div><label className="mb-1 block text-xs font-semibold">Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} /></div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Parent Category</label>
            <select value={form.parentId} onChange={(e) => setForm({ ...form, parentId: e.target.value })} className={inputCls}>
              <option value="">None (Root Category)</option>
              {items.filter((i) => i.id !== editing?.id && !i.parentId).map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>
          <div><label className="mb-1 block text-xs font-semibold">Description</label><textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputCls} /></div>
          <div className="flex items-center gap-3">
            <input placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className={inputCls} />
            <label className={`${btnSecondaryCls} cursor-pointer shrink-0`}>
              <ImagePlus className="h-4 w-4" /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
            </label>
          </div>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Category</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(delTarget)} title="Delete Category?" description={`Remove "${delTarget?.name}"? Products will be unassigned.`} onCancel={() => setDelTarget(null)} onConfirm={handleDelete} />
    </div>
  );
}
