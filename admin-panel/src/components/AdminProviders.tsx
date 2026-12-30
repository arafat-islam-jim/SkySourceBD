"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { apiFetch } from "@/lib/format";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  twoFactorEnabled: boolean;
  role: { id: string; name: string; slug: string };
  permissions: string[];
}

interface ToastItem {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface AdminContextValue {
  admin: AdminUser | null;
  loadingAuth: boolean;
  refreshAuth: () => Promise<AdminUser | null>;
  logout: () => Promise<void>;
  can: (module: string, action?: "read" | "write" | "delete") => boolean;
  theme: "light" | "dark";
  toggleTheme: () => void;
  toast: (message: string, type?: "success" | "error" | "info") => void;
  unreadNotifications: number;
  refreshNotifications: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProviders({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("admin_theme");
      const next = saved === "dark" ? "dark" : "light";
      setTheme(next);
      document.documentElement.classList.toggle("dark", next === "dark");
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("admin_theme", next);
      } catch {}
      return next;
    });
  }, []);

  const toast = useCallback((message: string, type: "success" | "error" | "info" = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const refreshNotifications = useCallback(async () => {
    try {
      const res = await apiFetch<{ unreadCount: number }>("/api/notifications");
      setUnreadNotifications(res.unreadCount ?? 0);
    } catch {}
  }, []);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await apiFetch<{ admin: AdminUser }>("/api/auth/me");
      setAdmin(res.admin);
      return res.admin;
    } catch {
      setAdmin(null);
      return null;
    } finally {
      setLoadingAuth(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth().then((u) => {
      if (u) refreshNotifications();
    });
  }, [refreshAuth, refreshNotifications]);

  const logout = useCallback(async () => {
    await apiFetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setAdmin(null);
    window.location.href = "/login";
  }, []);

  const can = useCallback(
    (module: string, action: "read" | "write" | "delete" = "read") => {
      if (!admin) return false;
      if (admin.role.slug === "super-admin") return true;
      if (admin.permissions.includes("*")) return true;
      return admin.permissions.includes(`${module}:${action}`);
    },
    [admin]
  );

  return (
    <AdminContext.Provider
      value={{
        admin,
        loadingAuth,
        refreshAuth,
        logout,
        can,
        theme,
        toggleTheme,
        toast,
        unreadNotifications,
        refreshNotifications,
      }}
    >
      {children}

      {/* Global Toast Stack */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none no-print">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-medium shadow-lg border ${
              t.type === "success"
                ? "bg-emerald-600 text-white border-emerald-500"
                : t.type === "error"
                ? "bg-rose-600 text-white border-rose-500"
                : "bg-slate-900 text-white border-slate-700 dark:bg-slate-800"
            }`}
          >
            {t.type === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {t.type === "error" && <AlertCircle className="h-4 w-4 shrink-0" />}
            {t.type === "info" && <Info className="h-4 w-4 shrink-0" />}
            <span>{t.message}</span>
            <button
              type="button"
              onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
              className="ml-1 opacity-75 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProviders");
  return ctx;
}
