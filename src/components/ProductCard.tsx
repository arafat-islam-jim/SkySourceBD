"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatBDT } from "@/lib/pricing";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore();
  const { isLiveSynced } = useCatalog();
  const href = isLiveSynced
    ? `/product?id=${encodeURIComponent(product.id)}`
    : `/product/${product.id}`;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = product.colors[0] ?? {
      name: "Default",
      hex: "#0E6B7E",
    };
    addToCart({
      productId: product.id,
      color: defaultColor.name,
      colorHex: defaultColor.hex,
      quantity: product.moq,
      shippingMethod: "air",
    });
  };

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-[14px] border border-line bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/35 hover:shadow-card-hover h-full"
    >
      {/* Square edge-to-edge product image */}
      <div className="relative aspect-square w-full overflow-hidden bg-white rounded-t-[14px]">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product text + price + quick add */}
      <div className="flex flex-1 flex-col justify-between p-3 pt-2.5 border-t border-line/60">
        <h3 className="line-clamp-2 text-[13px] leading-[1.38] font-medium text-navy group-hover:text-teal-brand transition-colors min-h-[36px]">
          {product.title}
        </h3>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-[15px] font-bold text-teal-brand tracking-tight">
            {formatBDT(product.price)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            title={`Add MOQ (${product.moq}) to Cart`}
            aria-label={`Add ${product.title} to cart`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-brand text-white shadow-sm transition hover:bg-teal-dark hover:scale-105 active:scale-95"
          >
            <ShoppingCart className="h-[15px] w-[15px]" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </Link>
  );
}
