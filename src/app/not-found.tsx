import React from "react";
import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white py-20 px-5 text-center shadow-card">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-pale text-teal-brand mb-4">
        <Compass className="h-8 w-8" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-orange-brand">
        Error 404
      </p>
      <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-navy">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The product, category, or page you&apos;re looking for may have moved or
        doesn&apos;t exist. Browse our wholesale catalog to keep sourcing.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-brand px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Homepage
      </Link>
    </div>
  );
}
