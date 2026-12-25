import React from "react";
import { BRAND } from "@/lib/brand";

interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function Logo({ variant = "light", size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? 28 : size === "lg" ? 42 : 34;
  const textClass =
    size === "sm"
      ? "text-lg"
      : size === "lg"
      ? "text-2xl"
      : "text-xl";

  const primaryText = variant === "light" ? "text-white" : "text-teal-brand";
  const subText = variant === "light" ? "text-cyan-pale/90" : "text-muted";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        style={{ width: iconSize, height: iconSize }}
        className={`relative flex items-center justify-center rounded-xl shrink-0 ${
          variant === "light"
            ? "bg-white/15 ring-1 ring-white/25"
            : "bg-teal-brand"
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="w-[72%] h-[72%]"
          aria-hidden="true"
        >
          <path
            d="M7 22.5L18 9L29 22.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 22.5L18 15.5L23.5 22.5"
            stroke="#F58220"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="26.5" r="2.6" fill="#F58220" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textClass} font-bold tracking-tight ${primaryText}`}>
          {BRAND.shortName}
          <span className="text-orange-brand ml-0.5 font-extrabold">BD</span>
        </span>
        {size !== "sm" && (
          <span className={`text-[9px] font-medium tracking-wider uppercase mt-0.5 ${subText}`}>
            Global Sourcing
          </span>
        )}
      </div>
    </div>
  );
}
