import React from "react";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug, isValidCategorySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isValidCategorySlug(category)) {
    notFound();
  }

  const info = getCategoryBySlug(category)!;
  const products = getProductsByCategory(category);

  return (
    <CatalogBrowser
      title={info.name}
      subtitle={info.description}
      products={products}
      suggestedProducts={[]}
      showAiSuggest={false}
    />
  );
}
