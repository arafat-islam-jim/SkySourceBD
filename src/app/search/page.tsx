"use client";

import React, { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { useCatalog } from "@/context/CatalogContext";

function SearchResultsInner() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const { searchProducts } = useCatalog();

  const results = useMemo(() => searchProducts(query), [query, searchProducts]);

  return (
    <CatalogBrowser
      title={query.trim() ? `Search: "${query.trim()}"` : "All Wholesale Products"}
      subtitle={
        query.trim()
          ? `Showing exact matching results for "${query.trim()}".`
          : "Explore our complete verified catalog across 7 sourcing categories."
      }
      products={results}
      suggestedProducts={[]}
      showAiSuggest={false}
    />
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4 py-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] rounded-[14px] bg-white border border-line animate-pulse"
            />
          ))}
        </div>
      }
    >
      <SearchResultsInner />
    </Suspense>
  );
}
