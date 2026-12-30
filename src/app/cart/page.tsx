"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";
import { formatBDT } from "@/lib/pricing";

export default function CartPage() {
  const router = useRouter();
  const { getProductById } = useCatalog();
  const {
    hydrated,
    cart,
    updateCartQuantity,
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
              {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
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
            Browse our products and add your favorite items to start shopping.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
          >
            Browse Products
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
              const itemSubtotal = product.price * item.quantity;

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

                    <div className="min-w-0 flex-1 space-y-2.5">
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
                        <span className="rounded-full bg-teal-light px-2.5 py-1 font-semibold text-teal-brand">
                          Min Order: 1
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        {/* Quantity Stepper (minimum 1 for all products) */}
                        <div className="inline-flex items-center rounded-full border border-line bg-surface p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(
                                item.id,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-teal-light disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            aria-label="Quantity"
                            onChange={(e) => {
                              const parsed = parseInt(e.target.value, 10);
                              updateCartQuantity(
                                item.id,
                                Number.isFinite(parsed) && parsed >= 1
                                  ? parsed
                                  : 1
                              );
                            }}
                            className="w-12 bg-transparent text-center text-sm font-bold text-navy outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-teal-light"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-teal-brand">
                          {formatBDT(itemSubtotal)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Per-item breakdown bar */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="block text-[10px] text-muted">
                        Unit Price
                      </span>
                      <span className="font-semibold text-navy">
                        {formatBDT(product.price)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-muted">
                        Quantity
                      </span>
                      <span className="font-semibold text-navy">
                        {item.quantity} pcs
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] text-muted">
                        Item Total
                      </span>
                      <span className="font-bold text-orange-brand">
                        {formatBDT(itemSubtotal)}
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
                  <span>Subtotal</span>
                  <span className="font-semibold text-navy">
                    {formatBDT(totals.productTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5 text-teal-brand" />
                    Delivery Charge
                  </span>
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
                Fast doorstep delivery anywhere in Bangladesh with minimum 1
                piece order on all products.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
