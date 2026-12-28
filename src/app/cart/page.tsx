"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  Plane,
  Ship,
  ShoppingCart,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";
import { calculateItemPricing, formatBDT } from "@/lib/pricing";
import { BRAND } from "@/lib/brand";

export default function CartPage() {
  const router = useRouter();
  const { getProductById } = useCatalog();
  const {
    hydrated,
    cart,
    updateCartQuantity,
    updateCartShipping,
    removeFromCart,
    getCartTotals,
  } = useStore();

  const totals = getCartTotals();

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 rounded-full bg-white animate-pulse" />
        <div className="h-64 rounded-2xl bg-white animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-teal-brand shadow-sm transition hover:bg-teal-light"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-navy">
              Shopping Cart
            </h1>
            <p className="text-xs text-muted">
              {cart.length} {cart.length === 1 ? "line item" : "line items"} in your
              wholesale order
            </p>
          </div>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white py-20 px-4 text-center shadow-card">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-light text-teal-brand mb-4">
            <ShoppingCart className="h-8 w-8" />
          </div>
          <h2 className="text-lg font-bold text-navy">Your cart is empty</h2>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Browse verified wholesale products from China and add items at MOQ to
            start your bulk order.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
          >
            Browse Catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const calc = calculateItemPricing(
                product.price,
                product.weightKg,
                item.quantity,
                item.shippingMethod
              );

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-line bg-white p-4 sm:p-5 shadow-card space-y-4"
                >
                  <div className="flex gap-4">
                    <Link
                      href={`/product/${product.id}`}
                      className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-white p-1.5"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${product.id}`}
                          className="line-clamp-2 text-sm sm:text-[15px] font-semibold text-navy hover:text-teal-brand transition"
                        >
                          {product.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-navy font-medium border border-line">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.color}
                        </span>
                        <span className="rounded-full bg-orange-light px-2.5 py-1 font-semibold text-orange-brand">
                          MOQ : {product.moq}
                        </span>
                        <span className="rounded-full bg-orange-light px-2.5 py-1 font-semibold text-orange-brand">
                          {product.weightKg} KG/pc
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        {/* Quantity Stepper */}
                        <div className="inline-flex items-center rounded-full border border-line bg-surface p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= product.moq}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-10 text-center text-xs font-bold text-navy">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Shipping method pill toggle */}
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateCartShipping(item.id, "air")}
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold border transition ${
                              item.shippingMethod === "air"
                                ? "border-teal-brand bg-teal-brand text-white"
                                : "border-line bg-white text-navy hover:border-teal-brand/50"
                            }`}
                          >
                            <Plane className="h-3 w-3" />
                            By Air
                          </button>
                          <button
                            type="button"
                            onClick={() => updateCartShipping(item.id, "sea")}
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold border transition ${
                              item.shippingMethod === "sea"
                                ? "border-teal-brand bg-teal-brand text-white"
                                : "border-line bg-white text-navy hover:border-teal-brand/50"
                            }`}
                          >
                            <Ship className="h-3 w-3" />
                            By Sea
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Per-item breakdown bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="block text-[10px] text-muted">
                        Product Price
                      </span>
                      <span className="font-bold text-teal-brand">
                        {formatBDT(calc.productPrice)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-muted">
                        Shipping ({calc.totalWeight} KG)
                      </span>
                      <span className="font-semibold text-navy">
                        {formatBDT(calc.shippingCharge)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-muted">
                        Item Total
                      </span>
                      <span className="font-bold text-orange-brand">
                        {formatBDT(calc.totalPrice)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-muted">
                        Advance (70%)
                      </span>
                      <span className="font-bold text-orange-brand">
                        {formatBDT(calc.advancePayment)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-[90px]">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-4">
              <h2 className="text-lg font-bold text-navy border-b border-line pb-3">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Product Price</span>
                  <span className="font-semibold text-navy">
                    {formatBDT(totals.productTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Shipping Charge ({totals.totalWeight} KG)</span>
                  <span className="font-semibold text-navy">
                    {formatBDT(totals.shippingCharge)}
                  </span>
                </div>
                <div className="my-2 border-t border-line" />
                <div className="flex justify-between text-base font-bold">
                  <span className="text-navy">Total</span>
                  <span className="text-orange-brand text-lg">
                    {formatBDT(totals.grandTotal)}
                  </span>
                </div>
                <div className="flex justify-between rounded-xl bg-orange-light px-3.5 py-2.5 text-sm font-bold text-orange-brand">
                  <span>Advance Payment ({BRAND.advancePaymentPercent}%)</span>
                  <span>{formatBDT(totals.advancePayment)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted px-1">
                  <span>Payable on Delivery (30%)</span>
                  <span className="font-semibold text-navy">
                    {formatBDT(totals.dueOnDelivery)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-brand py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-dark"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-brand mt-0.5" />
                Prices include China factory sourcing and customs handling to
                Dhaka hub.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
