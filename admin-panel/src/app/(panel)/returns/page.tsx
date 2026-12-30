"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Check, X } from "lucide-react";
import { Card, LoadingTable, PageHeader, StatusBadge } from "@/components/ui";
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

  const act = async (type: "RETURN_ACTION" | "REFUND_ACTION", id: string, action: "APPROVE" | "REJECT" | "PROCESS_REFUND", amount?: number) => {
    await apiFetch("/api/returns", { method: "PATCH", body: JSON.stringify({ type, id, action, amount }) });
    toast(`Action ${action} completed`);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Return & Refund Management" subtitle="Review customer return claims and process refunds" />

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
                          <button type="button" onClick={() => act("RETURN_ACTION", r.id, "APPROVE", r.order.totalAmount)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white"><Check className="h-3.5 w-3.5" /> Approve</button>
                          <button type="button" onClick={() => act("RETURN_ACTION", r.id, "REJECT")} className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-semibold text-white"><X className="h-3.5 w-3.5" /> Reject</button>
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
                      <button type="button" onClick={() => act("REFUND_ACTION", f.id, "PROCESS_REFUND")} className="rounded-lg bg-brand-600 px-3 py-1.5 text-[11px] font-semibold text-white">Mark Processed</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
