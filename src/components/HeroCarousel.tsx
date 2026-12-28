"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";

export function HeroCarousel() {
  const { banners } = useCatalog();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = banners.length;

  useEffect(() => {
    if (active >= count) setActive(0);
  }, [active, count]);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const getOffset = (index: number) => {
    let diff = index - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      className="relative w-full overflow-hidden py-2 sm:py-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured promotions"
    >
      <div className="relative mx-auto h-[210px] sm:h-[265px] md:h-[310px] lg:h-[340px] w-full">
        {banners.map((banner, index) => {
          const offset = getOffset(index);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const visible = isCenter || isLeft || isRight;

          let transformClass = "translate-x-0 scale-100 opacity-0 pointer-events-none z-0";
          if (isCenter) {
            transformClass =
              "left-1/2 -translate-x-1/2 scale-100 opacity-100 z-20 w-[96%] sm:w-[82%] lg:w-[74%]";
          } else if (isLeft) {
            transformClass =
              "left-[2%] sm:left-[-8%] lg:left-[-12%] scale-[0.84] opacity-65 hover:opacity-80 z-10 w-[72%] sm:w-[58%] lg:w-[50%] cursor-pointer";
          } else if (isRight) {
            transformClass =
              "right-[2%] sm:right-[-8%] lg:right-[-12%] scale-[0.84] opacity-65 hover:opacity-80 z-10 w-[72%] sm:w-[58%] lg:w-[50%] cursor-pointer";
          }

          if (!visible) return null;

          return (
            <div
              key={banner.id}
              onClick={() => {
                if (isLeft) prev();
                if (isRight) next();
              }}
              className={`absolute top-0 bottom-0 overflow-hidden rounded-2xl md:rounded-[20px] shadow-card-hover transition-all duration-500 ease-out bg-gradient-to-r ${banner.bgClass} ${transformClass}`}
            >
              {/* Background editorial photo blended on right */}
              <img
                src={banner.image}
                alt={banner.title}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              {/* Soft directional gradient so headline is crystal clear */}
              <div
                className={`absolute inset-0 ${
                  banner.theme === "dark"
                    ? "bg-gradient-to-r from-[#073642]/92 via-[#0E6B7E]/72 to-[#0E6B7E]/15"
                    : "bg-gradient-to-r from-white/95 via-white/75 to-transparent"
                }`}
              />

              {/* Text overlay */}
              <div className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-10 md:px-12 max-w-[85%] sm:max-w-[62%]">
                <span
                  className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-2.5 ${
                    banner.theme === "dark"
                      ? "bg-white/15 text-cyan-pale backdrop-blur-sm"
                      : "bg-teal-light text-teal-brand"
                  }`}
                >
                  {banner.eyebrow}
                </span>
                <h1
                  className={`text-xl sm:text-3xl md:text-4xl font-extrabold leading-tight tracking-tight ${
                    banner.theme === "dark" ? "text-white" : "text-navy"
                  }`}
                >
                  {banner.title}
                </h1>
                <p
                  className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-2 ${
                    banner.theme === "dark" ? "text-white/85" : "text-muted"
                  }`}
                >
                  {banner.subtitle}
                </p>
                {isCenter && (
                  <div className="mt-4 sm:mt-5">
                    <Link
                      href={banner.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-orange-brand px-5 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition hover:bg-orange-dark hover:scale-[1.02]"
                    >
                      {banner.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-teal-brand shadow-md transition hover:bg-teal-brand hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/95 text-teal-brand shadow-md transition hover:bg-teal-brand hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination dots */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {banners.map((banner, i) => (
          <button
            key={banner.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show slide ${i + 1}: ${banner.title}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active
                ? "w-7 bg-teal-brand"
                : "w-2 bg-teal-brand/25 hover:bg-teal-brand/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
