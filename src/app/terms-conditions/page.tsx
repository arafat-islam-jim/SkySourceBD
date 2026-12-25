import React from "react";
import { PolicyPageShell } from "@/components/PolicyPageShell";
import { BRAND } from "@/lib/brand";
import { POLICY_META } from "@/lib/policies";

export default function TermsConditionsPage() {
  return (
    <PolicyPageShell
      title="Terms & Conditions"
      subtitle={`Last updated: ${POLICY_META.updated}`}
    >
      <p className="text-muted">
        By accessing or placing orders through {BRAND.name}, you agree to the
        following wholesale B2B sourcing terms governing China-to-Bangladesh
        imports.
      </p>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">1. Minimum Order Quantity (MOQ)</h2>
        <p className="text-muted">
          Every catalog product carries a supplier-specified MOQ. Orders cannot
          be submitted below the listed minimum quantity per SKU.
        </p>
      </section>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">2. Advance Payment &amp; Balance</h2>
        <p className="text-muted">
          A {BRAND.advancePaymentPercent}% advance payment is required to confirm
          China procurement. The remaining {100 - BRAND.advancePaymentPercent}%
          balance plus any adjusted final actual weight charges are due upon
          delivery in Bangladesh.
        </p>
      </section>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">3. Customs &amp; Transit Estimates</h2>
        <p className="text-muted">
          Estimated transit times (Air: {BRAND.shipping.airEta}, Sea:{" "}
          {BRAND.shipping.seaEta}) may occasionally vary due to customs
          inspections, holidays, or international airline/port scheduling.
        </p>
      </section>
    </PolicyPageShell>
  );
}
