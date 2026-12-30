"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { Card, EmptyState, LoadingTable, PageHeader, btnSecondaryCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch, formatDateTime } from "@/lib/format";

interface Notif {
  id: string;
  type: string;
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const { toast, refreshNotifications } = useAdmin();
  const [items, setItems] = useState<Notif[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ items: Notif[] }>("/api/notifications");
      setItems(res.items);
      refreshNotifications();
    } finally {
      setLoading(false);
    }
  }, [refreshNotifications]);

  useEffect(() => { load(); }, [load]);

  const markAll = async () => {
    await apiFetch("/api/notifications", { method: "PATCH", body: JSON.stringify({ markAll: true }) });
    toast("All notifications marked as read");
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Notification Center"
        subtitle="New order, customer, low-stock, payment, return, refund, and system alerts"
        actions={
          <button type="button" onClick={markAll} className={btnSecondaryCls}>
            <CheckCheck className="h-4 w-4" /> Mark All Read
          </button>
        }
      />
      <Card className="divide-y divide-slate-100 dark:divide-slate-800">
        {loading ? <LoadingTable rows={5} cols={3} /> : items.length === 0 ? <EmptyState title="No notifications" /> : items.map((n) => (
          <div key={n.id} className={`flex items-start justify-between gap-4 p-4 sm:p-5 text-xs ${!n.isRead ? "bg-brand-50/40 dark:bg-brand-900/15" : ""}`}>
            <div className="flex items-start gap-3">
              <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${!n.isRead ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`}>
                <Bell className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">{n.title}</span>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold">{n.type}</span>
                </div>
                <p className="mt-0.5 text-slate-600 dark:text-slate-400">{n.message}</p>
                <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-400">
                  <span>{formatDateTime(n.createdAt)}</span>
                  {n.link && <Link href={n.link} className="font-semibold text-brand-600 hover:underline">Open Module →</Link>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {!n.isRead && (
                <button type="button" onClick={async () => { await apiFetch("/api/notifications", { method: "PATCH", body: JSON.stringify({ id: n.id, isRead: true }) }); load(); }} className="rounded-lg px-2 py-1 text-[11px] font-semibold text-brand-600 hover:bg-brand-50">Read</button>
              )}
              <button type="button" onClick={async () => { await apiFetch(`/api/notifications?id=${n.id}`, { method: "DELETE" }); load(); }} className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
