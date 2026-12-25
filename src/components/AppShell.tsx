"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";
import { FloatingModals } from "./FloatingModals";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  return (
    <div className="min-h-screen flex flex-col bg-surface text-navy">
      <Header />
      {isLoginPage ? (
        <main className="flex-1">{children}</main>
      ) : (
        <div className="mx-auto flex w-full max-w-[1600px] flex-1">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <main className="flex-1 px-3 sm:px-5 lg:px-6 pt-4 pb-6">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      )}
      <FloatingButtons />
      <FloatingModals />
    </div>
  );
}
