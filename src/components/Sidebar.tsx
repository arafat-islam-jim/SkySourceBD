"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  ShoppingBag,
  Gem,
  Footprints,
  Sparkles,
  Shirt,
  ShoppingBasket,
  Glasses,
  Baby,
  Watch,
  Smartphone,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  Headphones,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import type { CategorySlug } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { Logo } from "./Logo";

const CATEGORY_ICONS: Record<
  CategorySlug,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  bags: ShoppingBag,
  jewelry: Gem,
  shoes: Footprints,
  beauty: Sparkles,
  "mens-wear": Shirt,
  "women-wear": ShoppingBasket,
  eyewear: Glasses,
  "baby-items": Baby,
  watches: Watch,
  gadgets: Smartphone,
};

export function Sidebar() {
  const pathname = usePathname();
  const { mobileSidebarOpen, setMobileSidebarOpen, setFloatingModal } =
    useStore();

  const isCategoryRoute =
    pathname.startsWith("/shop/") || pathname.startsWith("/product/");
  const [productsOpen, setProductsOpen] = useState(true);

  useEffect(() => {
    if (isCategoryRoute) {
      setProductsOpen(true);
    }
  }, [isCategoryRoute]);

  const isHomeActive = pathname === "/";

  const renderNav = (onNavigate?: () => void) => (
    <nav aria-label="Main navigation" className="py-2 px-2 space-y-1">
      {/* 1. Home */}
      <Link
        href="/"
        onClick={onNavigate}
        className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[13px] font-medium transition ${
          isHomeActive
            ? "bg-teal-light text-teal-brand font-semibold"
            : "text-navy hover:bg-surface hover:text-teal-brand"
        }`}
      >
        <Home
          className={`h-[17px] w-[17px] shrink-0 transition ${
            isHomeActive
              ? "text-teal-brand"
              : "text-teal-brand/85 group-hover:text-teal-brand"
          }`}
          strokeWidth={1.9}
        />
        <span className="truncate">Home</span>
      </Link>

      {/* 2. Products (expandable list with all categories inside) */}
      <div>
        <button
          type="button"
          onClick={() => setProductsOpen((open) => !open)}
          aria-expanded={productsOpen}
          className={`group flex w-full items-center justify-between rounded-xl px-2.5 py-2.5 text-[13px] font-medium transition ${
            isCategoryRoute
              ? "bg-teal-light/70 text-teal-brand font-semibold"
              : "text-navy hover:bg-surface hover:text-teal-brand"
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <LayoutGrid
              className="h-[17px] w-[17px] shrink-0 text-teal-brand/90 group-hover:text-teal-brand"
              strokeWidth={1.9}
            />
            <span className="truncate">Products</span>
          </span>
          {productsOpen ? (
            <ChevronDown className="h-4 w-4 shrink-0 text-teal-brand transition-transform" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 text-muted/70 transition-transform group-hover:text-teal-brand" />
          )}
        </button>

        {productsOpen && (
          <ul className="mt-1 ml-3.5 space-y-0.5 border-l-2 border-teal-light pl-2">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.slug];
              const href = `/shop/${category.slug}`;
              const active = pathname === href;

              return (
                <li key={category.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    className={`group flex items-center justify-between rounded-lg px-2 py-2 text-[12.5px] font-medium transition ${
                      active
                        ? "bg-teal-light text-teal-brand font-semibold"
                        : "text-navy/90 hover:bg-surface hover:text-teal-brand"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon
                        className={`h-[15px] w-[15px] shrink-0 transition ${
                          active
                            ? "text-teal-brand"
                            : "text-teal-brand/80 group-hover:text-teal-brand"
                        }`}
                        strokeWidth={1.85}
                      />
                      <span className="truncate">{category.name}</span>
                    </span>
                    <ChevronRight
                      className={`h-3 w-3 shrink-0 transition-transform ${
                        active
                          ? "text-teal-brand translate-x-0.5"
                          : "text-muted/50 group-hover:text-teal-brand group-hover:translate-x-0.5"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Divider */}
      <div className="my-2 border-t border-line/80 mx-1" />

      {/* 3. Chat */}
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          setFloatingModal("chat");
        }}
        className="group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[13px] font-medium text-navy transition hover:bg-cyan-pale/70 hover:text-teal-brand"
      >
        <MessageCircle
          className="h-[17px] w-[17px] shrink-0 text-teal-brand/85 group-hover:text-teal-brand"
          strokeWidth={1.9}
        />
        <span className="truncate">Chat</span>
      </button>

      {/* 4. Customer Support */}
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          setFloatingModal("support");
        }}
        className="group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[13px] font-medium text-navy transition hover:bg-cyan-pale/70 hover:text-teal-brand"
      >
        <Headphones
          className="h-[17px] w-[17px] shrink-0 text-teal-brand/85 group-hover:text-teal-brand"
          strokeWidth={1.9}
        />
        <span className="truncate">Customer Support</span>
      </button>
    </nav>
  );

  return (
    <>
      {/* Desktop fixed left sidebar (204px wide) */}
      <aside className="hidden lg:block w-[204px] shrink-0">
        <div className="sticky top-[70px] flex h-[calc(100vh-70px)] flex-col overflow-y-auto thin-scroll border-r border-line bg-white">
          <div className="px-4 pt-3.5 pb-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Menu
            </p>
          </div>

          <div className="flex-1">{renderNav()}</div>

          <div className="mx-3 mt-3 mb-5 rounded-xl bg-teal-light/80 p-3 text-center">
            <p className="text-[11px] font-semibold text-teal-brand">
              Direct China Import
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-muted">
              Air &amp; Sea bulk shipping with full customs clearance.
            </p>
            <div className="mt-2.5 flex flex-col gap-1.5">
              <Link
                href="/shipping-charge"
                className="block rounded-full bg-teal-brand px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-teal-dark"
              >
                View Rates
              </Link>
              <button
                type="button"
                onClick={() => setFloatingModal("app")}
                className="block rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-teal-brand ring-1 ring-teal-brand/20 transition hover:bg-cyan-pale"
              >
                Get App
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile slide-in drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-navy/45 backdrop-blur-[1px] transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="fixed left-0 top-0 bottom-0 flex w-[268px] max-w-[84vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-teal-brand px-4 py-3.5">
              <Logo variant="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close menu"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              <p className="px-4 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                Menu
              </p>
              {renderNav(() => setMobileSidebarOpen(false))}
            </div>
            <div className="border-t border-line p-3 bg-surface/60 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileSidebarOpen(false);
                  setFloatingModal("app");
                }}
                className="block w-full rounded-full bg-teal-brand py-2 text-center text-xs font-semibold text-white"
              >
                Get App
              </button>
              <Link
                href="/wishlist"
                onClick={() => setMobileSidebarOpen(false)}
                className="block w-full rounded-full border border-teal-brand/30 bg-white py-2 text-center text-xs font-semibold text-teal-brand"
              >
                View Wishlist
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
