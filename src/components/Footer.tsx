"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Smartphone,
  ExternalLink,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { Logo } from "./Logo";
import { useStore } from "@/context/StoreContext";

export function Footer() {
  const { setFloatingModal } = useStore();

  return (
    <footer className="mt-12 border-t border-line bg-[#EFEFEF] text-navy">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-navy mb-8 text-center sm:text-left">
          {BRAND.footerHeading}
        </h2>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo + description */}
          <div className="space-y-4">
            <Logo variant="dark" size="md" />
            <p className="text-[13px] leading-relaxed text-muted">
              {BRAND.description}
            </p>
          </div>

          {/* Column 2: Contact */}
          <div>
            <h3 className="text-sm font-bold text-navy mb-4 uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-3 text-[13px] text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-teal-brand mt-0.5" />
                <span>{BRAND.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-brand" />
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="hover:text-teal-brand transition"
                >
                  {BRAND.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-brand" />
                <a
                  href={`tel:${BRAND.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-teal-brand transition"
                >
                  {BRAND.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-teal-brand hover:underline"
                >
                  Find us on map
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-sm font-bold text-navy mb-4 uppercase tracking-wide">
              Information
            </h3>
            <ul className="space-y-2.5 text-[13px] text-muted">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Returns & Refund", href: "/returns-refund" },
                { label: "Terms & Conditions", href: "/terms-conditions" },
                { label: "Shipping Charge", href: "/shipping-charge" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-teal-brand hover:translate-x-0.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div>
            <h3 className="text-sm font-bold text-navy mb-4 uppercase tracking-wide">
              Social Links
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={BRAND.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-2.5 text-[13px] font-medium text-navy shadow-sm transition hover:border-teal-brand hover:text-teal-brand"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-light text-teal-brand">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8.5h2.8l.4-3.3h-3.2V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.56A23 23 0 0 0 14.34 3.4c-2.5 0-4.22 1.53-4.22 4.34v2.46H7.3v3.3h2.82V22h3.38Z" />
                  </svg>
                </span>
                Facebook
              </a>
              <a
                href={BRAND.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-2.5 text-[13px] font-medium text-navy shadow-sm transition hover:border-teal-brand hover:text-teal-brand"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-light text-teal-brand">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.04-1.62-4.46-3.79-4.46-1.75 0-2.53.96-2.96 1.64V8.5h-3.38c.05.9 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.88-1.35 1.33 0 1.86 1.02 1.86 2.51V19.5h3.38v-6.48h-.49Z" />
                  </svg>
                </span>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line bg-[#E8E8E8]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-muted text-center sm:text-left">
            © {BRAND.copyrightYear} {BRAND.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => setFloatingModal("app")}
            className="inline-flex items-center gap-2 rounded-full bg-teal-brand px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-dark"
          >
            <Smartphone className="h-3.5 w-3.5" />
            Get App
          </button>
        </div>
      </div>
    </footer>
  );
}
