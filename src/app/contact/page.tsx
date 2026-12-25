"use client";

import React, { useState } from "react";
import { MapPin, Mail, Phone, Clock, ExternalLink, Send } from "lucide-react";
import { PolicyPageShell } from "@/components/PolicyPageShell";
import { BRAND } from "@/lib/brand";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Message sent! Our Dhaka sourcing team will reply shortly.");
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <PolicyPageShell
      title="Contact Us"
      subtitle="Reach our Dhaka office or China sourcing desk"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-navy">Dhaka Head Office</h2>
          <div className="space-y-3 rounded-xl border border-line bg-surface/60 p-4 text-xs sm:text-sm text-muted">
            <p className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-teal-brand shrink-0 mt-0.5" />
              <span>{BRAND.contact.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-teal-brand shrink-0" />
              <span className="font-semibold text-navy">{BRAND.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-teal-brand shrink-0" />
              <span>{BRAND.contact.email}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-teal-brand shrink-0" />
              <span>{BRAND.contact.hours}</span>
            </p>
          </div>

          <a
            href={BRAND.contact.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-pale px-5 py-2.5 text-xs font-semibold text-teal-brand transition hover:bg-cyan-hover"
          >
            Find us on Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <h2 className="text-lg font-bold text-navy">Send an Inquiry</h2>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number (+880...) *"
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address (Optional)"
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand"
          />
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what products or quantities you want to import..."
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-teal-brand resize-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-brand px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>
    </PolicyPageShell>
  );
}
