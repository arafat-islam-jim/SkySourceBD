"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Download } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, downloadCsv, formatCurrency, formatDate } from "@/lib/format";

interface Campaign {
  id: string;
  name: string;
  type: string;
  discountLabel: string | null;
  startDate: string;
  endDate: string;
  budget: number;
  conversions: number;
  status: string;
}

interface Subscriber {
  id: string;
  email: string;
  name: string | null;
  status: string;
  subscribedAt: string;
}

export default function MarketingPage() {
  const { toast, can } = useAdmin();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", type: "FLASH_SALE", discountLabel: "Up to 20% Off", startDate: new Date().toISOString().slice(0, 10), endDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10), budget: "25000", status: "ACTIVE" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ campaigns: Campaign[]; subscribers: Subscriber[] }>("/api/marketing");
      setCampaigns(res.campaigns);
      setSubscribers(res.subscribers);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/marketing", { method: "POST", body: JSON.stringify({ ...form, budget: Number(form.budget) }) });
    toast("Campaign saved");
    setOpen(false);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Marketing Management"
        subtitle="Manage flash sales, discount campaigns, and newsletter subscribers"
        actions={
          <>
            <button type="button" onClick={() => downloadCsv("newsletter-subscribers.csv", ["Email", "Name", "Status", "Subscribed"], subscribers.map((s) => [s.email, s.name ?? "", s.status, s.subscribedAt.slice(0, 10)]))} className={btnSecondaryCls}>
              <Download className="h-4 w-4" /> Export Subscribers
            </button>
            {can("marketing", "write") && (
              <button type="button" onClick={() => setOpen(true)} className={btnPrimaryCls}>
                <Plus className="h-4 w-4" /> New Campaign
              </button>
            )}
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Flash Sales &amp; Promotional Campaigns</h2></div>
        {loading ? <LoadingTable rows={4} cols={6} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr><th className="px-4 py-3">Campaign</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Window</th><th className="px-4 py-3">Budget</th><th className="px-4 py-3">Conversions</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Action</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {campaigns.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3"><p className="font-semibold">{c.name}</p><p className="text-[11px] text-accent-600">{c.discountLabel}</p></td>
                    <td className="px-4 py-3"><StatusBadge status={c.type} /></td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(c.startDate)} → {formatDate(c.endDate)}</td>
                    <td className="px-4 py-3 font-semibold">{formatCurrency(c.budget)}</td>
                    <td className="px-4 py-3 font-bold">{c.conversions}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-3 text-right">
                      {can("marketing", "delete") && (
                        <button type="button" onClick={async () => { await apiFetch(`/api/marketing?id=${c.id}`, { method: "DELETE" }); toast("Campaign removed"); load(); }} className="p-1.5 text-rose-600"><Trash2 className="h-4 w-4" /></button>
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
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Newsletter Subscribers ({subscribers.length})</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
              <tr><th className="px-4 py-2.5">Email</th><th className="px-4 py-2.5">Name</th><th className="px-4 py-2.5">Joined</th><th className="px-4 py-2.5">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {subscribers.map((s) => (
                <tr key={s.id}><td className="px-4 py-2.5 font-medium">{s.email}</td><td className="px-4 py-2.5">{s.name || "—"}</td><td className="px-4 py-2.5 text-slate-500">{formatDate(s.subscribedAt)}</td><td className="px-4 py-2.5"><StatusBadge status={s.status} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Create Campaign" size="md">
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <input required placeholder="Campaign Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputCls}>
              <option value="FLASH_SALE">Flash Sale</option>
              <option value="PROMO">Promo Campaign</option>
              <option value="DISCOUNT">Discount Campaign</option>
            </select>
            <input placeholder="Offer Label" value={form.discountLabel} onChange={(e) => setForm({ ...form, discountLabel: e.target.value })} className={inputCls} />
            <input type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className={inputCls} />
            <input type="date" required value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className={inputCls} />
            <input type="number" placeholder="Budget (৳)" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className={inputCls} />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
              <option value="ACTIVE">Active</option>
              <option value="SCHEDULED">Scheduled</option>
              <option value="ENDED">Ended</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Campaign</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
