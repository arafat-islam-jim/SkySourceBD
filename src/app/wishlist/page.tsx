"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Heart, Trash2, ShoppingCart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCatalog } from "@/context/CatalogContext";
import { formatBDT } from "@/lib/pricing";

export default function WishlistPage() {
  const router = useRouter();
  const { getProductById } = useCatalog();
  const { hydrated, wishlist, toggleWishlist, addToCart } = useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (!hydrated) {
    return <div className="h-64 rounded-2xl bg-white animate-pulse" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-teal-brand shadow-sm transition hover:bg-teal-light"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-navy">
            My Wishlist
          </h1>
          <p className="text-xs text-muted">
            {items.length} saved wholesale {items.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white py-20 px-4 text-center shadow-card">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-light text-orange-brand mb-4">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="text-lg font-bold text-navy">Your wishlist is empty</h2>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Tap the heart icon on any product detail page to bookmark items for
            future bulk sourcing.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-full bg-teal-brand px-7 py-3 text-sm font-semibold text-white hover:bg-teal-dark"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-white shadow-card"
            >
              <Link
                href={`/product/${product.id}`}
                className="aspect-square w-full overflow-hidden bg-white"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain p-3 hover:scale-105 transition"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-3 border-t border-line/60 space-y-2.5">
                <Link
                  href={`/product/${product.id}`}
                  className="line-clamp-2 text-[13px] font-medium text-navy hover:text-teal-brand"
                >
                  {product.title}
                </Link>
                <div>
                  <p className="text-[15px] font-bold text-teal-brand">
                    {formatBDT(product.price)}
                  </p>
                  <p className="text-[11px] font-semibold text-orange-brand">
                    MOQ : {product.moq} · {product.weightKg} KG
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        productId: product.id,
                        color: product.colors[0]?.name ?? "Default",
                        colorHex: product.colors[0]?.hex ?? "#0E6B7E",
                        quantity: product.moq,
                        shippingMethod: "air",
                      })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-teal-brand py-2 text-[11px] font-semibold text-white hover:bg-teal-dark"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted hover:text-red-600 hover:border-red-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
