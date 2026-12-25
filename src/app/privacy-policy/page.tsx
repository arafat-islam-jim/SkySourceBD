import React from "react";
import { PolicyPageShell } from "@/components/PolicyPageShell";
import { BRAND } from "@/lib/brand";
import { POLICY_META } from "@/lib/policies";

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageShell
      title="Privacy Policy"
      subtitle={`Last updated: ${POLICY_META.updated}`}
    >
      <p className="text-muted">
        At {BRAND.name}, protecting your business and personal information is a
        top priority. This Privacy Policy explains how we collect, use, and
        safeguard your details when you browse or place wholesale orders on our
        platform.
      </p>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">1. Information We Collect</h2>
        <p className="text-muted">
          We collect your name, phone number, delivery address, district, order
          history, and payment verification references strictly for processing
          international sourcing orders and local courier dispatch.
        </p>
      </section>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">2. How We Use Your Data</h2>
        <p className="text-muted">
          Your contact details allow us to share China warehouse updates, customs
          clearance timelines, and shipping invoices. We never sell or rent your
          customer records to third parties.
        </p>
      </section>
      <section className="space-y-1.5">
        <h2 className="text-base font-bold text-navy">3. Security Practices</h2>
        <p className="text-muted">
          All checkout communications are encrypted, and advance payment
          transactions are processed directly through verified Bangladeshi MFS
          and banking channels.
        </p>
      </section>
    </PolicyPageShell>
  );
}
