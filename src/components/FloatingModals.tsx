"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Smartphone,
  MessageCircle,
  Headphones,
  Send,
  Camera,
  Upload,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Info,
  AlertTriangle,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BRAND } from "@/lib/brand";
import { PRODUCTS } from "@/data/products";

const IMAGE_SEARCH_SAMPLES = [
  {
    label: "Bag",
    query: "bag",
    image: PRODUCTS.find((p) => p.category === "bag")?.image ?? PRODUCTS[0].image,
  },
  {
    label: "T-Shirt",
    query: "t shirt",
    image:
      PRODUCTS.find((p) => p.category === "t-shirt")?.image ?? PRODUCTS[0].image,
  },
  {
    label: "Sunglass",
    query: "sunglass",
    image:
      PRODUCTS.find((p) => p.category === "sunglass")?.image ??
      PRODUCTS[0].image,
  },
  {
    label: "Watch",
    query: "watch",
    image:
      PRODUCTS.find((p) => p.category === "watch")?.image ?? PRODUCTS[0].image,
  },
];

export function FloatingModals() {
  const router = useRouter();
  const { floatingModal, setFloatingModal, toasts, dismissToast, showToast } =
    useStore();

  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<
    Array<{ from: "agent" | "user"; text: string }>
  >([
    {
      from: "agent",
      text: `Hello! Welcome to ${BRAND.name}. Share a product link, SKU, or quantity and our Dhaka sourcing desk will assist you.`,
    },
  ]);

  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportMsg, setSupportMsg] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const closeModal = () => setFloatingModal(null);

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [...prev, { from: "user", text: trimmed }]);
    setChatInput("");
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          from: "agent",
          text: "Thank you! A sourcing specialist has received your inquiry. Typical response time during business hours is under 5 minutes.",
        },
      ]);
    }, 550);
  };

  const handleImagePick = (query: string) => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      closeModal();
      showToast(`Showing visual matches for "${query}"`);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }, 650);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportName.trim() || !supportPhone.trim()) return;
    showToast("Support ticket created! We'll call you back shortly.");
    setSupportName("");
    setSupportPhone("");
    setSupportMsg("");
    closeModal();
  };

  return (
    <>
      {/* Modal Overlay */}
      {floatingModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-[2px]"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-teal-brand px-5 py-3.5 text-white">
              <div className="flex items-center gap-2 font-semibold">
                {floatingModal === "app" && <Smartphone className="h-5 w-5" />}
                {floatingModal === "chat" && (
                  <MessageCircle className="h-5 w-5" />
                )}
                {floatingModal === "support" && (
                  <Headphones className="h-5 w-5" />
                )}
                {floatingModal === "image-search" && (
                  <Camera className="h-5 w-5" />
                )}
                <span>
                  {floatingModal === "app" && `Get the ${BRAND.name} App`}
                  {floatingModal === "chat" && "Live Sourcing Chat"}
                  {floatingModal === "support" && "Customer Support"}
                  {floatingModal === "image-search" && "Search by Image"}
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              {floatingModal === "app" && (
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl border-2 border-dashed border-teal-brand/40 bg-teal-light p-3">
                    <div className="grid grid-cols-5 gap-1 w-full h-full">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className={`rounded-[2px] ${
                            [0, 1, 2, 4, 5, 8, 10, 12, 14, 16, 18, 20, 22, 23, 24].includes(
                              i
                            )
                              ? "bg-teal-brand"
                              : "bg-transparent"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-navy">
                      Source Smarter on Mobile
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Track China-to-Bangladesh shipments live, calculate shipping
                      charges instantly, and manage bulk orders from your phone.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        showToast("Android APK link copied to clipboard");
                        closeModal();
                      }}
                      className="flex-1 rounded-full bg-teal-brand py-2.5 px-4 text-xs font-semibold text-white transition hover:bg-teal-dark"
                    >
                      Google Play Store
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        showToast("iOS App Store link copied to clipboard");
                        closeModal();
                      }}
                      className="flex-1 rounded-full bg-orange-brand py-2.5 px-4 text-xs font-semibold text-white transition hover:bg-orange-dark"
                    >
                      Apple App Store
                    </button>
                  </div>
                </div>
              )}

              {floatingModal === "chat" && (
                <div className="flex flex-col h-[340px]">
                  <div className="flex-1 overflow-y-auto space-y-3 pr-1 pb-3">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${
                          msg.from === "user" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                            msg.from === "user"
                              ? "bg-teal-brand text-white rounded-br-sm"
                              : "bg-surface text-navy border border-line rounded-bl-sm"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <form
                    onSubmit={handleChatSend}
                    className="flex items-center gap-2 border-t border-line pt-3"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask about MOQ, rates, or custom sourcing..."
                      className="flex-1 rounded-full border border-line bg-surface px-4 py-2 text-xs text-navy outline-none focus:border-teal-brand"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-brand text-white transition hover:bg-teal-dark"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              )}

              {floatingModal === "support" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-2 rounded-xl bg-teal-light/70 p-3.5 text-xs text-navy">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-teal-brand" />
                      <span className="font-semibold">{BRAND.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-teal-brand" />
                      <span>{BRAND.contact.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-teal-brand" />
                      <span>{BRAND.contact.hours}</span>
                    </div>
                  </div>
                  <form onSubmit={handleSupportSubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={supportName}
                      onChange={(e) => setSupportName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-xs outline-none focus:border-teal-brand"
                    />
                    <input
                      type="tel"
                      required
                      value={supportPhone}
                      onChange={(e) => setSupportPhone(e.target.value)}
                      placeholder="Phone (+880...)"
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-xs outline-none focus:border-teal-brand"
                    />
                    <textarea
                      rows={3}
                      value={supportMsg}
                      onChange={(e) => setSupportMsg(e.target.value)}
                      placeholder="How can we help with your order?"
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-xs outline-none focus:border-teal-brand resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-teal-brand py-2.5 text-xs font-semibold text-white transition hover:bg-teal-dark"
                    >
                      Request Callback
                    </button>
                  </form>
                </div>
              )}

              {floatingModal === "image-search" && (
                <div className="space-y-4">
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-teal-brand/35 bg-teal-light/40 px-4 py-7 text-center transition hover:bg-teal-light/70">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={() => handleImagePick("leather")}
                    />
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-teal-brand shadow-sm">
                      <Upload className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-navy">
                      {isScanning
                        ? "Matching wholesale catalog..."
                        : "Upload a product photo"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      JPG, PNG or WEBP — instantly match China factory items
                    </p>
                  </label>
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                      Or try a sample search
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {IMAGE_SEARCH_SAMPLES.map((s) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => handleImagePick(s.query)}
                          className="group flex flex-col items-center gap-1 rounded-xl border border-line bg-white p-1.5 transition hover:border-teal-brand"
                        >
                          <img
                            src={s.image}
                            alt={s.label}
                            className="h-12 w-12 rounded-lg object-contain bg-surface/60"
                          />
                          <span className="text-[10px] font-medium text-navy group-hover:text-teal-brand">
                            {s.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-navy px-4 py-2.5 text-xs font-medium text-white shadow-xl"
          >
            {toast.type === "success" && (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            )}
            {toast.type === "info" && (
              <Info className="h-4 w-4 shrink-0 text-cyan-pale" />
            )}
            {toast.type === "warning" && (
              <AlertTriangle className="h-4 w-4 shrink-0 text-orange-brand" />
            )}
            <span className="max-w-[260px] truncate">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss"
              className="ml-1 text-white/60 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
