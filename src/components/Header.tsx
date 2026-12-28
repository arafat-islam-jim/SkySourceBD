"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Camera,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "./Logo";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";
import { formatBDT } from "@/lib/pricing";

export function Header() {
  const router = useRouter();
  const { searchProducts, isLiveSynced } = useCatalog();
  const {
    cartCount,
    wishlistCount,
    user,
    setMobileSidebarOpen,
    setFloatingModal,
    hydrated,
  } = useStore();

  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const suggestions = query.trim().length > 0 ? searchProducts(query).slice(0, 6) : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setShowDropdown(false);
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-teal-brand shadow-header">
      <div className="mx-auto flex h-16 md:h-[70px] max-w-[1600px] items-center gap-2.5 sm:gap-4 px-3 sm:px-5 lg:px-6">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open categories menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Logo */}
        <Link href="/" className="shrink-0 focus:outline-none">
          <div className="hidden sm:block">
            <Logo variant="light" size="md" />
          </div>
          <div className="block sm:hidden">
            <Logo variant="light" size="sm" />
          </div>
        </Link>

        {/* Wide center search bar + camera icon */}
        <div
          ref={searchWrapRef}
          className="relative flex flex-1 items-center justify-center gap-2 mx-1 sm:mx-4 lg:mx-8 max-w-3xl"
        >
          <form onSubmit={handleSubmit} className="relative flex-1 w-full">
            <input
              type="text"
              value={query}
              onFocus={() => setShowDropdown(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(true);
              }}
              placeholder="Search Product"
              aria-label="Search Product"
              className="h-10 md:h-11 w-full rounded-full bg-white pl-4 pr-16 sm:pl-5 sm:pr-20 text-sm text-navy placeholder:text-muted shadow-sm outline-none transition ring-2 ring-transparent focus:ring-cyan-pale"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-10 sm:right-11 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-navy"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-teal-light text-teal-brand transition hover:bg-teal-brand hover:text-white"
            >
              <Search className="h-4 w-4" strokeWidth={2.4} />
            </button>

            {/* Instant Search Dropdown */}
            {showDropdown && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-card-hover">
                {suggestions.length > 0 ? (
                  <>
                    <ul className="divide-y divide-line">
                      {suggestions.map((product) => (
                        <li key={product.id}>
                          <Link
                            href={
                              isLiveSynced
                                ? `/product?id=${encodeURIComponent(product.id)}`
                                : `/product/${product.id}`
                            }
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-teal-light/50"
                          >
                            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-line bg-white">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="h-full w-full object-contain p-0.5"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs sm:text-sm font-medium text-navy">
                                {product.title}
                              </p>
                              <p className="text-xs font-semibold text-teal-brand">
                                {formatBDT(product.price)}
                                <span className="ml-2 font-normal text-muted">
                                  MOQ: {product.moq}
                                </span>
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="submit"
                      className="block w-full bg-surface px-4 py-2.5 text-center text-xs font-semibold text-teal-brand transition hover:bg-cyan-pale"
                    >
                      View all results for &ldquo;{query.trim()}&rdquo;
                    </button>
                  </>
                ) : (
                  <div className="px-4 py-6 text-center text-sm text-muted">
                    No products matched &ldquo;{query.trim()}&rdquo;
                  </div>
                )}
              </div>
            )}
          </form>

          {/* Circular white camera button for Image Search */}
          <button
            type="button"
            onClick={() => setFloatingModal("image-search")}
            aria-label="Search by image"
            title="Image Search"
            className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-cyan-pale hover:scale-105 active:scale-95"
          >
            <Camera className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        {/* Right circular white action buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            title="Cart"
            className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-cyan-pale hover:scale-105"
          >
            <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={2.1} />
            {hydrated && cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-brand px-1 text-[10px] font-bold text-white shadow">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            title="Wishlist"
            className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-cyan-pale hover:scale-105"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={2.1} />
            {hydrated && wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-brand px-1 text-[10px] font-bold text-white shadow">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href={hydrated && user ? "/account" : "/login"}
            aria-label={hydrated && user ? "My Account" : "Sign In"}
            title={hydrated && user ? user.name : "Sign In"}
            className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm transition hover:bg-cyan-pale hover:scale-105"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={2.1} />
            {hydrated && user && (
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
