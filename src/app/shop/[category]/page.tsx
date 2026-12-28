import React from "react";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug, isValidCategorySlug } from "@/data/categories";
import { CategoryPageClient } from "@/components/CategoryPageClient";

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
  return (
    <CategoryPageClient
      slug={category}
      fallbackName={info.name}
      fallbackDescription={info.description}
    />
  );
}
