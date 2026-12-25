"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  SlidersHorizontal,
  Sparkles,
  PackageSearch,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { ProductCarousel } from "./ProductCarousel";
import { FilterDrawer, type FilterState } from "./FilterDrawer";

const INITIAL_FILTERS: FilterState = {
  sortBy: "default",
  minPrice: "",
  maxPrice: "",
  minQty: "",
};

interface CatalogBrowserProps {
  title: string;
  subtitle?: string;
  products: Product[];
  suggestedProducts: Product[];
  showAiSuggest?: boolean;
}

export function CatalogBrowser({
  title,
  subtitle,
  products,
  suggestedProducts,
  showAiSuggest = true,
}: CatalogBrowserProps) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.sortBy !== "default") count++;
    if (filters.minPrice.trim() !== "") count++;
    if (filters.maxPrice.trim() !== "") count++;
    if (filters.minQty.trim() !== "") count++;
    return count;
  }, [filters]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    const minP = parseFloat(filters.minPrice);
    if (!Number.isNaN(minP) && filters.minPrice.trim() !== "") {
      list = list.filter((p) => p.price >= minP);
    }

    const maxP = parseFloat(filters.maxPrice);
    if (!Number.isNaN(maxP) && filters.maxPrice.trim() !== "") {
      list = list.filter((p) => p.price <= maxP);
    }

    const minQ = parseInt(filters.minQty, 10);
    if (!Number.isNaN(minQ) && filters.minQty.trim() !== "") {
      list = list.filter((p) => p.moq <= minQ);
    }

    if (filters.sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, filters]);

  return (
    <div className="space-y-6">
      {/* Top Bar: Back arrow chip + bold heading + teal Filters pill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-line text-teal-brand shadow-sm transition hover:bg-teal-light"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-navy truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-muted line-clamp-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-brand px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-teal-dark"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-brand px-1 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* AI Suggest carousel */}
      {showAiSuggest && suggestedProducts.length > 0 && (
        <section className="rounded-2xl border border-teal-brand/15 bg-gradient-to-r from-cyan-pale/45 via-white to-white p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-brand text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <h2 className="text-base sm:text-lg font-bold text-navy">
              AI Suggest
            </h2>
            <span className="rounded-full bg-cyan-pale px-2.5 py-0.5 text-[10px] font-semibold text-teal-brand">
              High-Demand Picks
            </span>
          </div>
          <ProductCarousel products={suggestedProducts} />
        </section>
      )}

      {/* Results count & active filter reset */}
      <div className="flex items-center justify-between text-xs text-muted">
        <span>
          Showing <strong className="text-navy">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={() => setFilters(INITIAL_FILTERS)}
            className="font-semibold text-teal-brand hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Responsive Product Grid: 6 cols large desktop, 4 tablet, 2 mobile */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white py-16 px-4 text-center shadow-card">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-light text-teal-brand mb-3">
            <PackageSearch className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-navy">
            No matching products found
          </h3>
          <p className="mt-1 max-w-sm text-xs sm:text-sm text-muted">
            Try adjusting your price range, MOQ filter, or search keywords to
            browse more wholesale items.
          </p>
          <button
            type="button"
            onClick={() => setFilters(INITIAL_FILTERS)}
            className="mt-5 rounded-full bg-teal-brand px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-dark"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Right-side Filters Drawer */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        values={filters}
        onApply={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />
    </div>
  );
}
