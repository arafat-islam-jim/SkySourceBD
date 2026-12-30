"use client";

import React, { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Eye, Printer } from "lucide-react";
import {
  Card,
  EmptyState,
  LoadingTable,
  Modal,
  PageHeader,
  Pagination,
  StatusBadge,
  btnPrimaryCls,
  btnSecondaryCls,
  inputCls,
} from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatCurrency, formatDate } from "@/lib/format";

const ORDER_TABS = [
  "ALL",
  "NEW",
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "RETURN_REQUESTED",
  "REFUNDED",
];

interface OrderRow {
  id: string;
  orderNumber: string;
  subtotal: number;
  discountAmount: number;
  shippingCharge: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  deliveryPartner: string | null;
  trackingNumber: string | null;
  internalNotes: string | null;
  createdAt: string;
  customer: { id: string; name: string; email: string; phone: string };
  address?: { street: string; city: string; district: string } | null;
  items: Array<{ id: string; productName: string; sku: string; unitPrice: number; quantity: number; lineTotal: number }>;
}

function OrdersInner() {
  const params = useSearchParams();
  const { toast, can } = useAdmin();

  const [tab, setTab] = useState("ALL");
  const [payFilter, setPayFilter] = useState("ALL");
  const [q, setQ] = useState(params.get("q") || "");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<OrderRow[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [activeOrder, setActiveOrder] = useState<OrderRow | null>(null);
  const [editState, setEditState] = useState({ status: "", paymentStatus: "", deliveryPartner: "", trackingNumber: "", internalNotes: "" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ page: String(page), limit: "12", status: tab, paymentStatus: payFilter });
      if (q.trim()) qs.set("q", q.trim());
      const res = await apiFetch<{ items: OrderRow[]; counts: Record<string, number>; pagination: { page: number; pages: number; total: number } }>(`/api/orders?${qs.toString()}`);
      setItems(res.items);
      setCounts(res.counts);
      setPagination(res.pagination);
    } finally {
      setLoading(false);
    }
  }, [page, tab, payFilter, q]);

  useEffect(() => { load(); }, [load]);

  const openOrder = (o: OrderRow) => {
    setActiveOrder(o);
    setEditState({
      status: o.status,
      paymentStatus: o.paymentStatus,
      deliveryPartner: o.deliveryPartner ?? "",
      trackingNumber: o.trackingNumber ?? "",
      internalNotes: o.internalNotes ?? "",
    });
  };

  const handleUpdate = async () => {
    if (!activeOrder) return;
    try {
      const updated = await apiFetch<OrderRow>(`/api/orders/${activeOrder.id}`, {
        method: "PATCH",
        body: JSON.stringify(editState),
      });
      setActiveOrder(updated);
      toast(`Updated ${updated.orderNumber}`);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Order Management" subtitle="Track every order lifecycle state, tracking number, and printable invoice" />

      {/* Status Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-print">
        {ORDER_TABS.map((t) => {
          const active = tab === t;
          const cnt = t === "ALL" ? Object.values(counts).reduce((a, b) => a + b, 0) : counts[t] ?? 0;
          return (
            <button
              key={t}
              type="button"
              onClick={() => { setTab(t); setPage(1); }}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition inline-flex items-center gap-1.5 ${
                active ? "bg-brand-600 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {t.replace(/_/g, " ")}
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${active ? "bg-white/20" : "bg-slate-100 dark:bg-slate-800"}`}>{cnt}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Payment Filter */}
      <Card className="p-3.5 flex flex-wrap gap-2.5 no-print">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search order #, customer, email, tracking #..." className={`${inputCls} pl-9`} />
        </div>
        <select value={payFilter} onChange={(e) => { setPayFilter(e.target.value); setPage(1); }} className={`${inputCls} w-auto`}>
          <option value="ALL">All Payment Status</option>
          <option value="PAID">Paid</option>
          <option value="PENDING">Pending</option>
          <option value="FAILED">Failed</option>
          <option value="REFUNDED">Refunded</option>
        </select>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden no-print">
        {loading ? <LoadingTable rows={6} cols={7} /> : items.length === 0 ? <EmptyState title="No orders found" /> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-4 py-3">Order #</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {items.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3">
                        <p className="font-bold text-brand-700 dark:text-brand-300">{o.orderNumber}</p>
                        <p className="text-[10px] text-slate-400">{formatDate(o.createdAt)}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900 dark:text-white">{o.customer.name}</p>
                        <p className="text-[10px] text-slate-500">{o.customer.phone}</p>
                      </td>
                      <td className="px-4 py-3">{o.items.length} SKU(s)</td>
                      <td className="px-4 py-3 font-bold">{formatCurrency(o.totalAmount)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={o.paymentStatus} />
                        <p className="text-[10px] text-slate-400 mt-0.5">{o.paymentMethod}</p>
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                      <td className="px-4 py-3 text-right">
                        <button type="button" onClick={() => openOrder(o)} className={btnSecondaryCls}>
                          <Eye className="h-3.5 w-3.5" /> Details
                        </button>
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

      {/* Order Detail & Invoice Modal */}
      <Modal open={Boolean(activeOrder)} onClose={() => setActiveOrder(null)} title={`Order ${activeOrder?.orderNumber ?? ""}`} size="xl">
        {activeOrder && (
          <div className="space-y-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">Invoice — {activeOrder.orderNumber}</p>
                <p className="text-slate-500">{formatDate(activeOrder.createdAt)} · {activeOrder.customer.name} ({activeOrder.customer.phone})</p>
                {activeOrder.address && <p className="text-slate-500">{activeOrder.address.street}, {activeOrder.address.city}, {activeOrder.address.district}</p>}
              </div>
              <button type="button" onClick={() => window.print()} className={btnSecondaryCls}>
                <Printer className="h-4 w-4" /> Print / PDF Invoice
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-3 py-2">Product</th>
                    <th className="px-3 py-2">SKU</th>
                    <th className="px-3 py-2">Price</th>
                    <th className="px-3 py-2">Qty</th>
                    <th className="px-3 py-2 text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeOrder.items.map((it) => (
                    <tr key={it.id}>
                      <td className="px-3 py-2 font-medium">{it.productName}</td>
                      <td className="px-3 py-2 font-mono text-[11px]">{it.sku}</td>
                      <td className="px-3 py-2">{formatCurrency(it.unitPrice)}</td>
                      <td className="px-3 py-2">{it.quantity}</td>
                      <td className="px-3 py-2 text-right font-semibold">{formatCurrency(it.lineTotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-end space-y-1 text-xs">
              <p>Subtotal: <strong>{formatCurrency(activeOrder.subtotal)}</strong></p>
              <p>Discount: <strong>- {formatCurrency(activeOrder.discountAmount)}</strong></p>
              <p>Shipping: <strong>{formatCurrency(activeOrder.shippingCharge)}</strong></p>
              <p className="text-sm font-bold text-brand-700 dark:text-brand-300">Grand Total: {formatCurrency(activeOrder.totalAmount)}</p>
            </div>

            {can("orders", "write") && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950 no-print">
                <p className="font-bold text-slate-900 dark:text-white">Update Status &amp; Logistics</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">Order Status</label>
                    <select value={editState.status} onChange={(e) => setEditState({ ...editState, status: e.target.value })} className={inputCls}>
                      {ORDER_TABS.filter((x) => x !== "ALL").map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">Payment Status</label>
                    <select value={editState.paymentStatus} onChange={(e) => setEditState({ ...editState, paymentStatus: e.target.value })} className={inputCls}>
                      <option value="PENDING">PENDING</option>
                      <option value="PAID">PAID</option>
                      <option value="FAILED">FAILED</option>
                      <option value="REFUNDED">REFUNDED</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">Delivery Partner</label>
                    <input value={editState.deliveryPartner} onChange={(e) => setEditState({ ...editState, deliveryPartner: e.target.value })} className={inputCls} placeholder="e.g. Pathao Courier" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">Tracking Number</label>
                    <input value={editState.trackingNumber} onChange={(e) => setEditState({ ...editState, trackingNumber: e.target.value })} className={inputCls} placeholder="e.g. PTH-99201" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold">Internal Order Notes</label>
                  <textarea rows={2} value={editState.internalNotes} onChange={(e) => setEditState({ ...editState, internalNotes: e.target.value })} className={inputCls} />
                </div>
                <div className="flex justify-end">
                  <button type="button" onClick={handleUpdate} className={btnPrimaryCls}>Save Order Update</button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<LoadingTable rows={6} cols={6} />}>
      <OrdersInner />
    </Suspense>
  );
}
