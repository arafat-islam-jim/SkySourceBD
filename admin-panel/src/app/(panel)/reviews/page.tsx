"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Star, Check, EyeOff, Trash2, MessageSquare } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch } from "@/lib/format";

interface ReviewRow {
  id: string;
  rating: number;
  title: string | null;
  comment: string;
  status: string;
  adminReply: string | null;
  product: { name: string; sku: string };
  customer: { name: string };
}

export default function ReviewsPage() {
  const { toast, can } = useAdmin();
  const [status, setStatus] = useState("ALL");
  const [items, setItems] = useState<ReviewRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyTarget, setReplyTarget] = useState<ReviewRow | null>(null);
  const [replyText, setReplyText] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ items: ReviewRow[] }>(`/api/reviews?status=${status}`);
      setItems(res.items);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => { load(); }, [load]);

  const setReviewStatus = async (id: string, next: string) => {
    await apiFetch("/api/reviews", { method: "PATCH", body: JSON.stringify({ id, status: next }) });
    toast(`Review ${next}`);
    load();
  };

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyTarget) return;
    await apiFetch("/api/reviews", { method: "PATCH", body: JSON.stringify({ id: replyTarget.id, adminReply: replyText }) });
    toast("Reply saved");
    setReplyTarget(null);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Review & Rating Management" subtitle="Moderate product reviews, remove spam, and post official replies" />
      <div className="flex gap-2">
        {["ALL", "PENDING", "APPROVED", "HIDDEN"].map((s) => (
          <button key={s} type="button" onClick={() => setStatus(s)} className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${status === s ? "bg-brand-600 text-white" : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>{s}</button>
        ))}
      </div>

      <Card className="divide-y divide-slate-100 dark:divide-slate-800">
        {loading ? <LoadingTable rows={4} cols={4} /> : items.map((r) => (
          <div key={r.id} className="p-5 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />)}
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{r.product.name}</span>
                <span className="text-slate-400">by {r.customer.name}</span>
              </div>
              <StatusBadge status={r.status} />
            </div>
            <p className="font-semibold text-slate-800 dark:text-slate-200">{r.title}</p>
            <p className="text-slate-600 dark:text-slate-400">{r.comment}</p>
            {r.adminReply && (
              <div className="rounded-xl bg-brand-50 dark:bg-brand-900/20 px-3 py-2 text-brand-800 dark:text-brand-300">
                <strong>Admin Reply:</strong> {r.adminReply}
              </div>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              {can("reviews", "write") && (
                <>
                  <button type="button" onClick={() => setReviewStatus(r.id, "APPROVED")} className={btnSecondaryCls}><Check className="h-3.5 w-3.5 text-emerald-600" /> Approve</button>
                  <button type="button" onClick={() => setReviewStatus(r.id, "HIDDEN")} className={btnSecondaryCls}><EyeOff className="h-3.5 w-3.5" /> Hide</button>
                  <button type="button" onClick={() => { setReplyTarget(r); setReplyText(r.adminReply ?? ""); }} className={btnSecondaryCls}><MessageSquare className="h-3.5 w-3.5" /> Reply</button>
                </>
              )}
              {can("reviews", "delete") && (
                <button type="button" onClick={async () => { await apiFetch(`/api/reviews?id=${r.id}`, { method: "DELETE" }); toast("Spam review deleted"); load(); }} className={`${btnSecondaryCls} text-rose-600`}><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              )}
            </div>
          </div>
        ))}
      </Card>

      <Modal open={Boolean(replyTarget)} onClose={() => setReplyTarget(null)} title="Reply to Review" size="sm">
        <form onSubmit={handleReply} className="space-y-3">
          <textarea rows={3} required value={replyText} onChange={(e) => setReplyText(e.target.value)} className={inputCls} placeholder="Write official reply..." />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setReplyTarget(null)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Post Reply</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
