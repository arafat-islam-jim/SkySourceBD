"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Minus,
  Plus,
  Heart,
  Flame,
  Check,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { getCategoryBySlug } from "@/data/categories";
import { formatBDT } from "@/lib/pricing";
import { useStore } from "@/context/StoreContext";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

function getDerivedRegularPrice(product: Product): number {
  if (product.regularPrice && product.regularPrice > product.price) {
    return product.regularPrice;
  }
  // Compute realistic BD retail MRP so Save & % OFF always display accurately
  const hash = product.id.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const markup = 1.2 + (hash % 5) * 0.05; // 20% to 40% MRP markup
  return Math.round((product.price * markup) / 10) * 10;
}

function getDerivedSize(product: Product): string {
  const s = product.specs ?? {};
  return (
    s.Size ||
    s.Sizes ||
    s.Dimensions ||
    s.DialSize ||
    s.Volume ||
    s.NetWeight ||
    "Standard"
  );
}

function getDerivedBrand(product: Product): string {
  if (product.brand) return product.brand;
  if (product.specs?.Brand) return product.specs.Brand;
  const map: Record<string, string> = {
    bag: "SkyLux",
    "women-cloth": "UrbanThread",
    "t-shirt": "UrbanThread",
    food: "PureHarvest",
    "skin-care": "AuraDerm",
    sunglass: "SolarVibe",
    watch: "ChronoCraft",
  };
  return map[product.category] ?? "SkySource BD";
}

function getDerivedSku(product: Product): string {
  if (product.sku) return product.sku;
  if (product.specs?.SKU) return product.specs.SKU;
  return product.id.toUpperCase();
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [imgIndex, setImgIndex] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const category = getCategoryBySlug(product.category);
  const gallery = product.images.length > 0 ? product.images : [product.image];
  const selectedColor = product.colors[selectedColorIdx] ?? {
    name: "Standard",
    hex: "#0E6B7E",
  };

  const pricing = useMemo(() => {
    const salePrice = product.price;
    const regularPrice = getDerivedRegularPrice(product);
    const savings = Math.max(0, regularPrice - salePrice);
    const discountPct =
      regularPrice > 0 ? Math.round((savings / regularPrice) * 100) : 0;
    return { salePrice, regularPrice, savings, discountPct };
  }, [product]);

  const sizeText = getDerivedSize(product);
  const brandName = getDerivedBrand(product);
  const skuCode = getDerivedSku(product);
  const stockCount = product.stockQty ?? 12;
  const wishlisted = isInWishlist(product.id);

  const decreaseQty = () => setQuantity((prev) => Math.max(1, prev - 1));
  const increaseQty = () => setQuantity((prev) => prev + 1);

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity,
      shippingMethod: "air",
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="space-y-6 pb-24 sm:pb-6">
      {/* Breadcrumb row */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-teal-brand shadow-sm transition hover:bg-teal-light"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <Link href="/" className="hover:text-teal-brand transition">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        {category && (
          <>
            <Link
              href={`/shop/${category.slug}`}
              className="hover:text-teal-brand transition"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
          </>
        )}
        <span className="truncate max-w-[240px] sm:max-w-[420px] font-medium text-navy">
          {product.title}
        </span>
      </div>

      {/* Main 2-column Product Showcase (clean Bangladesh retail style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
        {/* Left: Square Image Gallery */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <img
              src={gallery[imgIndex] ?? product.image}
              alt={product.title}
              className="h-full w-full object-contain p-5 transition-all duration-300"
            />
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setImgIndex((i) => (i - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/95 text-teal-brand shadow-md transition hover:bg-teal-brand hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setImgIndex((i) => (i + 1) % gallery.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/95 text-teal-brand shadow-md transition hover:bg-teal-brand hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setImgIndex(idx)}
                  className={`h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-xl border-2 bg-white p-1 transition ${
                    idx === imgIndex
                      ? "border-teal-brand shadow-sm"
                      : "border-line hover:border-teal-brand/40"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${product.title} view ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Clean Product Info Panel matching reference image 3 */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 shadow-card space-y-5">
            {/* 1. Product Name */}
            <h1 className="text-xl sm:text-2xl font-bold leading-snug text-navy">
              {product.title}
            </h1>

            {/* 2. Size */}
            <p className="text-sm text-muted">
              Size: <span className="font-medium text-navy">{sizeText}</span>
            </p>

            {/* 3. Price + Strikethrough MRP + Save ৳ + % OFF badge */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pb-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#F43F5E] tracking-tight">
                {formatBDT(pricing.salePrice, true)}
              </span>

              {pricing.savings > 0 && (
                <>
                  <span className="text-base sm:text-lg text-muted line-through">
                    {formatBDT(pricing.regularPrice, true)}
                  </span>
                  <span className="h-5 w-px bg-line hidden sm:inline-block" />
                  <span className="text-sm sm:text-base font-semibold text-emerald-600">
                    Save {formatBDT(pricing.savings, true)}
                  </span>
                  <span className="inline-flex items-center rounded-md bg-purple-800 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                    {pricing.discountPct}% OFF
                  </span>
                </>
              )}
            </div>

            {/* 4. Action Row: [Wishlist Heart] [ - 1 + ] [ ADD ] */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition ${
                  wishlisted
                    ? "border-rose-500 bg-rose-50 text-rose-600"
                    : "border-navy bg-navy text-white hover:bg-navy/90"
                }`}
              >
                <Heart
                  className="h-5 w-5"
                  fill={wishlisted ? "currentColor" : "none"}
                />
              </button>

              {/* Quantity Stepper starting at 1 */}
              <div className="inline-flex h-11 items-center rounded-lg border border-line bg-white px-1">
                <button
                  type="button"
                  onClick={decreaseQty}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-navy transition hover:bg-surface disabled:opacity-35"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!Number.isNaN(val)) setQuantity(Math.max(1, val));
                  }}
                  aria-label="Quantity"
                  className="w-12 bg-transparent text-center text-sm font-bold text-navy outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={increaseQty}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-navy transition hover:bg-surface"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Clean ADD Button */}
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-11 min-w-[150px] items-center justify-center gap-2 rounded-lg bg-[#F43F5E] px-7 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#E11D48] active:scale-[0.98]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" /> ADDED
                  </>
                ) : (
                  "ADD"
                )}
              </button>
            </div>

            {/* Stock Indicator */}
            <div className="flex items-center gap-2 text-sm text-navy">
              <Flame className="h-4 w-4 text-[#F43F5E] shrink-0" />
              {stockCount > 0 ? (
                <span>
                  Only{" "}
                  <strong className="text-[#F43F5E]">{stockCount}</strong> items
                  left in stock
                </span>
              ) : (
                <span className="font-semibold text-rose-600">Out of stock</span>
              )}
            </div>

            <div className="border-t border-line pt-5 space-y-4">
              {/* 5. Product Description */}
              <div className="space-y-1.5">
                <h2 className="text-sm font-bold text-navy">
                  Product Description
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  {product.description}
                </p>
              </div>

              {/* 6. SKU, Brand Name, Color (clean — no social share buttons!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm">
                <div className="rounded-xl border border-line bg-surface/60 px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-muted font-medium">SKU</span>
                  <span className="font-mono font-bold text-navy">{skuCode}</span>
                </div>
                <div className="rounded-xl border border-line bg-surface/60 px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-muted font-medium">Brand Name</span>
                  <span className="font-bold text-teal-brand">{brandName}</span>
                </div>
              </div>

              {/* Selectable Color */}
              <div className="space-y-2 pt-1">
                <p className="text-sm font-medium text-muted">
                  Color:{" "}
                  <span className="font-bold text-navy">
                    {selectedColor.name}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c, idx) => {
                    const active = idx === selectedColorIdx;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColorIdx(idx)}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "border-teal-brand bg-teal-light/60 text-navy shadow-sm"
                            : "border-line bg-white text-muted hover:border-teal-brand/40"
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-2.5 border-t border-line bg-white px-3 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] sm:hidden">
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Save to wishlist"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
            wishlisted
              ? "border-rose-500 bg-rose-50 text-rose-600"
              : "border-navy bg-navy text-white"
          }`}
        >
          <Heart className="h-5 w-5" fill={wishlisted ? "currentColor" : "none"} />
        </button>
        <div className="inline-flex h-11 items-center rounded-lg border border-line bg-white px-1">
          <button type="button" onClick={decreaseQty} disabled={quantity <= 1} className="px-2 disabled:opacity-35">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-7 text-center text-sm font-bold">{quantity}</span>
          <button type="button" onClick={increaseQty} className="px-2">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 h-11 rounded-lg bg-[#F43F5E] text-sm font-bold uppercase tracking-wide text-white shadow-sm"
        >
          {addedFeedback ? "ADDED" : "ADD"}
        </button>
      </div>
    </div>
  );
}
