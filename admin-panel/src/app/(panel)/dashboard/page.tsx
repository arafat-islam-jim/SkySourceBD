"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Package,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { Card, PageHeader, StatCard, StatusBadge, inputCls } from "@/components/ui";
import { apiFetch, formatCurrency, formatDate } from "@/lib/format";

interface DashboardData {
  stats: {
    totalRevenue: number;
    totalSales: number;
    totalOrders: number;
    rangeOrders: number;
    totalProducts: number;
    totalCustomers: number;
    pendingOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    lowStockCount: number;
    monthlyRevenue: number;
    dailySales: number;
    dailyOrderCount: number;
  };
  charts: {
    revenueChart: Array<{ label: string; revenue: number; orders: number }>;
    orderStatusChart: Array<{ name: string; value: number; color: string }>;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    totalAmount: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
    customer: { name: string; email: string };
  }>;
  recentCustomers: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: string;
    _count: { orders: number };
  }>;
  bestSellingProducts: Array<{
    productId: string | null;
    name: string;
    sku: string;
    soldQty: number;
    revenue: number;
  }>;
  lowStockProducts: Array<{
    id: string;
    name: string;
    sku: string;
    stockQty: number;
    lowStockLevel: number;
    category?: { name: string } | null;
  }>;
}

const RANGES = [
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "7d", label: "Last 7 Days" },
  { key: "30d", label: "Last 30 Days" },
  { key: "month", label: "This Month" },
  { key: "custom", label: "Custom" },
];

export default function DashboardPage() {
  const [range, setRange] = useState("30d");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ range });
      if (range === "custom" && start) qs.set("start", start);
      if (range === "custom" && end) qs.set("end", end);
      const res = await apiFetch<DashboardData>(`/api/dashboard?${qs.toString()}`);
      setData(res);
    } finally {
      setLoading(false);
    }
  }, [range, start, end]);

  useEffect(() => {
    load();
  }, [load]);

  const s = data?.stats;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        subtitle="Live business metrics pulled directly from your relational database"
        actions={
          <div className="flex flex-wrap items-center gap-1.5">
            {RANGES.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRange(r.key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  range === r.key
                    ? "bg-brand-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      {range === "custom" && (
        <Card className="p-3.5 flex flex-wrap items-center gap-3">
          <Calendar className="h-4 w-4 text-brand-600" />
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={`${inputCls} w-auto`} />
          <span className="text-xs text-slate-400">to</span>
          <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className={`${inputCls} w-auto`} />
        </Card>
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5">
        <StatCard
          label="Total Revenue"
          value={s ? formatCurrency(s.totalRevenue) : "—"}
          sub={s ? `Monthly: ${formatCurrency(s.monthlyRevenue)}` : ""}
          icon={<DollarSign className="h-5 w-5" />}
          tone="teal"
        />
        <StatCard
          label="Total Sales (Range)"
          value={s ? formatCurrency(s.totalSales) : "—"}
          sub={s ? `Today: ${formatCurrency(s.dailySales)}` : ""}
          icon={<TrendingUp className="h-5 w-5" />}
          tone="emerald"
        />
        <StatCard
          label="Total Orders"
          value={s?.totalOrders ?? "—"}
          sub={s ? `${s.rangeOrders} in selected range` : ""}
          icon={<ShoppingCart className="h-5 w-5" />}
          tone="indigo"
        />
        <StatCard
          label="Total Products"
          value={s?.totalProducts ?? "—"}
          sub={s ? `${s.lowStockCount} low stock` : ""}
          icon={<Package className="h-5 w-5" />}
          tone="slate"
        />
        <StatCard
          label="Total Customers"
          value={s?.totalCustomers ?? "—"}
          sub="Registered buyers"
          icon={<Users className="h-5 w-5" />}
          tone="teal"
        />
      </div>

      {/* Status Breakdown Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Pending Orders" value={s?.pendingOrders ?? "—"} icon={<Clock className="h-5 w-5" />} tone="amber" />
        <StatCard label="Completed Orders" value={s?.completedOrders ?? "—"} icon={<CheckCircle2 className="h-5 w-5" />} tone="emerald" />
        <StatCard label="Cancelled Orders" value={s?.cancelledOrders ?? "—"} icon={<XCircle className="h-5 w-5" />} tone="rose" />
        <StatCard label="Low Stock Alerts" value={s?.lowStockCount ?? "—"} icon={<AlertTriangle className="h-5 w-5" />} tone="amber" />
      </div>

      {/* Interactive Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Revenue &amp; Sales Analytics</h2>
              <p className="text-xs text-slate-500">Daily non-cancelled revenue trend</p>
            </div>
            {loading && <span className="text-[11px] text-brand-600 animate-pulse">Refreshing...</span>}
          </div>
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.charts.revenueChart ?? []}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0e6b7e" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0e6b7e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Area type="monotone" dataKey="revenue" stroke="#0e6b7e" strokeWidth={2.5} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 flex flex-col">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Order Analytics</h2>
          <p className="text-xs text-slate-500 mb-3">Distribution by order status</p>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data?.charts.orderStatusChart ?? []} dataKey="value" nameKey="name" innerRadius={52} outerRadius={82} paddingAngle={3}>
                  {(data?.charts.orderStatusChart ?? []).map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
            {(data?.charts.orderStatusChart ?? []).map((entry) => (
              <div key={entry.name} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                <span className="text-slate-600 dark:text-slate-300 truncate">{entry.name}</span>
                <span className="ml-auto font-bold text-slate-900 dark:text-white">{entry.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Best Sellers Bar Chart + Low Stock */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Best Selling Products</h2>
            <Link href="/products" className="text-xs font-semibold text-brand-600 hover:underline inline-flex items-center gap-0.5">
              View All <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.bestSellingProducts ?? []} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="sku" width={78} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `${v} units`} />
                <Bar dataKey="soldQty" fill="#f58220" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Low Stock Products</h2>
            <Link href="/inventory" className="text-xs font-semibold text-brand-600 hover:underline inline-flex items-center gap-0.5">
              Manage Stock <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {(data?.lowStockProducts ?? []).map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2.5 gap-3 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{p.name}</p>
                  <p className="text-slate-500">{p.sku} · {p.category?.name ?? "Uncategorized"}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-bold ${p.stockQty === 0 ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"}`}>
                  {p.stockQty} left
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Orders & Customers */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Orders</h2>
            <Link href="/orders" className="text-xs font-semibold text-brand-600 hover:underline">Manage Orders</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] dark:bg-slate-800/60">
                <tr>
                  <th className="px-4 py-3">Order #</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(data?.recentOrders ?? []).map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-brand-700 dark:text-brand-300">{o.orderNumber}</td>
                    <td className="px-4 py-3">{o.customer.name}</td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(o.createdAt)}</td>
                    <td className="px-4 py-3 font-semibold">{formatCurrency(o.totalAmount)}</td>
                    <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Customers</h2>
            <Link href="/customers" className="text-xs font-semibold text-brand-600 hover:underline">All</Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 px-5">
            {(data?.recentCustomers ?? []).map((c) => (
              <div key={c.id} className="py-3 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{c.name}</p>
                  <p className="text-slate-500 truncate">{c.email}</p>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-semibold text-slate-600 dark:text-slate-300">
                  {c._count.orders} orders
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
