"use client";

import React from "react";
import { Smartphone, MessageCircle, Headphones } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function FloatingButtons() {
  const { setFloatingModal } = useStore();

  return (
    <div
      className="fixed bottom-20 left-3 z-30 flex flex-col gap-2 lg:hidden"
      aria-label="Quick actions"
    >
      <button
        type="button"
        onClick={() => setFloatingModal("app")}
        aria-label="Get App"
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-pale text-teal-brand shadow-floating ring-1 ring-teal-brand/15 transition hover:bg-cyan-hover"
      >
        <Smartphone className="h-4 w-4 shrink-0" strokeWidth={2.2} />
      </button>

      <button
        type="button"
        onClick={() => setFloatingModal("chat")}
        aria-label="Chat"
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-pale text-teal-brand shadow-floating ring-1 ring-teal-brand/15 transition hover:bg-cyan-hover"
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.2} />
      </button>

      <button
        type="button"
        onClick={() => setFloatingModal("support")}
        aria-label="Customer Support"
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-pale text-teal-brand shadow-floating ring-1 ring-teal-brand/15 transition hover:bg-cyan-hover"
      >
        <Headphones className="h-4 w-4 shrink-0" strokeWidth={2.2} />
      </button>
    </div>
  );
}
