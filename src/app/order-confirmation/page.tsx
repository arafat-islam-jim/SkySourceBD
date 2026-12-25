"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Package,
  MapPin,
  CreditCard,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/pricing";

function OrderConfirmationInner() {
  const params = useSearchParams();
  const orderId = params.get("id");
  const { hydrated, orders } = useStore();

  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  if (!hydrated) {
    return <div className="h-80 rounded-2xl bg-white animate-pulse" />;
  }

  if (!order) {
    return (
      <div className="rounded-2xl border border-line bg-white p-12 text-center shadow-card">
        <h1 className="text-xl font-bold text-navy">Order Not Found</h1>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-teal-brand px-6 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 text-center shadow-card">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-sm text-muted max-w-lg mx-auto">
          Thank you for sourcing with us. Your wholesale booking has been queued
          for supplier verification in China.
        </p>

        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-teal-light px-5 py-2 text-xs sm:text-sm font-bold text-teal-brand">
          <span>Order ID: {order.id}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-teal-brand/40" />
          <span>Status: {order.status}</span>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-card space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-navy">
            <MapPin className="h-4 w-4 text-teal-brand" />
            Delivery Details
          </div>
          <div className="text-xs sm:text-sm text-muted space-y-1">
            <p className="font-semibold text-navy">{order.customer.name}</p>
            <p>{order.customer.phone}</p>
            <p>
              {order.customer.address}
              {order.customer.area ? `, ${order.customer.area}` : ""}
            </p>
            <p>{order.customer.district}, Bangladesh</p>
            {order.customer.note && (
              <p className="pt-1 italic text-xs">Note: {order.customer.note}</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 shadow-card space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-navy">
            <CreditCard className="h-4 w-4 text-teal-brand" />
            Payment Breakdown
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex justify-between text-muted">
              <span>Method</span>
              <span className="font-semibold text-navy">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Product Total</span>
              <span className="font-semibold text-navy">
                {formatBDT(order.productTotal)}
              </span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping Charge</span>
              <span className="font-semibold text-navy">
                {formatBDT(order.shippingCharge)}
              </span>
            </div>
            <div className="border-t border-line pt-1.5 flex justify-between font-bold text-orange-brand">
              <span>Total</span>
              <span>{formatBDT(order.grandTotal)}</span>
            </div>
            <div className="flex justify-between font-semibold text-orange-brand text-xs">
              <span>Advance (70%)</span>
              <span>{formatBDT(order.advancePayment)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted">
              <span>Due on Delivery</span>
              <span className="font-semibold text-navy">
                {formatBDT(order.dueOnDelivery)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ordered Items */}
      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-navy border-b border-line pb-3">
          <Package className="h-4 w-4 text-teal-brand" />
          Ordered Items ({order.items.length})
        </div>
        <div className="divide-y divide-line">
          {order.items.map((item, idx) => (
            <div key={`${item.productId}-${idx}`} className="flex gap-3 py-3 first:pt-1">
              <img
                src={item.image}
                alt={item.title}
                className="h-14 w-14 shrink-0 rounded-lg border border-line bg-white object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-sm font-semibold text-navy">
                  {item.title}
                </p>
                <p className="text-xs text-muted">
                  Color: {item.color} · Qty: {item.quantity} ·{" "}
                  {item.shippingMethod === "air" ? "By Air" : "By Sea"}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-bold text-teal-brand">
                  {formatBDT(item.productTotal + item.shippingCharge)}
                </p>
                <p className="text-[11px] text-muted">Incl. shipping</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Link
          href="/account?tab=orders"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
        >
          <ShoppingBag className="h-4 w-4" />
          View My Orders
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-brand/30 bg-white px-7 py-3 text-sm font-semibold text-teal-brand transition hover:bg-teal-light"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="h-80 rounded-2xl bg-white animate-pulse" />}>
      <OrderConfirmationInner />
    </Suspense>
  );
}
