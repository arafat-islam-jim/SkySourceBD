"use client";

import React from "react";
import { useCatalog } from "@/context/CatalogContext";
import { CatalogBrowser } from "./CatalogBrowser";

export function CategoryPageClient({
  slug,
  fallbackName,
  fallbackDescription,
}: {
  slug: string;
  fallbackName: string;
  fallbackDescription: string;
}) {
  const { getCategoryBySlug, getProductsByCategory } = useCatalog();
  const cat = getCategoryBySlug(slug);
  const products = getProductsByCategory(slug);

  return (
    <CatalogBrowser
      title={cat?.name ?? fallbackName}
      subtitle={cat?.description ?? fallbackDescription}
      products={products}
      suggestedProducts={[]}
      showAiSuggest={false}
    />
  );
}
