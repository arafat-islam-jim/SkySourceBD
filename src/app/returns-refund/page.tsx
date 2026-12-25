import React from "react";
import { PolicyPageShell } from "@/components/PolicyPageShell";
import { BRAND } from "@/lib/brand";
import { POLICY_META } from "@/lib/policies";

export default function ReturnsRefundPage() {
  return (
    <PolicyPageShell
      title="Returns & Refund Policy"
      subtitle={`Last updated: ${POLICY_META.updated}`}
    >
      <p className="text-muted">
        Because {BRAND.name} imports wholesale goods directly from Chinese
        factories on your behalf, our returns and refund policy ensures fairness
        for both Bangladeshi resellers and overseas suppliers.
      </p>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">1. Eligible Refund Cases</h2>
        <ul className="list-disc list-inside space-y-1 text-muted">
          <li>Supplier cancels order or item is out of stock before shipment.</li>
          <li>Wrong product, size, or color received compared to your invoice.</li>
          <li>Major manufacturing defect or missing quantity verified during unboxing video.</li>
        </ul>
      </section>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">2. Unboxing Video Requirement</h2>
        <p className="text-muted">
          Please record an uncut unboxing video within 48 hours of receiving your
          parcel in Bangladesh. Claims submitted with clear video proof are
          reviewed within 3 business days.
        </p>
      </section>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">3. Refund Timeline</h2>
        <p className="text-muted">
          Approved refunds are issued within 5–7 business days via bKash, Nagad,
          or bank transfer depending on your original advance payment method.
        </p>
      </section>
    </PolicyPageShell>
  );
}
