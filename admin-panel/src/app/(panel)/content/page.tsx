"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Save, ImagePlus } from "lucide-react";
import { Card, LoadingTable, Modal, PageHeader, StatusBadge, btnPrimaryCls, btnSecondaryCls, inputCls } from "@/components/ui";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch } from "@/lib/format";

interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  type: string;
  imageUrl: string;
  linkUrl: string | null;
  sortOrder: number;
  status: string;
}

interface ContentBlock {
  id: string;
  key: string;
  title: string;
  body: string;
}

interface ProductFlag {
  id: string;
  name: string;
  sku: string;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isFlashSale: boolean;
}

export default function ContentPage() {
  const { toast, can } = useAdmin();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [highlights, setHighlights] = useState<ProductFlag[]>([]);
  const [loading, setLoading] = useState(true);
  const [bannerModal, setBannerModal] = useState(false);
  const [bForm, setBForm] = useState({ title: "", subtitle: "", type: "HERO", imageUrl: "", linkUrl: "", sortOrder: "1", status: "ACTIVE" });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ banners: Banner[]; blocks: ContentBlock[]; highlights: ProductFlag[] }>("/api/content");
      setBanners(res.banners);
      setBlocks(res.blocks);
      setHighlights(res.highlights);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const saveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch("/api/content", { method: "POST", body: JSON.stringify({ kind: "BANNER", ...bForm, sortOrder: Number(bForm.sortOrder) }) });
    toast("Banner saved");
    setBannerModal(false);
    load();
  };

  const saveBlock = async (block: ContentBlock) => {
    await apiFetch("/api/content", { method: "POST", body: JSON.stringify({ kind: "BLOCK", key: block.key, title: block.title, body: block.body }) });
    toast(`Saved ${block.title}`);
  };

  const toggleFlag = async (productId: string, field: keyof Omit<ProductFlag, "id" | "name" | "sku">, value: boolean) => {
    await apiFetch("/api/content", { method: "POST", body: JSON.stringify({ kind: "PRODUCT_FLAGS", productId, [field]: value }) });
    setHighlights((prev) => prev.map((h) => (h.id === productId ? { ...h, [field]: value } : h)));
    toast("Content flag updated");
  };

  const handleUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await apiFetch<{ url: string }>("/api/upload", { method: "POST", body: fd });
    setBForm((f) => ({ ...f, imageUrl: res.url }));
  };

  if (loading) return <LoadingTable rows={6} cols={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Website Content Management"
        subtitle="Manage banners, hero slider, homepage product flags, About Us, Contact, FAQ, Footer & social links (CMS only)"
        actions={can("content", "write") && (
          <button type="button" onClick={() => { setBForm({ title: "", subtitle: "", type: "HERO", imageUrl: "", linkUrl: "", sortOrder: "1", status: "ACTIVE" }); setBannerModal(true); }} className={btnPrimaryCls}>
            <Plus className="h-4 w-4" /> Add Banner
          </button>
        )}
      />

      {/* Banners */}
      <Card className="p-5 space-y-4">
        <h2 className="text-sm font-bold">Hero Slider &amp; Promotional Banners</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {banners.map((b) => (
            <div key={b.id} className="rounded-xl border border-slate-200 overflow-hidden dark:border-slate-800">
              <div className="h-28 bg-slate-100 dark:bg-slate-950 flex items-center justify-center overflow-hidden">
                <img src={b.imageUrl} alt={b.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold truncate">{b.title}</span>
                  <StatusBadge status={b.status} />
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1">{b.subtitle}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-semibold uppercase text-brand-600">{b.type} · #{b.sortOrder}</span>
                  {can("content", "delete") && (
                    <button type="button" onClick={async () => { await apiFetch(`/api/content?id=${b.id}`, { method: "DELETE" }); toast("Banner deleted"); load(); }} className="text-rose-600 hover:underline inline-flex items-center gap-1"><Trash2 className="h-3.5 w-3.5" /> Remove</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Product Placement Flags */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-bold">Homepage Placement (Featured / Best Sellers / New Arrivals / Flash Sale)</h2>
        </div>
        <div className="overflow-x-auto max-h-80">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 sticky top-0 dark:bg-slate-800">
              <tr><th className="px-4 py-2.5">Product</th><th className="px-4 py-2.5 text-center">Featured</th><th className="px-4 py-2.5 text-center">Best Seller</th><th className="px-4 py-2.5 text-center">New Arrival</th><th className="px-4 py-2.5 text-center">Flash Sale</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {highlights.map((h) => (
                <tr key={h.id}>
                  <td className="px-4 py-2.5 font-medium">{h.name} <span className="text-[10px] font-mono text-slate-400">({h.sku})</span></td>
                  <td className="px-4 py-2.5 text-center"><input type="checkbox" checked={h.isFeatured} onChange={(e) => toggleFlag(h.id, "isFeatured", e.target.checked)} /></td>
                  <td className="px-4 py-2.5 text-center"><input type="checkbox" checked={h.isBestSeller} onChange={(e) => toggleFlag(h.id, "isBestSeller", e.target.checked)} /></td>
                  <td className="px-4 py-2.5 text-center"><input type="checkbox" checked={h.isNewArrival} onChange={(e) => toggleFlag(h.id, "isNewArrival", e.target.checked)} /></td>
                  <td className="px-4 py-2.5 text-center"><input type="checkbox" checked={h.isFlashSale} onChange={(e) => toggleFlag(h.id, "isFlashSale", e.target.checked)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Editable Content Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {blocks.map((block, idx) => (
          <Card key={block.id} className="p-5 space-y-3">
            <h3 className="text-sm font-bold">{block.title}</h3>
            <textarea
              rows={4}
              value={block.body}
              onChange={(e) => setBlocks((prev) => prev.map((b, i) => (i === idx ? { ...b, body: e.target.value } : b)))}
              className={inputCls}
            />
            {can("content", "write") && (
              <div className="flex justify-end">
                <button type="button" onClick={() => saveBlock(blocks[idx])} className={btnPrimaryCls}>
                  <Save className="h-3.5 w-3.5" /> Save Block
                </button>
              </div>
            )}
          </Card>
        ))}
      </div>

      <Modal open={bannerModal} onClose={() => setBannerModal(false)} title="Add Banner" size="md">
        <form onSubmit={saveBanner} className="space-y-3 text-xs">
          <input required placeholder="Banner Title" value={bForm.title} onChange={(e) => setBForm({ ...bForm, title: e.target.value })} className={inputCls} />
          <input placeholder="Subtitle" value={bForm.subtitle} onChange={(e) => setBForm({ ...bForm, subtitle: e.target.value })} className={inputCls} />
          <div className="grid grid-cols-2 gap-3">
            <select value={bForm.type} onChange={(e) => setBForm({ ...bForm, type: e.target.value })} className={inputCls}>
              <option value="HERO">Hero Slider</option>
              <option value="PROMO">Promotional</option>
            </select>
            <input type="number" placeholder="Order" value={bForm.sortOrder} onChange={(e) => setBForm({ ...bForm, sortOrder: e.target.value })} className={inputCls} />
          </div>
          <div className="flex gap-2">
            <input required placeholder="Image URL" value={bForm.imageUrl} onChange={(e) => setBForm({ ...bForm, imageUrl: e.target.value })} className={inputCls} />
            <label className={`${btnSecondaryCls} cursor-pointer shrink-0`}>
              <ImagePlus className="h-4 w-4" /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
            </label>
          </div>
          <input placeholder="Link URL (e.g. /t-shirt)" value={bForm.linkUrl} onChange={(e) => setBForm({ ...bForm, linkUrl: e.target.value })} className={inputCls} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setBannerModal(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" className={btnPrimaryCls}>Save Banner</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
