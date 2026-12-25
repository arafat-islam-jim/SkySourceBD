"use client";

import React, { useState, useEffect } from "react";
import { X, SlidersHorizontal, RotateCcw } from "lucide-react";

export type SortOption = "default" | "price-asc" | "price-desc";

export interface FilterState {
  sortBy: SortOption;
  minPrice: string;
  maxPrice: string;
  minQty: string;
}

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  values: FilterState;
  onApply: (next: FilterState) => void;
  onReset: () => void;
}

export function FilterDrawer({
  open,
  onClose,
  values,
  onApply,
  onReset,
}: FilterDrawerProps) {
  const [draft, setDraft] = useState<FilterState>(values);

  useEffect(() => {
    setDraft(values);
  }, [values, open]);

  if (!open) return null;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(draft);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-navy/45 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      {/* Right-side drawer */}
      <aside
        className="fixed right-0 top-0 bottom-0 flex w-full max-w-[340px] flex-col bg-white shadow-2xl"
        aria-label="Filter products"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2 text-navy font-bold text-base">
            <SlidersHorizontal className="h-4 w-4 text-teal-brand" />
            Filters
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-muted hover:bg-teal-light hover:text-teal-brand transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleApply} className="flex flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            {/* Sort By */}
            <div>
              <label
                htmlFor="filter-sort"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                value={draft.sortBy}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    sortBy: e.target.value as SortOption,
                  }))
                }
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price Low to High</option>
                <option value="price-desc">Price High to Low</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                Price Range (৳)
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="min-price"
                    className="mb-1 block text-[11px] text-muted"
                  >
                    Minimum Price
                  </label>
                  <input
                    id="min-price"
                    type="number"
                    min={0}
                    placeholder="e.g. 200"
                    value={draft.minPrice}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, minPrice: e.target.value }))
                    }
                    className="w-full rounded-xl border border-line px-3 py-2 text-sm text-navy outline-none focus:border-teal-brand"
                  />
                </div>
                <div>
                  <label
                    htmlFor="max-price"
                    className="mb-1 block text-[11px] text-muted"
                  >
                    Maximum Price
                  </label>
                  <input
                    id="max-price"
                    type="number"
                    min={0}
                    placeholder="e.g. 2500"
                    value={draft.maxPrice}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, maxPrice: e.target.value }))
                    }
                    className="w-full rounded-xl border border-line px-3 py-2 text-sm text-navy outline-none focus:border-teal-brand"
                  />
                </div>
              </div>
            </div>

            {/* Minimum Quantity */}
            <div>
              <label
                htmlFor="min-qty"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
              >
                Minimum Quantity (MOQ ≤)
              </label>
              <input
                id="min-qty"
                type="number"
                min={1}
                placeholder="Show items with MOQ up to..."
                value={draft.minQty}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, minQty: e.target.value }))
                }
                className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm text-navy outline-none focus:border-teal-brand"
              />
              <p className="mt-1.5 text-[11px] text-muted">
                Enter your target order quantity to see products available at or
                below that MOQ.
              </p>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="border-t border-line p-5 space-y-2.5 bg-surface/50">
            <button
              type="submit"
              className="w-full rounded-full bg-teal-brand py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-dark"
            >
              Apply Filters
            </button>
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-line bg-white py-2.5 text-xs font-semibold text-muted transition hover:border-teal-brand hover:text-teal-brand"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}
