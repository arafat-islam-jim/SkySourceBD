"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCatalog } from "@/context/CatalogContext";
import { ProductDetailClient } from "@/components/ProductDetailClient";

function LiveProductInner() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const { getProductById, products } = useCatalog();

  const product = getProductById(id) ?? products[0];

  if (!product) {
    return (
      <div className="rounded-2xl border border-line bg-white p-12 text-center shadow-card">
        <h1 className="text-xl font-bold text-navy">Product Not Found</h1>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-teal-brand px-6 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return <ProductDetailClient product={product} related={[]} />;
}

export default function LiveProductPage() {
  return (
    <Suspense
      fallback={
        <div className="h-96 rounded-2xl border border-line bg-white animate-pulse" />
      }
    >
      <LiveProductInner />
    </Suspense>
  );
}
