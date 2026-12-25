"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter, notFound } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Minus,
  Plus,
  Plane,
  Ship,
  ShoppingCart,
  Zap,
  Heart,
  Sparkles,
  MapPin,
  Package,
  ShieldCheck,
} from "lucide-react";
import { getProductById, getSuggestedProducts } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { calculateItemPricing, formatBDT } from "@/lib/pricing";
import { BRAND } from "@/lib/brand";
import type { ShippingMethod } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { ProductCarousel } from "@/components/ProductCarousel";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = getProductById(params.id);

  const [imgIndex, setImgIndex] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState<number>(product?.moq ?? 1);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("air");

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const gallery = product.images.length > 0 ? product.images : [product.image];
  const selectedColor = product.colors[selectedColorIdx] ?? {
    name: "Default",
    hex: "#0E6B7E",
  };

  const pricing = useMemo(
    () =>
      calculateItemPricing(
        product.price,
        product.weightKg,
        quantity,
        shippingMethod
      ),
    [product.price, product.weightKg, quantity, shippingMethod]
  );

  const related = useMemo(
    () => getSuggestedProducts(product.id, product.category, 8),
    [product.id, product.category]
  );

  const wishlisted = isInWishlist(product.id);
  const hasDecimals = product.price % 1 !== 0;

  const decreaseQty = () => {
    setQuantity((prev) => Math.max(product.moq, prev - 1));
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity,
      shippingMethod,
    });
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity,
      shippingMethod,
      silent: true,
    });
    router.push("/checkout");
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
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

      {/* Main 2-column Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
        {/* Left: Large Square Image Card + Carousel + Thumbnails */}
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

          {/* Thumbnail row */}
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
        </div>

        {/* Right: Info Panel */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-5">
            {/* Supplier Title + Wishlist button */}
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-lg sm:text-xl md:text-[22px] font-bold leading-snug text-navy">
                {product.title}
              </h1>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                  wishlisted
                    ? "border-orange-brand/30 bg-orange-light text-orange-brand"
                    : "border-line bg-surface text-muted hover:text-teal-brand hover:border-teal-brand/40"
                }`}
              >
                <Heart
                  className="h-5 w-5"
                  fill={wishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>

            {/* Price + MOQ + Weight */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-4">
              <span className="text-2xl sm:text-3xl font-extrabold text-teal-brand tracking-tight">
                {formatBDT(product.price, hasDecimals)}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-orange-light px-3.5 py-1 text-xs font-bold text-orange-brand">
                  MOQ : {product.moq}
                </span>
                <span className="rounded-full bg-orange-light px-3.5 py-1 text-xs font-bold text-orange-brand">
                  Weight : {product.weightKg} KG
                </span>
              </div>
            </div>

            {/* Origin info chip */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal-brand" />
                Origin: <strong className="text-navy">{product.supplierOrigin}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5 text-teal-brand" />
                Total Weight:{" "}
                <strong className="text-navy">{pricing.totalWeight} KG</strong>
              </span>
            </div>

            {/* Color Selector with thumbnail swatches */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Color :{" "}
                <span className="text-navy normal-case font-semibold">
                  {selectedColor.name}
                </span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c, idx) => {
                  const active = idx === selectedColorIdx;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`group flex items-center gap-2 rounded-xl border-2 p-1.5 pr-3 transition ${
                        active
                          ? "border-teal-brand bg-teal-light/50 shadow-sm"
                          : "border-line bg-white hover:border-teal-brand/40"
                      }`}
                    >
                      <span
                        className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-black/10"
                        style={{ backgroundColor: c.hex }}
                      >
                        <img
                          src={product.image}
                          alt={c.name}
                          className="h-full w-full object-contain opacity-30 mix-blend-luminosity"
                        />
                      </span>
                      <span className="text-xs font-medium text-navy">
                        {c.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity pill stepper + Shipping Method */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Quantity (Min {product.moq})
                </p>
                <div className="inline-flex items-center rounded-full border border-line bg-surface p-1">
                  <button
                    type="button"
                    onClick={decreaseQty}
                    disabled={quantity <= product.moq}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-teal-brand hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-teal-brand"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={product.moq}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!Number.isNaN(val)) {
                        setQuantity(Math.max(product.moq, val));
                      }
                    }}
                    aria-label="Order quantity"
                    className="w-16 bg-transparent text-center text-sm font-bold text-navy outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={increaseQty}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-teal-brand hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Shipping Method selector */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Shipping Method
                </p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("air")}
                    className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full border-2 py-2.5 px-3 text-xs font-semibold transition ${
                      shippingMethod === "air"
                        ? "border-teal-brand bg-teal-brand text-white shadow-sm"
                        : "border-line bg-white text-navy hover:border-teal-brand/50"
                    }`}
                  >
                    <Plane className="h-4 w-4" />
                    By Air
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingMethod("sea")}
                    className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full border-2 py-2.5 px-3 text-xs font-semibold transition ${
                      shippingMethod === "sea"
                        ? "border-teal-brand bg-teal-brand text-white shadow-sm"
                        : "border-line bg-white text-navy hover:border-teal-brand/50"
                    }`}
                  >
                    <Ship className="h-4 w-4" />
                    By Sea
                  </button>
                </div>
                <p className="text-[11px] text-muted">
                  {shippingMethod === "air"
                    ? `৳ ${BRAND.shipping.airRatePerKg}/KG · ${BRAND.shipping.airEta}`
                    : `৳ ${BRAND.shipping.seaRatePerKg}/KG · ${BRAND.shipping.seaEta}`}
                </p>
              </div>
            </div>

            {/* Live Price Breakdown Box */}
            <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-muted">
                <span>
                  Product Price ({quantity} × {formatBDT(product.price, hasDecimals)})
                </span>
                <span className="font-semibold text-navy">
                  {formatBDT(pricing.productPrice, hasDecimals)}
                </span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>
                  Shipping Charge ({pricing.totalWeight} KG × ৳{" "}
                  {pricing.ratePerKg}/KG)
                </span>
                <span className="font-semibold text-navy">
                  {formatBDT(pricing.shippingCharge)}
                </span>
              </div>
              <div className="my-2 border-t border-line" />
              <div className="flex items-center justify-between text-base font-bold">
                <span className="text-navy">Total Price</span>
                <span className="text-orange-brand text-lg">
                  {formatBDT(pricing.totalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-orange-light px-3.5 py-2.5 text-sm font-bold text-orange-brand">
                <span>Advance Payment ({BRAND.advancePaymentPercent}%)</span>
                <span>{formatBDT(pricing.advancePayment)}</span>
              </div>
              <p className="text-[11px] text-muted flex items-center gap-1.5 pt-0.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-brand shrink-0" />
                Remaining {formatBDT(pricing.dueOnDelivery)} payable upon delivery
                in Bangladesh.
              </p>
            </div>

            {/* Side-by-side Action Buttons (Desktop) */}
            <div className="hidden sm:grid grid-cols-2 gap-3.5 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-brand py-3.5 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-teal-dark hover:scale-[1.01] active:scale-[0.99]"
              >
                <ShoppingCart className="h-4 w-4" />
                Add To Cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-brand py-3.5 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-orange-dark hover:scale-[1.01] active:scale-[0.99]"
              >
                <Zap className="h-4 w-4" />
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Section */}
      <section className="rounded-2xl border border-line bg-white p-5 sm:p-7 shadow-card space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-navy border-b border-line pb-3">
          Product Details
        </h2>

        <p className="text-sm leading-relaxed text-muted max-w-4xl">
          {product.description}
        </p>

        {/* Specifications Table */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
          {Object.entries(product.specs).map(([key, value]) => (
            <div
              key={key}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-xs sm:text-sm"
            >
              <span className="font-medium text-muted">{key}</span>
              <span className="font-semibold text-navy text-right">{value}</span>
            </div>
          ))}
        </div>

        {/* Large detail image */}
        <div className="overflow-hidden rounded-2xl border border-line bg-surface/40 p-4 sm:p-8 flex items-center justify-center">
          <img
            src={gallery[gallery.length - 1] ?? product.image}
            alt={`${product.title} detailed view`}
            className="max-h-[420px] w-auto object-contain rounded-xl"
          />
        </div>
      </section>

      {/* AI Suggest Related Products */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-brand text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-navy">AI Suggest</h2>
        </div>
        <ProductCarousel products={related} />
      </section>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-2.5 border-t border-line bg-white px-3 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] sm:hidden">
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-teal-brand py-3 text-xs font-bold text-white shadow-sm"
        >
          <ShoppingCart className="h-4 w-4" />
          Add To Cart
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-orange-brand py-3 text-xs font-bold text-white shadow-sm"
        >
          <Zap className="h-4 w-4" />
          Buy Now
        </button>
      </div>
    </div>
  );
}
