"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Package, AlertTriangle, XCircle, Layers, SlidersHorizontal, Search } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatCard, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatDateTime } from "@/lib/format";

interface InvProduct {
  id: string;
  name: string;
  sku: string;
  stockQty: number;
  lowStockLevel: number;
  status: string;
  category?: { name: string } | null;
}

interface HistRow {
  id: string;
  changeType: string;
  quantityDiff: number;
  previousQty: number;
  newQty: number;
  reason: string | null;
  createdAt: string;
  product: { name: string; sku: string };
  admin?: { name: string } | null;
}

export default function InventoryPage() {
  const { toast, can } = useAdmin();
  const [filter, setFilter] = useState("ALL");
  const [q, setQ] = useState("");
  const [products, setProducts] = useState<InvProduct[]>([]);
  const [history, setHistory] = useState<HistRow[]>([]);
  const [summary, setSummary] = useState({ totalSkus: 0, totalUnits: 0, lowStock: 0, outOfStock: 0 });
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState<InvProduct | null>(null);
  const [form, setForm] = useState({ mode: "ADD", quantity: "10", reorderLevel: "10", reason: "Warehouse restock", reference: "" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ filter });
      if (q.trim()) qs.set("q", q.trim());
      const res = await apiFetch<{ products: InvProduct[]; history: HistRow[]; summary: typeof summary }>(`/api/inventory?${qs.toString()}`);
      setProducts(res.products);
      setHistory(res.history);
      setSummary(res.summary);
    } finally {
      setLoading(false);
    }
  }, [filter, q]);

  useEffect(() => { load(); }, [load]);

  const handleAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;
    try {
      await apiFetch("/api/inventory", {
        method: "POST",
        body: JSON.stringify({ productId: target.id, ...form, quantity: Number(form.quantity), reorderLevel: Number(form.reorderLevel) }),
      });
      toast(`Updated stock for ${target.sku}`);
      setTarget(null);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Inventory Management" subtitle="Monitor stock levels, low-stock alerts, and full adjustment audit logs" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Total SKUs" value={summary.totalSkus} icon={<Layers className="h-5 w-5" />} tone="teal" />
        <StatCard label="Total Units" value={summary.totalUnits} icon={<Package className="h-5 w-5" />} tone="emerald" />
        <StatCard label="Low Stock" value={summary.lowStock} icon={<AlertTriangle className="h-5 w-5" />} tone="amber" />
        <StatCard label="Out of Stock" value={summary.outOfStock} icon={<XCircle className="h-5 w-5" />} tone="rose" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex gap-2">
          {[{ k: "ALL", l: "All Stock" }, { k: "LOW", l: "Low Stock" }, { k: "OUT", l: "Out of Stock" }].map((f) => (
            <button key={f.k} type="button" onClick={() => setFilter(f.k)} className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${filter === f.k ? "bg-brand-600 text-white" : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>
              {f.l}
            </button>
          ))}
        </div>
        <div className="relative min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search SKU or product..." className={`${inputCls} pl-9`} />
        </div>
      </div>

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={6} cols={5} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Available</th>
                  <th className="px-4 py-3">Reorder Level</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-mono text-[11px]">{p.sku}</td>
                    <td className="px-4 py-3 font-semibold">{p.name}</td>
                    <td className="px-4 py-3"><span className={`font-bold ${p.stockQty === 0 ? "text-rose-600" : p.stockQty <= p.lowStockLevel ? "text-amber-600" : "text-emerald-600"}`}>{p.stockQty}</span></td>
                    <td className="px-4 py-3 text-slate-500">{p.lowStockLevel}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.stockQty === 0 ? "OUT_OF_STOCK" : p.status} /></td>
                    <td className="px-4 py-3 text-right">
                      {can("inventory", "write") && (
                        <button type="button" onClick={() => { setTarget(p); setForm({ mode: "ADD", quantity: "10", reorderLevel: String(p.lowStockLevel), reason: "Warehouse restock", reference: "" }); }} className={btnSecondaryCls}>
                          <SlidersHorizontal className="h-3.5 w-3.5" /> Adjust
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-bold">Stock Adjustment History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
              <tr><th className="px-4 py-2.5">Date</th><th className="px-4 py-2.5">Product</th><th className="px-4 py-2.5">Type</th><th className="px-4 py-2.5">Change</th><th className="px-4 py-2.5">Reason</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {history.map((h) => (
                <tr key={h.id}>
                  <td className="px-4 py-2.5 text-slate-500">{formatDateTime(h.createdAt)}</td>
                  <td className="px-4 py-2.5 font-medium">{h.product.name} ({h.product.sku})</td>
                  <td className="px-4 py-2.5"><StatusBadge status={h.changeType} /></td>
                  <td className="px-4 py-2.5 font-bold">{h.previousQty} → {h.newQty} ({h.quantityDiff >= 0 ? `+${h.quantityDiff}` : h.quantityDiff})</td>
                  <td className="px-4 py-2.5 text-slate-500">{h.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={Boolean(target)} onClose={() => setTarget(null)} title={`Adjust Stock — ${target?.sku ?? ""}`} size="sm">
        <form onSubmit={handleAdjust} className="space-y-3.5 text-xs">
          <p className="text-slate-500">Current Stock: <strong>{target?.stockQty} units</strong></p>
          <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })} className={inputCls}>
            <option value="ADD">Add Stock (+)</option>
            <option value="REMOVE">Remove Stock (-)</option>
            <option value="SET">Set Exact Quantity (=)</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="mb-1 block text-[11px] font-semibold">Quantity</label><input type="number" min="0" required value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className={inputCls} /></div>
            <div><label className="mb-1 block text-[11px] font-semibold">Reorder Level</label><input type="number" min="0" required value={form.reorderLevel} onChange={(e) => setForm({ ...form, reorderLevel: e.target.value })} className={inputCls} /></div>
          </div>
          <input required value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className={inputCls} placeholder="Reason" />
          <input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} className={inputCls} placeholder="Reference PO # (optional)" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setTarget(null)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Apply Adjustment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
