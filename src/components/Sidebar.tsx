"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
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
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import type { CategorySlug } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { Logo } from "./Logo";

const CATEGORY_ICONS: Record<CategorySlug, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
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
  const { mobileSidebarOpen, setMobileSidebarOpen } = useStore();

  const renderLinks = (onNavigate?: () => void) => (
    <nav aria-label="Product categories" className="py-2">
      <ul className="space-y-0.5 px-2">
        {CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.slug];
          const href = `/shop/${category.slug}`;
          const active = pathname === href;

          return (
            <li key={category.slug}>
              <Link
                href={href}
                onClick={onNavigate}
                className={`group flex items-center justify-between rounded-xl px-2.5 py-2.5 text-[13px] font-medium transition ${
                  active
                    ? "bg-teal-light text-teal-brand font-semibold"
                    : "text-navy hover:bg-surface hover:text-teal-brand"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`h-[17px] w-[17px] shrink-0 transition ${
                      active
                        ? "text-teal-brand"
                        : "text-teal-brand/85 group-hover:text-teal-brand"
                    }`}
                    strokeWidth={1.85}
                  />
                  <span className="truncate">{category.name}</span>
                </span>
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    active
                      ? "text-teal-brand translate-x-0.5"
                      : "text-muted/60 group-hover:text-teal-brand group-hover:translate-x-0.5"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Desktop fixed left sidebar (190px wide) */}
      <aside className="hidden lg:block w-[190px] shrink-0">
        <div className="sticky top-[70px] h-[calc(100vh-70px)] overflow-y-auto thin-scroll border-r border-line bg-white">
          <div className="px-4 pt-4 pb-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Categories
            </p>
          </div>
          {renderLinks()}
          <div className="mx-3 mt-4 mb-24 rounded-xl bg-teal-light/80 p-3 text-center">
            <p className="text-[11px] font-semibold text-teal-brand">
              Direct China Import
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-muted">
              Air &amp; Sea bulk shipping with full customs clearance.
            </p>
            <Link
              href="/shipping-charge"
              className="mt-2 inline-block rounded-full bg-teal-brand px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-teal-dark"
            >
              View Rates
            </Link>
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
          <div className="fixed left-0 top-0 bottom-0 flex w-[260px] max-w-[82vw] flex-col bg-white shadow-2xl">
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
                All Categories
              </p>
              {renderLinks(() => setMobileSidebarOpen(false))}
            </div>
            <div className="border-t border-line p-3 bg-surface/60">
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
