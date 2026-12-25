import React from "react";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProductById,
  getSuggestedProducts,
} from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const related = getSuggestedProducts(product.id, product.category, 8);
  return <ProductDetailClient product={product} related={related} />;
}
