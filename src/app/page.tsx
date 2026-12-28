"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCarousel } from "@/components/ProductCarousel";
import { useCatalog } from "@/context/CatalogContext";

export default function HomePage() {
  const { categories, getProductsByCategory } = useCatalog();

  return (
    <div className="space-y-7 sm:space-y-9">
      {/* Hero Coverflow Carousel */}
      <HeroCarousel />

      {/* Category Product Sections */}
      {categories.map((category) => {
        const items = getProductsByCategory(category.slug);
        if (items.length === 0) return null;
        return (
          <section key={category.slug} className="space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[22px] sm:text-[26px] font-bold tracking-tight text-navy">
                {category.name}
              </h2>
              <Link
                href={`/shop/${category.slug}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-brand px-4 sm:px-5 py-1.5 sm:py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-dark"
              >
                See More
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ProductCarousel products={items} />
          </section>
        );
      })}
    </div>
  );
}
