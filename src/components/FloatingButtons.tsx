"use client";

import React from "react";
import { Smartphone, MessageCircle, Headphones } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function FloatingButtons() {
  const { setFloatingModal } = useStore();

  return (
    <div
      className="fixed bottom-20 lg:bottom-5 left-3 lg:left-3.5 z-30 flex flex-col gap-2"
      aria-label="Quick actions"
    >
      <button
        type="button"
        onClick={() => setFloatingModal("app")}
        className="flex items-center gap-2 rounded-xl bg-cyan-pale px-3 py-2 text-teal-brand shadow-floating ring-1 ring-teal-brand/15 transition hover:bg-cyan-hover hover:-translate-y-0.5 active:translate-y-0"
      >
        <Smartphone className="h-4 w-4 shrink-0" strokeWidth={2.2} />
        <span className="text-[11px] font-semibold whitespace-nowrap hidden sm:inline">
          Get App
        </span>
      </button>

      <button
        type="button"
        onClick={() => setFloatingModal("chat")}
        className="flex items-center gap-2 rounded-xl bg-cyan-pale px-3 py-2 text-teal-brand shadow-floating ring-1 ring-teal-brand/15 transition hover:bg-cyan-hover hover:-translate-y-0.5 active:translate-y-0"
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.2} />
        <span className="text-[11px] font-semibold whitespace-nowrap hidden sm:inline">
          Chat
        </span>
      </button>

      <button
        type="button"
        onClick={() => setFloatingModal("support")}
        className="flex items-center gap-2 rounded-xl bg-cyan-pale px-3 py-2 text-teal-brand shadow-floating ring-1 ring-teal-brand/15 transition hover:bg-cyan-hover hover:-translate-y-0.5 active:translate-y-0"
      >
        <Headphones className="h-4 w-4 shrink-0" strokeWidth={2.2} />
        <span className="text-[11px] font-semibold whitespace-nowrap hidden sm:inline">
          Support
        </span>
      </button>
    </div>
  );
}
