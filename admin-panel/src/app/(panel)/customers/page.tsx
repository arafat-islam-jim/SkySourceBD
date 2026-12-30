"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Search, Eye, Ban, CheckCircle2 } from "lucide-react";
import { Card, EmptyState, LoadingTable, Modal, PageHeader, Pagination, StatusBadge, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatCurrency, formatDate } from "@/lib/format";

interface CustomerRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  totalSpent: number;
  createdAt: string;
  _count: { orders: number; reviews: number };
}

interface CustomerDetail extends CustomerRow {
  addresses: Array<{ id: string; street: string; city: string; district: string }>;
  orders: Array<{ id: string; orderNumber: string; totalAmount: number; status: string; createdAt: string }>;
}

export default function CustomersPage() {
  const { toast, can } = useAdmin();
  const [items, setItems] = useState<CustomerRow[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState<CustomerDetail | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ page: String(page), limit: "12", status });
      if (q.trim()) qs.set("q", q.trim());
      const res = await apiFetch<{ items: CustomerRow[]; pagination: { page: number; pages: number; total: number } }>(`/api/customers?${qs.toString()}`);
      setItems(res.items);
      setPagination(res.pagination);
    } finally {
      setLoading(false);
    }
  }, [page, q, status]);

  useEffect(() => { load(); }, [load]);

  const toggleBlock = async (c: CustomerRow) => {
    const next = c.status === "BLOCKED" ? "ACTIVE" : "BLOCKED";
    await apiFetch(`/api/customers/${c.id}`, { method: "PATCH", body: JSON.stringify({ status: next }) });
    toast(`${c.name} marked as ${next}`);
    load();
  };

  const viewDetail = async (id: string) => {
    const res = await apiFetch<CustomerDetail>(`/api/customers/${id}`);
    setDetail(res);
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Customer Management" subtitle="Inspect purchase history, edit statuses, and block/unblock accounts" />
      <Card className="p-3.5 flex flex-wrap gap-2.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search name, email, phone..." className={`${inputCls} pl-9`} />
        </div>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className={`${inputCls} w-auto`}>
          <option value="ALL">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="BLOCKED">Blocked</option>
        </select>
      </Card>

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={6} cols={6} /> : items.length === 0 ? <EmptyState title="No customers found" /> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Orders</th>
                    <th className="px-4 py-3">Total Spent</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {items.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900 dark:text-white">{c.name}</p>
                        <p className="text-[11px] text-slate-500">{c.email}</p>
                      </td>
                      <td className="px-4 py-3">{c.phone}</td>
                      <td className="px-4 py-3 font-semibold">{c._count.orders}</td>
                      <td className="px-4 py-3 font-bold text-brand-700 dark:text-brand-300">{formatCurrency(c.totalSpent)}</td>
                      <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3 text-right space-x-1">
                        <button type="button" onClick={() => viewDetail(c.id)} className={btnSecondaryCls}><Eye className="h-3.5 w-3.5" /> History</button>
                        {can("customers", "write") && (
                          <button type="button" onClick={() => toggleBlock(c)} className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold ${c.status === "BLOCKED" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`}>
                            {c.status === "BLOCKED" ? <><CheckCircle2 className="h-3.5 w-3.5" /> Unblock</> : <><Ban className="h-3.5 w-3.5" /> Block</>}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={pagination.page} pages={pagination.pages} total={pagination.total} onChange={setPage} />
          </>
        )}
      </Card>

      <Modal open={Boolean(detail)} onClose={() => setDetail(null)} title={`Customer Profile — ${detail?.name ?? ""}`} size="lg">
        {detail && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <div><span className="text-slate-400">Email:</span> <strong>{detail.email}</strong></div>
              <div><span className="text-slate-400">Phone:</span> <strong>{detail.phone}</strong></div>
              <div><span className="text-slate-400">Joined:</span> <strong>{formatDate(detail.createdAt)}</strong></div>
              <div><span className="text-slate-400">Status:</span> <StatusBadge status={detail.status} /></div>
            </div>
            <div>
              <p className="font-bold mb-2">Order History ({detail.orders.length})</p>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {detail.orders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between px-4 py-2.5">
                    <div>
                      <span className="font-semibold text-brand-700">{o.orderNumber}</span>
                      <span className="ml-2 text-slate-400">{formatDate(o.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <strong>{formatCurrency(o.totalAmount)}</strong>
                      <StatusBadge status={o.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
