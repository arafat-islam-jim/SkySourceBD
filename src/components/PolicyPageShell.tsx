"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface PolicyPageShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function PolicyPageShell({
  title,
  subtitle,
  children,
}: PolicyPageShellProps) {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-teal-brand shadow-sm transition hover:bg-teal-light"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-navy">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm text-muted">{subtitle}</p>
          )}
        </div>
      </div>

      <article className="rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-card space-y-6 text-sm leading-relaxed text-navy/90">
        {children}
      </article>
    </div>
  );
}
