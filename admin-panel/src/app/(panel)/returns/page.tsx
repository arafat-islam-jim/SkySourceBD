"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Check, X } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatCurrency, formatDate } from "@/lib/format";

interface ReturnRow {
  id: string;
  reason: string;
  details: string | null;
  status: string;
  createdAt: string;
  order: { orderNumber: string; totalAmount: number };
  customer: { name: string; phone: string };
}

interface RefundRow {
  id: string;
  amount: number;
  method: string;
  status: string;
  reason: string | null;
  createdAt: string;
  order: { orderNumber: string; customer: { name: string } };
}

export default function ReturnsPage() {
  const { toast, can } = useAdmin();
  const [returns, setReturns] = useState<ReturnRow[]>([]);
  const [refunds, setRefunds] = useState<RefundRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalRet, setModalRet] = useState<ReturnRow | null>(null);
  const [modalAction, setModalAction] = useState<"APPROVE" | "REJECT">("APPROVE");
  const [amount, setAmount] = useState("");
  const [resolution, setResolution] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ returns: ReturnRow[]; refunds: RefundRow[] }>("/api/returns");
      setReturns(res.returns);
      setRefunds(res.refunds);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const submitReturnAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalRet) return;
    await apiFetch("/api/returns", {
      method: "PATCH",
      body: JSON.stringify({
        type: "RETURN_ACTION",
        id: modalRet.id,
        action: modalAction,
        resolution,
        amount: modalAction === "APPROVE" ? Number(amount) || modalRet.order.totalAmount : undefined,
      }),
    });
    toast(`Return ${modalAction.toLowerCase()}d`);
    setModalRet(null);
    load();
  };

  const processRefund = async (id: string) => {
    await apiFetch("/api/returns", { method: "PATCH", body: JSON.stringify({ type: "REFUND_ACTION", id, action: "PROCESS_REFUND" }) });
    toast("Refund marked processed");
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Return & Refund Management" subtitle="Review customer return claims with custom refund amounts and notes" />

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Return Requests</h2></div>
        {loading ? <LoadingTable rows={3} cols={5} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr><th className="px-4 py-3">Order</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Reason</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {returns.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-bold text-brand-700">{r.order.orderNumber}</td>
                    <td className="px-4 py-3">{r.customer.name}</td>
                    <td className="px-4 py-3"><p className="font-semibold">{r.reason}</p><p className="text-[11px] text-slate-500">{r.details}</p></td>
                    <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    <td className="px-4 py-3 text-right space-x-1">
                      {can("returns", "write") && r.status === "REQUESTED" && (
                        <>
                          <button type="button" onClick={() => { setModalRet(r); setModalAction("APPROVE"); setAmount(String(r.order.totalAmount)); setResolution("Approved for refund"); }} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white"><Check className="h-3.5 w-3.5" /> Approve</button>
                          <button type="button" onClick={() => { setModalRet(r); setModalAction("REJECT"); setResolution("Outside return policy"); }} className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-semibold text-white"><X className="h-3.5 w-3.5" /> Reject</button>
                        </>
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
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Refund Requests &amp; History</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
              <tr><th className="px-4 py-3">Order</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {refunds.map((f) => (
                <tr key={f.id}>
                  <td className="px-4 py-3 font-bold text-brand-700">{f.order.orderNumber}</td>
                  <td className="px-4 py-3 font-bold">{formatCurrency(f.amount)}</td>
                  <td className="px-4 py-3">{f.method}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(f.createdAt)}</td>
                  <td className="px-4 py-3"><StatusBadge status={f.status} /></td>
                  <td className="px-4 py-3 text-right">
                    {can("returns", "write") && f.status === "PENDING" && (
                      <button type="button" onClick={() => processRefund(f.id)} className="rounded-lg bg-brand-600 px-3 py-1.5 text-[11px] font-semibold text-white">Mark Processed</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={Boolean(modalRet)} onClose={() => setModalRet(null)} title={`${modalAction === "APPROVE" ? "Approve" : "Reject"} Return — ${modalRet?.order.orderNumber ?? ""}`} size="sm">
        <form onSubmit={submitReturnAction} className="space-y-3 text-xs">
          {modalAction === "APPROVE" && (
            <div>
              <label className="mb-1 block font-semibold">Refund Amount (৳)</label>
              <input type="number" required value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} />
            </div>
          )}
          <div>
            <label className="mb-1 block font-semibold">Resolution / Note</label>
            <textarea rows={3} required value={resolution} onChange={(e) => setResolution(e.target.value)} className={inputCls} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalRet(null)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={modalAction === "APPROVE" ? btnPrimaryCls : "rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white"}>Confirm</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
