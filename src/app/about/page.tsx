import React from "react";
import { PolicyPageShell } from "@/components/PolicyPageShell";
import { BRAND } from "@/lib/brand";
import { ABOUT_HIGHLIGHTS } from "@/lib/policies";

export default function AboutPage() {
  return (
    <PolicyPageShell
      title={`About ${BRAND.name}`}
      subtitle={BRAND.tagline}
    >
      <p className="text-muted">
        <strong className="text-navy">{BRAND.name}</strong> is a dedicated B2B
        wholesale product sourcing platform built for Bangladeshi entrepreneurs,
        Facebook commerce sellers, retail shop owners, and corporate importers.
        We simplify direct factory purchasing from China into a transparent,
        single-click local experience priced in Bangladeshi Taka (৳).
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 py-2">
        {ABOUT_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-teal-brand/15 bg-teal-light/50 p-4 text-center"
          >
            <p className="text-xl sm:text-2xl font-extrabold text-teal-brand">
              {item.value}
            </p>
            <p className="mt-1 text-[11px] font-medium text-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-navy">Our Mission</h2>
        <p className="text-muted">
          Removing complex LC procedures, middleman markups, and unpredictable
          customs delays so every small business in Bangladesh can compete with
          direct-factory sourcing margins.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-navy">How Our Sourcing Works</h2>
        <ol className="list-decimal list-inside space-y-1.5 text-muted">
          <li>Select products at MOQ and choose Air or Sea freight.</li>
          <li>Confirm your order with a 70% advance payment via bKash, Nagad, or Bank Transfer.</li>
          <li>Our Guangzhou &amp; Yiwu warehouse team inspects, weighs, and ships your parcel.</li>
          <li>Pay the remaining 30% upon delivery at our Dhaka hub or your doorstep nationwide.</li>
        </ol>
      </section>
    </PolicyPageShell>
  );
}
