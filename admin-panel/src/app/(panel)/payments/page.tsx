"use client";

import React, { useEffect, useState, useCallback } from "react";
import { CreditCard, Clock, XCircle, Banknote, RotateCcw, Download } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatCard, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, downloadCsv, formatCurrency, formatDateTime } from "@/lib/format";

interface PaymentRow {
  id: string;
  method: string;
  amount: number;
  status: string;
  gatewayRef: string | null;
  createdAt: string;
  order: { orderNumber: string; customer: { name: string } };
}

interface TxRow {
  id: string;
  txRef: string;
  type: string;
  amount: number;
  status: string;
  gateway: string;
  createdAt: string;
  payment: { order: { orderNumber: string } };
}

export default function PaymentsPage() {
  const { toast, can } = useAdmin();
  const [status, setStatus] = useState("ALL");
  const [method, setMethod] = useState("ALL");
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [transactions, setTransactions] = useState<TxRow[]>([]);
  const [summary, setSummary] = useState({ totalCollected: 0, pendingAmount: 0, failedCount: 0, codTotal: 0 });
  const [loading, setLoading] = useState(true);
  const [refundTarget, setRefundTarget] = useState<PaymentRow | null>(null);
  const [refundReason, setRefundReason] = useState("Customer approved refund");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ payments: PaymentRow[]; transactions: TxRow[]; summary: typeof summary }>(
        `/api/payments?status=${status}&method=${method}`
      );
      setPayments(res.payments);
      setTransactions(res.transactions);
      setSummary(res.summary);
    } finally {
      setLoading(false);
    }
  }, [status, method]);

  useEffect(() => { load(); }, [load]);

  const handleRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundTarget) return;
    await apiFetch("/api/payments", {
      method: "POST",
      body: JSON.stringify({ paymentId: refundTarget.id, amount: refundTarget.amount, reason: refundReason }),
    });
    toast("Refund processed");
    setRefundTarget(null);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Payment Management"
        subtitle="Monitor successful, pending, failed, COD, online transactions, and refunds"
        actions={
          <button
            type="button"
            onClick={() => downloadCsv("payment-report.csv", ["Order #", "Customer", "Method", "Amount", "Status", "Gateway Ref", "Date"], payments.map((p) => [p.order.orderNumber, p.order.customer.name, p.method, p.amount, p.status, p.gatewayRef ?? "", p.createdAt.slice(0, 10)]))}
            className={btnSecondaryCls}
          >
            <Download className="h-4 w-4" /> Export Report
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Collected" value={formatCurrency(summary.totalCollected)} icon={<CreditCard className="h-5 w-5" />} tone="emerald" />
        <StatCard label="Pending" value={formatCurrency(summary.pendingAmount)} icon={<Clock className="h-5 w-5" />} tone="amber" />
        <StatCard label="Failed" value={summary.failedCount} icon={<XCircle className="h-5 w-5" />} tone="rose" />
        <StatCard label="COD Records" value={formatCurrency(summary.codTotal)} icon={<Banknote className="h-5 w-5" />} tone="teal" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-2">
          {["ALL", "SUCCESS", "PENDING", "FAILED", "REFUNDED"].map((s) => (
            <button key={s} type="button" onClick={() => setStatus(s)} className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${status === s ? "bg-brand-600 text-white" : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>
              {s}
            </button>
          ))}
        </div>
        <select value={method} onChange={(e) => setMethod(e.target.value)} className={`${inputCls} w-auto`}>
          <option value="ALL">All Methods</option>
          <option value="BKASH">bKash</option>
          <option value="NAGAD">Nagad</option>
          <option value="CARD">Card</option>
          <option value="BANK">Bank Transfer</option>
          <option value="COD">Cash on Delivery</option>
        </select>
      </div>

      <Card className="overflow-hidden">
        {loading ? <LoadingTable rows={6} cols={6} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">Order #</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-bold text-brand-700 dark:text-brand-300">{p.order.orderNumber}</td>
                    <td className="px-4 py-3">{p.order.customer.name}</td>
                    <td className="px-4 py-3 font-semibold">{p.method}</td>
                    <td className="px-4 py-3 font-bold">{formatCurrency(p.amount)}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                    <td className="px-4 py-3 text-slate-500">{formatDateTime(p.createdAt)}</td>
                    <td className="px-4 py-3 text-right">
                      {can("payments", "write") && p.status === "SUCCESS" && (
                        <button type="button" onClick={() => setRefundTarget(p)} className={btnSecondaryCls}>
                          <RotateCcw className="h-3.5 w-3.5" /> Refund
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
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800"><h2 className="text-sm font-bold">Transaction History Log</h2></div>
        <div className="overflow-x-auto max-h-72">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 sticky top-0 dark:bg-slate-800">
              <tr><th className="px-4 py-2.5">Tx Ref</th><th className="px-4 py-2.5">Order #</th><th className="px-4 py-2.5">Type</th><th className="px-4 py-2.5">Gateway</th><th className="px-4 py-2.5">Amount</th><th className="px-4 py-2.5">Status</th><th className="px-4 py-2.5">Time</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-2 font-mono text-[11px]">{t.txRef}</td>
                  <td className="px-4 py-2 font-semibold">{t.payment.order.orderNumber}</td>
                  <td className="px-4 py-2"><StatusBadge status={t.type} /></td>
                  <td className="px-4 py-2">{t.gateway}</td>
                  <td className="px-4 py-2 font-bold">{formatCurrency(t.amount)}</td>
                  <td className="px-4 py-2"><StatusBadge status={t.status} /></td>
                  <td className="px-4 py-2 text-slate-500">{formatDateTime(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={Boolean(refundTarget)} onClose={() => setRefundTarget(null)} title="Issue Payment Refund" size="sm">
        <form onSubmit={handleRefund} className="space-y-3 text-xs">
          <p>Refund <strong>{formatCurrency(refundTarget?.amount ?? 0)}</strong> on <strong>{refundTarget?.order.orderNumber}</strong>?</p>
          <input required value={refundReason} onChange={(e) => setRefundReason(e.target.value)} className={inputCls} placeholder="Reason" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setRefundTarget(null)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Process Refund</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
