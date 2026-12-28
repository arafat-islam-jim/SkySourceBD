"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  Wallet,
  Building2,
  Smartphone,
  CheckCircle2,
  ShoppingCart,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";
import { calculateItemPricing, formatBDT } from "@/lib/pricing";
import { BD_DISTRICTS } from "@/lib/policies";
import { BRAND } from "@/lib/brand";
import type { OrderRecord } from "@/lib/types";

const PAYMENT_OPTIONS: Array<{
  id: OrderRecord["paymentMethod"];
  label: string;
  desc: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "bKash",
    label: "bKash",
    desc: "Instant MFS advance payment",
    accent: "text-[#E2136E] bg-[#FCE7F1]",
    icon: Smartphone,
  },
  {
    id: "Nagad",
    label: "Nagad",
    desc: "Zero extra charge merchant pay",
    accent: "text-[#F05A28] bg-[#FFF0EA]",
    icon: Wallet,
  },
  {
    id: "Bank Transfer",
    label: "Bank Transfer",
    desc: "BEFTN / NPSB / City / BRAC Bank",
    accent: "text-teal-brand bg-teal-light",
    icon: Building2,
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { getProductById } = useCatalog();
  const { hydrated, cart, user, getCartTotals, placeOrder, showToast } =
    useStore();

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState(user?.address ?? "");
  const [district, setDistrict] = useState(user?.district ?? "Dhaka");
  const [area, setArea] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<OrderRecord["paymentMethod"]>("bKash");
  const [submitting, setSubmitting] = useState(false);

  const totals = getCartTotals();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Your cart is empty", "warning");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      const order = placeOrder({
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          district,
          area: area.trim(),
          note: note.trim() || undefined,
        },
        paymentMethod,
      });
      setSubmitting(false);
      if (order) {
        router.push(`/order-confirmation?id=${encodeURIComponent(order.id)}`);
      }
    }, 400);
  };

  if (!hydrated) {
    return <div className="h-72 rounded-2xl bg-white animate-pulse" />;
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white py-20 px-4 text-center shadow-card">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-light text-teal-brand mb-3">
          <ShoppingCart className="h-7 w-7" />
        </div>
        <h1 className="text-lg font-bold text-navy">Nothing to checkout</h1>
        <p className="mt-1 text-sm text-muted">
          Add wholesale products to your cart before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="mt-5 rounded-full bg-teal-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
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
            Checkout
          </h1>
          <p className="text-xs text-muted">
            Complete your delivery address and select an advance payment method
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Form + Payment */}
        <div className="lg:col-span-7 space-y-5">
          {/* Delivery Details Card */}
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-navy border-b border-line pb-3">
              Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahim Uddin"
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy">
                Delivery Address *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House, Road, Shop/Office number"
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy">
                  District *
                </label>
                <select
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
                >
                  {BD_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy">
                  Area / Thana *
                </label>
                <input
                  type="text"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Uttara Sector 4"
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy">
                Order Note (Optional)
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Color ratio instructions, packaging preference, or delivery instructions..."
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15 resize-none"
              />
            </div>
          </section>

          {/* Payment Method Card */}
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-navy border-b border-line pb-3">
              Advance Payment ({BRAND.advancePaymentPercent}%)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PAYMENT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition ${
                      active
                        ? "border-teal-brand bg-teal-light/40 shadow-sm"
                        : "border-line bg-white hover:border-teal-brand/40"
                    }`}
                  >
                    {active && (
                      <CheckCircle2 className="absolute right-3 top-3 h-4 w-4 text-teal-brand" />
                    )}
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${opt.accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-navy">{opt.label}</p>
                      <p className="text-[11px] text-muted leading-snug">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-orange-brand/25 bg-orange-light/70 p-3.5 text-xs text-navy flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-orange-brand mt-0.5" />
              <p>
                Pay <strong>{formatBDT(totals.advancePayment)}</strong> ({BRAND.advancePaymentPercent}
                %) now via <strong>{paymentMethod}</strong> to confirm sourcing.
                The remaining <strong>{formatBDT(totals.dueOnDelivery)}</strong>{" "}
                (30%) is payable on delivery in Bangladesh.
              </p>
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-[90px]">
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-navy border-b border-line pb-3">
              Order Summary ({cart.length})
            </h2>

            <div className="max-h-72 overflow-y-auto divide-y divide-line pr-1">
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
                  <div key={item.id} className="flex gap-3 py-3 first:pt-0">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-14 w-14 shrink-0 rounded-lg border border-line bg-white object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-xs font-semibold text-navy">
                        {product.title}
                      </p>
                      <p className="text-[11px] text-muted">
                        {item.color} · Qty: {item.quantity} ·{" "}
                        {item.shippingMethod === "air" ? "By Air" : "By Sea"}
                      </p>
                      <p className="text-xs font-bold text-teal-brand mt-0.5">
                        {formatBDT(calc.totalPrice)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5 border-t border-line pt-4 text-sm">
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
                <span className="text-navy">Grand Total</span>
                <span className="text-orange-brand text-lg">
                  {formatBDT(totals.grandTotal)}
                </span>
              </div>
              <div className="flex justify-between rounded-xl bg-orange-light px-3.5 py-2.5 text-sm font-bold text-orange-brand">
                <span>Advance Payment ({BRAND.advancePaymentPercent}%)</span>
                <span>{formatBDT(totals.advancePayment)}</span>
              </div>
              <div className="flex justify-between text-xs text-muted px-1">
                <span>Payable on Delivery</span>
                <span className="font-semibold text-navy">
                  {formatBDT(totals.dueOnDelivery)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-orange-brand py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-dark disabled:opacity-60"
            >
              {submitting
                ? "Confirming Order..."
                : `Confirm Order · Pay ${formatBDT(totals.advancePayment)}`}
            </button>
          </section>
        </div>
      </form>
    </div>
  );
}
