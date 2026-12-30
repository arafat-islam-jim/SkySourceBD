"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Card, ConfirmDialog, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatCurrency, formatDate } from "@/lib/format";

interface CouponItem {
  id: string;
  code: string;
  description: string | null;
  discountType: string;
  discountValue: number;
  minOrderAmount: number;
  maxDiscount: number | null;
  usageLimit: number | null;
  usedCount: number;
  expiresAt: string | null;
  status: string;
}

export default function CouponsPage() {
  const { toast, can } = useAdmin();
  const [items, setItems] = useState<CouponItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CouponItem | null>(null);
  const [delTarget, setDelTarget] = useState<CouponItem | null>(null);
  const [form, setForm] = useState({ code: "", description: "", discountType: "PERCENTAGE", discountValue: "10", minOrderAmount: "0", maxDiscount: "", usageLimit: "100", expiresAt: "", status: "ACTIVE" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ items: CouponItem[] }>("/api/coupons");
      setItems(res.items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      discountValue: Number(form.discountValue),
      minOrderAmount: Number(form.minOrderAmount || 0),
      maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : null,
      usageLimit: form.usageLimit ? Number(form.usageLimit) : null,
      expiresAt: form.expiresAt || null,
    };
    if (editing) {
      await apiFetch(`/api/coupons/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      toast("Coupon updated");
    } else {
      await apiFetch("/api/coupons", { method: "POST", body: JSON.stringify(payload) });
      toast("Coupon created");
    }
    setOpen(false);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Coupon & Discount Management"
        subtitle="Create percentage or fixed discount codes with limits and expiration dates"
        actions={can("coupons", "write") && (
          <button type="button" onClick={() => { setEditing(null); setForm({ code: "", description: "", discountType: "PERCENTAGE", discountValue: "10", minOrderAmount: "0", maxDiscount: "", usageLimit: "100", expiresAt: "", status: "ACTIVE" }); setOpen(true); }} className={btnPrimaryCls}>
            <Plus className="h-4 w-4" /> Create Coupon
          </button>
        )}
      />

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={4} cols={6} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Min Order</th>
                  <th className="px-4 py-3">Usage</th>
                  <th className="px-4 py-3">Expiry</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {items.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3"><p className="font-mono font-bold text-brand-700 dark:text-brand-300">{c.code}</p><p className="text-[11px] text-slate-500">{c.description}</p></td>
                    <td className="px-4 py-3 font-bold">{c.discountType === "PERCENTAGE" ? `${c.discountValue}%` : formatCurrency(c.discountValue)}</td>
                    <td className="px-4 py-3">{formatCurrency(c.minOrderAmount)}</td>
                    <td className="px-4 py-3">{c.usedCount} / {c.usageLimit ?? "∞"}</td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(c.expiresAt)}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-3 text-right">
                      {can("coupons", "write") && <button type="button" onClick={() => { setEditing(c); setForm({ code: c.code, description: c.description ?? "", discountType: c.discountType, discountValue: String(c.discountValue), minOrderAmount: String(c.minOrderAmount), maxDiscount: c.maxDiscount ? String(c.maxDiscount) : "", usageLimit: c.usageLimit ? String(c.usageLimit) : "", expiresAt: c.expiresAt ? c.expiresAt.slice(0, 10) : "", status: c.status }); setOpen(true); }} className="p-1.5 text-brand-600"><Pencil className="h-4 w-4" /></button>}
                      {can("coupons", "delete") && <button type="button" onClick={() => setDelTarget(c)} className="p-1.5 text-rose-600"><Trash2 className="h-4 w-4" /></button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit Coupon" : "Create Coupon"} size="md">
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <input required placeholder="CODE (e.g. SAVE15)" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} className={inputCls} />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputCls} />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })} className={inputCls}>
              <option value="PERCENTAGE">Percentage (%)</option>
              <option value="FIXED">Fixed Amount (৳)</option>
            </select>
            <input required type="number" step="0.01" placeholder="Value" value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: e.target.value })} className={inputCls} />
            <input type="number" placeholder="Min Order (৳)" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} className={inputCls} />
            <input type="number" placeholder="Max Discount (৳)" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} className={inputCls} />
            <input type="number" placeholder="Usage Limit" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} className={inputCls} />
            <input type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} className={inputCls} />
          </div>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Coupon</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(delTarget)} title="Delete Coupon?" description={`Delete "${delTarget?.code}"?`} onCancel={() => setDelTarget(null)} onConfirm={async () => { if (!delTarget) return; await apiFetch(`/api/coupons/${delTarget.id}`, { method: "DELETE" }); toast("Deleted"); setDelTarget(null); load(); }} />
    </div>
  );
}
