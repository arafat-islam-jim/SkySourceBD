"use client";

import React, { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  Search,
  Download,
  Upload,
  Pencil,
  Trash2,
  Eye,
  Star,
  ImagePlus,
  X,
} from "lucide-react";
import {
  Card,
  ConfirmDialog,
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
import { apiFetch, downloadCsv, formatCurrency } from "@/lib/format";

interface ProductItem {
  id: string;
  name: string;
  sku: string;
  description: string | null;
  categoryId: string | null;
  subcategory: string | null;
  brandId: string | null;
  regularPrice: number;
  discountPrice: number | null;
  stockQty: number;
  lowStockLevel: number;
  size: string | null;
  color: string | null;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isFlashSale: boolean;
  status: string;
  category?: { id: string; name: string } | null;
  brand?: { id: string; name: string } | null;
  images: Array<{ id: string; url: string; isPrimary: boolean }>;
  variants: Array<{ sku: string; size?: string | null; color?: string | null; price: number; stockQty: number }>;
}

const EMPTY_FORM = {
  name: "",
  sku: "",
  description: "",
  categoryId: "",
  subcategory: "",
  brandId: "",
  regularPrice: "",
  discountPrice: "",
  stockQty: "0",
  lowStockLevel: "10",
  size: "",
  color: "",
  isFeatured: false,
  isBestSeller: false,
  isNewArrival: false,
  isFlashSale: false,
  status: "ACTIVE",
  images: [] as string[],
  variants: [] as Array<{ sku: string; size: string; color: string; price: string; stockQty: string }>,
};

function ProductsInner() {
  const params = useSearchParams();
  const { toast, can } = useAdmin();

  const [items, setItems] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([]);
  const [brands, setBrands] = useState<Array<{ id: string; name: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(params.get("q") || "");
  const [catFilter, setCatFilter] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [selected, setSelected] = useState<string[]>([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [viewing, setViewing] = useState<ProductItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProductItem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ page: String(page), limit: "10" });
      if (q.trim()) qs.set("q", q.trim());
      if (catFilter) qs.set("categoryId", catFilter);
      if (brandFilter) qs.set("brandId", brandFilter);
      if (statusFilter) qs.set("status", statusFilter);
      const res = await apiFetch<{ items: ProductItem[]; pagination: { page: number; pages: number; total: number } }>(`/api/products?${qs.toString()}`);
      setItems(res.items);
      setPagination(res.pagination);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  }, [page, q, catFilter, brandFilter, statusFilter, toast]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    apiFetch<{ items: Array<{ id: string; name: string }> }>("/api/categories").then((r) => setCategories(r.items)).catch(() => {});
    apiFetch<{ items: Array<{ id: string; name: string }> }>("/api/brands").then((r) => setBrands(r.items)).catch(() => {});
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: ProductItem) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      sku: p.sku,
      description: p.description ?? "",
      categoryId: p.categoryId ?? "",
      subcategory: p.subcategory ?? "",
      brandId: p.brandId ?? "",
      regularPrice: String(p.regularPrice),
      discountPrice: p.discountPrice != null ? String(p.discountPrice) : "",
      stockQty: String(p.stockQty),
      lowStockLevel: String(p.lowStockLevel),
      size: p.size ?? "",
      color: p.color ?? "",
      isFeatured: p.isFeatured,
      isBestSeller: p.isBestSeller,
      isNewArrival: p.isNewArrival,
      isFlashSale: p.isFlashSale,
      status: p.status,
      images: p.images.map((i) => i.url),
      variants: p.variants.map((v) => ({
        sku: v.sku,
        size: v.size ?? "",
        color: v.color ?? "",
        price: String(v.price),
        stockQty: String(v.stockQty),
      })),
    });
    setModalOpen(true);
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await apiFetch<{ url: string }>("/api/upload", { method: "POST", body: fd });
      setForm((f) => ({ ...f, images: [...f.images, res.url] }));
      toast("Image uploaded");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        categoryId: form.categoryId || null,
        brandId: form.brandId || null,
        regularPrice: Number(form.regularPrice),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
        stockQty: Number(form.stockQty),
        lowStockLevel: Number(form.lowStockLevel),
        variants: form.variants
          .filter((v) => v.sku.trim())
          .map((v) => ({
            sku: v.sku.trim(),
            size: v.size || null,
            color: v.color || null,
            price: Number(v.price) || Number(form.regularPrice),
            stockQty: Number(v.stockQty) || 0,
          })),
      };
      if (editingId) {
        await apiFetch(`/api/products/${editingId}`, { method: "PATCH", body: JSON.stringify(payload) });
        toast("Product updated");
      } else {
        await apiFetch("/api/products", { method: "POST", body: JSON.stringify(payload) });
        toast("Product created");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiFetch(`/api/products/${deleteTarget.id}`, { method: "DELETE" });
      toast("Product deleted");
      setDeleteTarget(null);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  };

  const handleBulk = async (bulkAction: string) => {
    if (selected.length === 0) return;
    try {
      await apiFetch("/api/products", { method: "POST", body: JSON.stringify({ bulkAction, ids: selected }) });
      toast(`Bulk action (${bulkAction}) applied to ${selected.length} products`);
      setSelected([]);
      load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Bulk action failed", "error");
    }
  };

  const handleExport = () => {
    downloadCsv(
      "products-export.csv",
      ["SKU", "Name", "Category", "Brand", "Regular Price", "Discount Price", "Stock", "Status"],
      items.map((p) => [p.sku, p.name, p.category?.name ?? "", p.brand?.name ?? "", p.regularPrice, p.discountPrice ?? "", p.stockQty, p.status])
    );
    toast("Exported CSV");
  };

  const handleCsvImport = async (file: File) => {
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter(Boolean).slice(1);
    let created = 0;
    for (const line of lines) {
      const [sku, name, regularPrice, stockQty] = line.split(",").map((s) => s?.trim().replace(/^"|"$/g, ""));
      if (!sku || !name) continue;
      try {
        await apiFetch("/api/products", {
          method: "POST",
          body: JSON.stringify({ sku, name, regularPrice: Number(regularPrice) || 500, stockQty: Number(stockQty) || 0, status: "ACTIVE", images: [] }),
        });
        created++;
      } catch {}
    }
    toast(`Imported ${created} products from CSV`);
    load();
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Product Management"
        subtitle="Add, edit, bulk-manage, and import/export your entire catalog"
        actions={
          <>
            <button type="button" onClick={handleExport} className={btnSecondaryCls}>
              <Download className="h-4 w-4" /> Export CSV
            </button>
            {can("products", "write") && (
              <label className={`${btnSecondaryCls} cursor-pointer`}>
                <Upload className="h-4 w-4" /> Import CSV
                <input type="file" accept=".csv" className="hidden" onChange={(e) => e.target.files?.[0] && handleCsvImport(e.target.files[0])} />
              </label>
            )}
            {can("products", "write") && (
              <button type="button" onClick={openCreate} className={btnPrimaryCls}>
                <Plus className="h-4 w-4" /> Add Product
              </button>
            )}
          </>
        }
      />

      {/* Search & Filters */}
      <Card className="p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-1 flex-wrap gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search name, SKU, or subcategory..."
              className={`${inputCls} pl-9`}
            />
          </div>
          <select value={catFilter} onChange={(e) => { setCatFilter(e.target.value); setPage(1); }} className={`${inputCls} w-auto`}>
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={brandFilter} onChange={(e) => { setBrandFilter(e.target.value); setPage(1); }} className={`${inputCls} w-auto`}>
            <option value="">All Brands</option>
            {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className={`${inputCls} w-auto`}>
            <option value="">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="DRAFT">Draft</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>

        {selected.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-brand-700">{selected.length} selected</span>
            <button type="button" onClick={() => handleBulk("ACTIVE")} className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white">Activate</button>
            <button type="button" onClick={() => handleBulk("ARCHIVED")} className="rounded-lg bg-slate-600 px-2.5 py-1.5 text-[11px] font-semibold text-white">Archive</button>
            {can("products", "delete") && (
              <button type="button" onClick={() => handleBulk("DELETE")} className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-semibold text-white">Delete</button>
            )}
          </div>
        )}
      </Card>

      {/* Data Table */}
      <Card className="overflow-hidden">
        {loading ? (
          <LoadingTable rows={6} cols={7} />
        ) : items.length === 0 ? (
          <EmptyState title="No products found" subtitle="Adjust filters or create your first product." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[10px] uppercase text-slate-500 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-4 py-3 w-8">
                      <input
                        type="checkbox"
                        checked={selected.length === items.length && items.length > 0}
                        onChange={(e) => setSelected(e.target.checked ? items.map((i) => i.id) : [])}
                      />
                    </th>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">SKU</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {items.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selected.includes(p.id)}
                          onChange={(e) => setSelected((prev) => e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id))}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <div className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 bg-white overflow-hidden">
                            {p.images[0]?.url ? (
                              <img src={p.images[0].url} alt={p.name} className="h-full w-full object-contain p-0.5" />
                            ) : (
                              <div className="h-full w-full bg-slate-100" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 dark:text-white truncate flex items-center gap-1">
                              {p.name}
                              {p.isFeatured && <Star className="h-3 w-3 text-amber-500 fill-amber-500 shrink-0" />}
                            </p>
                            <p className="text-[11px] text-slate-500">{p.brand?.name ?? "No brand"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px]">{p.sku}</td>
                      <td className="px-4 py-3">{p.category?.name ?? "—"}</td>
                      <td className="px-4 py-3">
                        <p className="font-bold text-brand-700 dark:text-brand-300">{formatCurrency(p.discountPrice ?? p.regularPrice)}</p>
                        {p.discountPrice != null && <p className="text-[10px] text-slate-400 line-through">{formatCurrency(p.regularPrice)}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`font-bold ${p.stockQty === 0 ? "text-rose-600" : p.stockQty <= p.lowStockLevel ? "text-amber-600" : "text-slate-800 dark:text-slate-200"}`}>
                          {p.stockQty}
                        </span>
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button type="button" onClick={() => setViewing(p)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" title="View"><Eye className="h-4 w-4" /></button>
                          {can("products", "write") && (
                            <button type="button" onClick={() => openEdit(p)} className="rounded-lg p-1.5 text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/30" title="Edit"><Pencil className="h-4 w-4" /></button>
                          )}
                          {can("products", "delete") && (
                            <button type="button" onClick={() => setDeleteTarget(p)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40" title="Delete"><Trash2 className="h-4 w-4" /></button>
                          )}
                        </div>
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

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Edit Product" : "Add New Product"} size="xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold">Product Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">SKU *</label>
              <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className={inputCls} placeholder="e.g. BAG-1099" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Category</label>
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className={inputCls}>
                <option value="">Select Category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Subcategory</label>
              <input value={form.subcategory} onChange={(e) => setForm({ ...form, subcategory: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Brand</label>
              <select value={form.brandId} onChange={(e) => setForm({ ...form, brandId: e.target.value })} className={inputCls}>
                <option value="">Select Brand</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
                <option value="ACTIVE">Active</option>
                <option value="DRAFT">Draft</option>
                <option value="OUT_OF_STOCK">Out of Stock</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Regular Price (৳) *</label>
              <input required type="number" step="0.01" value={form.regularPrice} onChange={(e) => setForm({ ...form, regularPrice: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Discount Price (৳)</label>
              <input type="number" step="0.01" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Stock Quantity *</label>
              <input required type="number" min="0" value={form.stockQty} onChange={(e) => setForm({ ...form, stockQty: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Size / Color</label>
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Size" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} className={inputCls} />
                <input placeholder="Color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className={inputCls} />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputCls} />
          </div>

          {/* Multi-image uploader */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold">Product Images</label>
            <div className="flex flex-wrap gap-2">
              {form.images.map((url, idx) => (
                <div key={idx} className="relative h-16 w-16 rounded-xl border border-slate-200 overflow-hidden bg-white">
                  <img src={url} alt="" className="h-full w-full object-contain p-1" />
                  <button type="button" onClick={() => setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== idx) }))} className="absolute right-0.5 top-0.5 rounded-full bg-rose-600 p-0.5 text-white">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <label className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-brand-500 hover:text-brand-600">
                <ImagePlus className="h-5 w-5" />
                <span className="text-[9px]">{uploading ? "..." : "Upload"}</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
              </label>
            </div>
            <div className="flex gap-2">
              <input placeholder="Or paste image URL..." value={newImageUrl} onChange={(e) => setNewImageUrl(e.target.value)} className={inputCls} />
              <button
                type="button"
                onClick={() => {
                  if (!newImageUrl.trim()) return;
                  setForm((f) => ({ ...f, images: [...f.images, newImageUrl.trim()] }));
                  setNewImageUrl("");
                }}
                className={btnSecondaryCls}
              >
                Add URL
              </button>
            </div>
          </div>

          {/* Product Variants Builder */}
          <div className="space-y-2 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold">Product Variants (Optional)</label>
              <button
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    variants: [
                      ...f.variants,
                      {
                        sku: `${f.sku || "SKU"}-V${f.variants.length + 1}`,
                        size: "",
                        color: "",
                        price: f.discountPrice || f.regularPrice || "0",
                        stockQty: "10",
                      },
                    ],
                  }))
                }
                className="text-[11px] font-semibold text-brand-600 hover:underline"
              >
                + Add Variant
              </button>
            </div>
            {form.variants.map((v, idx) => (
              <div key={idx} className="grid grid-cols-2 sm:grid-cols-6 gap-2 items-center">
                <input placeholder="SKU" value={v.sku} onChange={(e) => setForm((f) => ({ ...f, variants: f.variants.map((x, i) => i === idx ? { ...x, sku: e.target.value } : x) }))} className={inputCls} />
                <input placeholder="Size" value={v.size} onChange={(e) => setForm((f) => ({ ...f, variants: f.variants.map((x, i) => i === idx ? { ...x, size: e.target.value } : x) }))} className={inputCls} />
                <input placeholder="Color" value={v.color} onChange={(e) => setForm((f) => ({ ...f, variants: f.variants.map((x, i) => i === idx ? { ...x, color: e.target.value } : x) }))} className={inputCls} />
                <input type="number" placeholder="Price" value={v.price} onChange={(e) => setForm((f) => ({ ...f, variants: f.variants.map((x, i) => i === idx ? { ...x, price: e.target.value } : x) }))} className={inputCls} />
                <input type="number" placeholder="Stock" value={v.stockQty} onChange={(e) => setForm((f) => ({ ...f, variants: f.variants.map((x, i) => i === idx ? { ...x, stockQty: e.target.value } : x) }))} className={inputCls} />
                <button type="button" onClick={() => setForm((f) => ({ ...f, variants: f.variants.filter((_, i) => i !== idx) }))} className="text-xs font-semibold text-rose-600 hover:underline">Remove</button>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold">
            <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured Product</label>
            <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.isBestSeller} onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })} /> Best Seller</label>
            <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.isNewArrival} onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })} /> New Arrival</label>
            <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.isFlashSale} onChange={(e) => setForm({ ...form, isFlashSale: e.target.checked })} /> Flash Sale</label>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button type="button" onClick={() => setModalOpen(false)} className={btnSecondaryCls}>Cancel</button>
            <button type="submit" disabled={saving} className={btnPrimaryCls}>{saving ? "Saving..." : editingId ? "Update Product" : "Create Product"}</button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      <Modal open={Boolean(viewing)} onClose={() => setViewing(null)} title={viewing?.name ?? "Product Details"} size="md">
        {viewing && (
          <div className="space-y-4 text-xs">
            {viewing.images[0]?.url && (
              <div className="h-48 rounded-xl border border-slate-200 bg-white flex items-center justify-center p-4">
                <img src={viewing.images[0].url} alt={viewing.name} className="max-h-full object-contain" />
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-slate-400 block">SKU</span><span className="font-mono font-semibold">{viewing.sku}</span></div>
              <div><span className="text-slate-400 block">Category</span><span className="font-semibold">{viewing.category?.name ?? "—"}</span></div>
              <div><span className="text-slate-400 block">Price</span><span className="font-bold text-brand-700">{formatCurrency(viewing.discountPrice ?? viewing.regularPrice)}</span></div>
              <div><span className="text-slate-400 block">Stock</span><span className="font-bold">{viewing.stockQty} units</span></div>
              <div><span className="text-slate-400 block">Size / Color</span><span>{viewing.size || "—"} / {viewing.color || "—"}</span></div>
              <div><span className="text-slate-400 block">Status</span><StatusBadge status={viewing.status} /></div>
            </div>
            {viewing.description && <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{viewing.description}</p>}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Product?"
        description={`Are you sure you want to permanently remove "${deleteTarget?.name}" (${deleteTarget?.sku})?`}
        confirmLabel="Delete Product"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<LoadingTable rows={6} cols={6} />}>
      <ProductsInner />
    </Suspense>
  );
}
