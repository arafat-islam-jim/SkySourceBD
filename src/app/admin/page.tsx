"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Image as ImageIcon,
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  RotateCcw,
  ExternalLink,
  Search,
  Lock,
  Mail,
  X,
} from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/pricing";
import type { CategorySlug, Product } from "@/lib/types";

type AdminTab = "dashboard" | "products" | "categories" | "orders" | "banners";

const AUTH_KEY = "skysource_pages_admin_auth";

export default function StaticAdminPanelPage() {
  const {
    products,
    categories,
    banners,
    isLiveSynced,
    saveLocalProducts,
    saveLocalCategories,
    saveLocalBanners,
    resetLocalCatalog,
  } = useCatalog();
  const { orders, showToast } = useStore();

  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("admin@skysourcebd.com");
  const [password, setPassword] = useState("Admin@12345");
  const [loginErr, setLoginErr] = useState("");
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [search, setSearch] = useState("");

  // Product editor modal
  const [productModal, setProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [pForm, setPForm] = useState({
    title: "",
    category: "watch",
    price: "",
    moq: "2",
    weightKg: "0.5",
    image: "",
    description: "",
  });

  // Category editor
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  // Banner editor
  const [bTitle, setBTitle] = useState("");
  const [bSubtitle, setBSubtitle] = useState("");
  const [bImage, setBImage] = useState("");

  // Local order status overrides
  const [orderStatuses, setOrderStatuses] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_KEY) === "1") setAuthed(true);
    } catch {}
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === "admin@skysourcebd.com" &&
      password === "Admin@12345"
    ) {
      setAuthed(true);
      setLoginErr("");
      try {
        sessionStorage.setItem(AUTH_KEY, "1");
      } catch {}
      showToast("Signed in to SkySource Admin");
    } else {
      setLoginErr("Invalid email or password. Use admin@skysourcebd.com / Admin@12345");
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch {}
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
    );
  }, [products, search]);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.grandTotal, 0),
    [orders]
  );

  const openAddProduct = () => {
    setEditProduct(null);
    setPForm({
      title: "",
      category: categories[0]?.slug || "watch",
      price: "",
      moq: "2",
      weightKg: "0.5",
      image: "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp",
      description: "",
    });
    setProductModal(true);
  };

  const openEditProduct = (p: Product) => {
    setEditProduct(p);
    setPForm({
      title: p.title,
      category: p.category,
      price: String(p.price),
      moq: String(p.moq),
      weightKg: String(p.weightKg),
      image: p.image,
      description: p.description,
    });
    setProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(pForm.price) || 0;
    const moqNum = Math.max(1, Number(pForm.moq) || 1);
    const weightNum = Math.max(0.05, Number(pForm.weightKg) || 0.5);
    const imgUrl = pForm.image.trim() || "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp";

    if (editProduct) {
      const next = products.map((p) =>
        p.id === editProduct.id
          ? {
              ...p,
              title: pForm.title.trim(),
              category: pForm.category as CategorySlug,
              price: priceNum,
              moq: moqNum,
              weightKg: weightNum,
              image: imgUrl,
              images: [imgUrl],
              description: pForm.description.trim() || p.description,
            }
          : p
      );
      saveLocalProducts(next);
      showToast("Product updated! Live on storefront.");
    } else {
      const newProd: Product = {
        id: `adm-${Date.now().toString(36)}`,
        slug: pForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: pForm.title.trim(),
        category: pForm.category as CategorySlug,
        price: priceNum,
        moq: moqNum,
        weightKg: weightNum,
        image: imgUrl,
        images: [imgUrl],
        colors: [{ name: "Standard", hex: "#0E6B7E" }],
        description: pForm.description.trim() || "Added from SkySource Admin Panel.",
        specs: { MOQ: String(moqNum), Weight: `${weightNum} KG` },
        supplierOrigin: "Guangzhou, China",
        keywords: [pForm.title.toLowerCase(), pForm.category],
      };
      saveLocalProducts([newProd, ...products]);
      showToast("Product added! Live on storefront.");
    }
    setProductModal(false);
  };

  const handleDeleteProduct = (id: string) => {
    saveLocalProducts(products.filter((p) => p.id !== id));
    showToast("Product deleted");
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const name = catName.trim();
    if (!name) return;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") as CategorySlug;
    if (categories.some((c) => c.slug === slug)) {
      showToast("Category already exists", "warning");
      return;
    }
    saveLocalCategories([
      ...categories,
      {
        slug,
        name,
        description: catDesc.trim() || `Wholesale ${name} collection.`,
      },
    ]);
    setCatName("");
    setCatDesc("");
    showToast(`Added category "${name}"`);
  };

  const handleAddBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle.trim()) return;
    saveLocalBanners([
      {
        id: `ban-${Date.now().toString(36)}`,
        eyebrow: "Admin Featured",
        title: bTitle.trim(),
        subtitle: bSubtitle.trim() || "Direct China wholesale sourcing.",
        ctaLabel: "Shop Now",
        ctaHref: "/",
        image: bImage.trim() || banners[0]?.image || "",
        bgClass: "from-[#0A4F5E] via-[#0E6B7E] to-[#117D92]",
        theme: "dark",
      },
      ...banners,
    ]);
    setBTitle("");
    setBSubtitle("");
    setBImage("");
    showToast("Banner added");
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-[#0b3b47] to-slate-950 p-4">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-7 sm:p-9 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E6B7E] text-white shadow-lg">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              SkySource Admin
            </h1>
            <p className="text-xs text-slate-500">
              Manage Products, Categories, Orders &amp; Banners
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#0E6B7E] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#0E6B7E] focus:bg-white"
                />
              </div>
            </div>

            {loginErr && (
              <p className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700 font-medium">
                {loginErr}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0E6B7E] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0B5666]"
            >
              Sign In to Admin Panel
            </button>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] text-slate-600 space-y-1">
            <p className="font-semibold text-slate-800">Default Admin Login</p>
            <p>Email: <code className="text-[#0E6B7E] font-semibold">admin@skysourcebd.com</code></p>
            <p>Password: <code className="text-[#0E6B7E] font-semibold">Admin@12345</code></p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="lg:w-60 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E6B7E] text-white font-extrabold text-sm">
              SS
            </div>
            <div>
              <p className="text-sm font-bold leading-none">SkySource</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                Admin Suite
              </p>
            </div>
          </div>
        </div>

        <nav className="flex lg:flex-col gap-1 p-3 overflow-x-auto">
          {[
            { id: "dashboard" as AdminTab, label: "Dashboard", icon: LayoutDashboard },
            { id: "products" as AdminTab, label: "Products", icon: Package },
            { id: "categories" as AdminTab, label: "Categories", icon: FolderTree },
            { id: "orders" as AdminTab, label: "Orders", icon: ShoppingCart },
            { id: "banners" as AdminTab, label: "Banners", icon: ImageIcon },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? "bg-[#0E6B7E] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block mt-auto p-3 border-t border-slate-200 space-y-2">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Storefront
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-rose-50 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-100"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        {/* Top bar info */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold capitalize">{tab}</h1>
            <p className="text-xs text-slate-500">
              {isLiveSynced
                ? "Connected to local Prisma SQLite backend (localhost:3001)."
                : "GitHub Pages Live Mode — changes save instantly in browser & reflect on the storefront."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="lg:hidden inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Store
            </Link>
            <button
              type="button"
              onClick={() => {
                resetLocalCatalog();
                showToast("Catalog reset to defaults", "info");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
            </button>
          </div>
        </div>

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", value: formatBDT(totalRevenue), color: "text-[#0E6B7E]" },
                { label: "Total Orders", value: orders.length, color: "text-[#F58220]" },
                { label: "Total Products", value: products.length, color: "text-emerald-600" },
                { label: "Categories", value: categories.length, color: "text-indigo-600" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                  <p className={`mt-2 text-2xl font-extrabold ${stat.color}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <h2 className="text-sm font-bold">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px]">
                    <tr>
                      <th className="px-3 py-2.5">Order ID</th>
                      <th className="px-3 py-2.5">Customer</th>
                      <th className="px-3 py-2.5">Total</th>
                      <th className="px-3 py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="px-3 py-2.5 font-bold text-[#0E6B7E]">{o.id}</td>
                        <td className="px-3 py-2.5">{o.customer.name}</td>
                        <td className="px-3 py-2.5 font-semibold">{formatBDT(o.grandTotal)}</td>
                        <td className="px-3 py-2.5">
                          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-semibold text-[#0E6B7E]">
                            {orderStatuses[o.id] ?? o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === "products" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-[#0E6B7E]"
                />
              </div>
              <button
                type="button"
                onClick={openAddProduct}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E6B7E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5666]"
              >
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3">MOQ</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3 min-w-[220px]">
                            <img
                              src={p.image}
                              alt={p.title}
                              className="h-10 w-10 rounded-lg border border-slate-200 bg-white object-contain p-0.5 shrink-0"
                            />
                            <span className="font-semibold line-clamp-1">{p.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 capitalize">{p.category}</td>
                        <td className="px-4 py-3 font-bold text-[#0E6B7E]">
                          {formatBDT(p.price)}
                        </td>
                        <td className="px-4 py-3">{p.moq}</td>
                        <td className="px-4 py-3 text-right space-x-1 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditProduct(p)}
                            className="rounded-lg p-1.5 text-[#0E6B7E] hover:bg-teal-50"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p.id)}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {tab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <form
              onSubmit={handleAddCategory}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3 h-fit"
            >
              <h2 className="text-sm font-bold">Add New Category</h2>
              <input
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Category name (e.g. Shoes)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0E6B7E]"
              />
              <textarea
                rows={3}
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Short description..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0E6B7E]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0E6B7E] py-2.5 text-xs font-semibold text-white hover:bg-[#0B5666]"
              >
                Add Category
              </button>
            </form>

            <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div className="divide-y divide-slate-100">
                {categories.map((c) => (
                  <div key={c.slug} className="flex items-center justify-between px-5 py-3.5 text-xs gap-3">
                    <div>
                      <p className="font-bold text-slate-900">{c.name}</p>
                      <p className="text-slate-500 line-clamp-1">{c.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        saveLocalCategories(categories.filter((x) => x.slug !== c.slug));
                        showToast("Category removed");
                      }}
                      className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === "orders" && (
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Order ID</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-bold text-[#0E6B7E]">{o.id}</td>
                      <td className="px-4 py-3">
                        <p className="font-semibold">{o.customer.name}</p>
                        <p className="text-slate-500">{o.customer.phone}</p>
                      </td>
                      <td className="px-4 py-3">{o.paymentMethod}</td>
                      <td className="px-4 py-3 font-bold text-[#F58220]">
                        {formatBDT(o.grandTotal)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={orderStatuses[o.id] ?? o.status}
                          onChange={(e) => {
                            setOrderStatuses((prev) => ({
                              ...prev,
                              [o.id]: e.target.value,
                            }));
                            showToast(`Updated ${o.id} status`);
                          }}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-[#0E6B7E]"
                        >
                          <option>Confirmed</option>
                          <option>Sourcing in China</option>
                          <option>In Transit</option>
                          <option>Ready for Delivery</option>
                          <option>Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BANNERS */}
        {tab === "banners" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <form
              onSubmit={handleAddBanner}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3 h-fit"
            >
              <h2 className="text-sm font-bold">Add Hero Banner</h2>
              <input
                required
                value={bTitle}
                onChange={(e) => setBTitle(e.target.value)}
                placeholder="Banner headline"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0E6B7E]"
              />
              <input
                value={bSubtitle}
                onChange={(e) => setBSubtitle(e.target.value)}
                placeholder="Subtitle"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0E6B7E]"
              />
              <input
                value={bImage}
                onChange={(e) => setBImage(e.target.value)}
                placeholder="Image URL (optional)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0E6B7E]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0E6B7E] py-2.5 text-xs font-semibold text-white hover:bg-[#0B5666]"
              >
                Add Banner
              </button>
            </form>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {banners.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  <img
                    src={b.image}
                    alt={b.title}
                    className="h-28 w-full object-cover"
                  />
                  <div className="p-3.5 flex items-start justify-between gap-2 text-xs">
                    <div>
                      <p className="font-bold">{b.title}</p>
                      <p className="text-slate-500 line-clamp-1">{b.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        saveLocalBanners(banners.filter((x) => x.id !== b.id));
                        showToast("Banner removed");
                      }}
                      className="rounded-lg p-1 text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Product Modal */}
      {productModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setProductModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-bold">
                {editProduct ? "Edit Product" : "Add Product"}
              </h2>
              <button
                type="button"
                onClick={() => setProductModal(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <input
                required
                placeholder="Product Title"
                value={pForm.title}
                onChange={(e) => setPForm({ ...pForm, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={pForm.category}
                  onChange={(e) => setPForm({ ...pForm, category: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder="Price (৳)"
                  value={pForm.price}
                  onChange={(e) => setPForm({ ...pForm, price: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
                />
                <input
                  type="number"
                  min="1"
                  placeholder="MOQ"
                  value={pForm.moq}
                  onChange={(e) => setPForm({ ...pForm, moq: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
                />
                <input
                  type="number"
                  step="0.05"
                  placeholder="Weight (KG)"
                  value={pForm.weightKg}
                  onChange={(e) => setPForm({ ...pForm, weightKg: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
                />
              </div>
              <input
                placeholder="Image URL"
                value={pForm.image}
                onChange={(e) => setPForm({ ...pForm, image: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={pForm.description}
                onChange={(e) => setPForm({ ...pForm, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0E6B7E]"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setProductModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0E6B7E] px-5 py-2 font-semibold text-white hover:bg-[#0B5666]"
                >
                  {editProduct ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
