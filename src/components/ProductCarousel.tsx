"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface ProductCarouselProps {
  products: Product[];
}

export function ProductCarousel({ products }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [checkScroll, products]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 260);
    el.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative group/carousel">
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scroll("left")}
        disabled={!canPrev}
        aria-label="Previous products"
        className={`hidden sm:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-teal-brand shadow-md transition ${
          canPrev
            ? "hover:bg-teal-brand hover:text-white hover:border-teal-brand opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Scroll Track */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-3 sm:gap-3.5 overflow-x-auto no-scrollbar scroll-smooth pb-1"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[46%] sm:w-[30%] md:w-[23.5%] xl:w-[calc((100%-70px)/6)] shrink-0"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scroll("right")}
        disabled={!canNext}
        aria-label="Next products"
        className={`hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-teal-brand shadow-md transition ${
          canNext
            ? "hover:bg-teal-brand hover:text-white hover:border-teal-brand opacity-100"
            : "opacity-40 cursor-default"
        }`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
