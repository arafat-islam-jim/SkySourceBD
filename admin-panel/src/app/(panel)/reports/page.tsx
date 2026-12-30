"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import { Card, LoadingTable, PageHeader, btnPrimaryCls, btnSecondaryCls } from "@/components/ui";
import { apiFetch, downloadCsv, downloadExcel } from "@/lib/format";

const REPORT_TYPES = [
  { key: "sales", label: "All Orders" },
  { key: "daily", label: "Daily Sales" },
  { key: "weekly", label: "Weekly Sales" },
  { key: "monthly", label: "Monthly Sales" },
  { key: "yearly", label: "Yearly Sales" },
  { key: "best-sellers", label: "Best Selling" },
  { key: "products", label: "Products" },
  { key: "customers", label: "Customers" },
  { key: "inventory", label: "Inventory" },
  { key: "payments", label: "Payments" },
  { key: "returns", label: "Returns & Refunds" },
];

export default function ReportsPage() {
  const [type, setType] = useState("sales");
  const [data, setData] = useState<{ title: string; headers: string[]; rows: (string | number)[][] } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<typeof data>(`/api/reports?type=${type}`);
      setData(res);
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Generate live database reports and export as CSV, Excel, or PDF"
        actions={
          <>
            <button type="button" disabled={!data} onClick={() => data && downloadCsv(`${type}-report.csv`, data.headers, data.rows)} className={btnSecondaryCls}>
              <Download className="h-4 w-4" /> CSV
            </button>
            <button type="button" disabled={!data} onClick={() => data && downloadExcel(`${type}-report.xls`, data.headers, data.rows)} className={btnSecondaryCls}>
              <FileSpreadsheet className="h-4 w-4" /> Excel
            </button>
            <button type="button" onClick={() => window.print()} className={btnPrimaryCls}>
              <Printer className="h-4 w-4" /> Export PDF
            </button>
          </>
        }
      />

      <div className="flex flex-wrap gap-2 no-print">
        {REPORT_TYPES.map((rt) => (
          <button key={rt.key} type="button" onClick={() => setType(rt.key)} className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${type === rt.key ? "bg-brand-600 text-white" : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>
            {rt.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold">{data?.title ?? "Loading..."}</h2>
          <span className="text-xs text-slate-500">{data?.rows.length ?? 0} rows</span>
        </div>
        {loading ? <LoadingTable rows={6} cols={6} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                <tr>{data?.headers.map((h) => <th key={h} className="px-4 py-3 whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {data?.rows.map((row, idx) => (
                  <tr key={idx}>{row.map((cell, ci) => <td key={ci} className="px-4 py-2.5 whitespace-nowrap">{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
