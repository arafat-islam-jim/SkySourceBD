"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Package,
  Heart,
  User,
  LogOut,
  ShoppingCart,
  ArrowRight,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";
import { formatBDT } from "@/lib/pricing";

type TabKey = "orders" | "wishlist" | "profile";

function AccountInner() {
  const router = useRouter();
  const { getProductById } = useCatalog();
  const params = useSearchParams();
  const initialTab = (params.get("tab") as TabKey) || "orders";
  const [tab, setTab] = useState<TabKey>(initialTab);

  const {
    hydrated,
    user,
    orders,
    wishlist,
    toggleWishlist,
    addToCart,
    updateProfile,
    logoutUser,
  } = useStore();

  const [name, setName] = useState(user?.name ?? "Tanvir Ahmed");
  const [businessName, setBusinessName] = useState(
    user?.businessName ?? "Dhaka Retail Hub"
  );
  const [email, setEmail] = useState(user?.email ?? "merchant@dhakaretailhub.com");
  const [address, setAddress] = useState(
    user?.address ?? "Uttara Sector 4, Dhaka-1230"
  );

  if (!hydrated) {
    return <div className="h-72 rounded-2xl bg-white animate-pulse" />;
  }

  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, businessName, email, address });
  };

  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-navy">
            My Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-muted">
            {user
              ? `Signed in as ${user.name} (${user.phone})`
              : "Preview dashboard — Sign in for your personal account"}
          </p>
        </div>
        {!user && (
          <Link
            href="/login"
            className="rounded-full bg-teal-brand px-5 py-2 text-xs font-semibold text-white hover:bg-teal-dark"
          >
            Sign In
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 rounded-2xl border border-line bg-white p-3 shadow-card">
          <nav className="space-y-1">
            {[
              { id: "orders" as TabKey, label: "My Orders", icon: Package, badge: orders.length },
              { id: "wishlist" as TabKey, label: "Wishlist", icon: Heart, badge: savedProducts.length },
              { id: "profile" as TabKey, label: "Profile", icon: User },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-teal-brand text-white shadow-sm"
                      : "text-navy hover:bg-teal-light/60 hover:text-teal-brand"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-surface text-muted"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleLogout}
              className="mt-2 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </nav>
        </aside>

        {/* Tab Content */}
        <section className="lg:col-span-9 space-y-4">
          {tab === "orders" && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-line bg-white p-5 shadow-card space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <div>
                      <p className="text-sm font-bold text-navy">
                        Order #{order.id}
                      </p>
                      <p className="text-[11px] text-muted">
                        Placed{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        · {order.paymentMethod}
                      </p>
                    </div>
                    <span className="rounded-full bg-teal-light px-3 py-1 text-xs font-semibold text-teal-brand">
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-12 w-12 shrink-0 rounded-lg border border-line bg-white object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs sm:text-sm font-medium text-navy">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-muted">
                            {item.color} · Qty {item.quantity} ·{" "}
                            {item.shippingMethod === "air" ? "Air" : "Sea"}
                          </p>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-teal-brand shrink-0">
                          {formatBDT(item.productTotal + item.shippingCharge)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface px-4 py-2.5 text-xs">
                    <div className="flex flex-wrap gap-4">
                      <span>
                        Total:{" "}
                        <strong className="text-orange-brand">
                          {formatBDT(order.grandTotal)}
                        </strong>
                      </span>
                      <span>
                        Advance (70%):{" "}
                        <strong className="text-orange-brand">
                          {formatBDT(order.advancePayment)}
                        </strong>
                      </span>
                    </div>
                    <Link
                      href={`/order-confirmation?id=${order.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-teal-brand hover:underline"
                    >
                      View Receipt
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "wishlist" && (
            <>
              {savedProducts.length === 0 ? (
                <div className="rounded-2xl border border-line bg-white p-12 text-center shadow-card">
                  <Heart className="mx-auto h-10 w-10 text-muted/50 mb-3" />
                  <p className="text-sm font-semibold text-navy">
                    No saved items yet
                  </p>
                  <Link
                    href="/"
                    className="mt-4 inline-block rounded-full bg-teal-brand px-5 py-2 text-xs font-semibold text-white"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {savedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-line bg-white p-3 shadow-card space-y-2"
                    >
                      <Link href={`/product/${p.id}`}>
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-32 w-full object-contain"
                        />
                        <p className="mt-2 line-clamp-2 text-xs font-medium text-navy">
                          {p.title}
                        </p>
                      </Link>
                      <p className="text-sm font-bold text-teal-brand">
                        {formatBDT(p.price)}
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              productId: p.id,
                              color: p.colors[0]?.name ?? "Default",
                              colorHex: p.colors[0]?.hex ?? "#0E6B7E",
                              quantity: p.moq,
                            })
                          }
                          className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-teal-brand py-1.5 text-[11px] font-semibold text-white"
                        >
                          <ShoppingCart className="h-3 w-3" />
                          Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(p.id)}
                          aria-label="Remove"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === "profile" && (
            <form
              onSubmit={handleSaveProfile}
              className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-card space-y-4"
            >
              <h2 className="text-base font-bold text-navy border-b border-line pb-3">
                Account Profile
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy">
                    Business / Shop Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy">
                    Default Delivery Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-full bg-teal-brand px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark"
              >
                Save Changes
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="h-72 rounded-2xl bg-white animate-pulse" />}>
      <AccountInner />
    </Suspense>
  );
}
