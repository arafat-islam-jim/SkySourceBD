"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, Mail, KeyRound, Eye, EyeOff } from "lucide-react";
import { useAdmin } from "@/components/AdminProviders";
import { apiFetch } from "@/lib/format";

export default function AdminLoginPage() {
  const router = useRouter();
  const { refreshAuth, refreshNotifications, toast } = useAdmin();

  const [email, setEmail] = useState("admin@skysourcebd.com");
  const [password, setPassword] = useState("Admin@12345");
  const [totpCode, setTotpCode] = useState("");
  const [needs2FA, setNeeds2FA] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await apiFetch<{ requiresTwoFactor?: boolean; message?: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, totpCode: needs2FA ? totpCode : undefined }),
      });
      if (res.requiresTwoFactor) {
        setNeeds2FA(true);
        toast("Enter your 6-digit authenticator code", "info");
        return;
      }
      await refreshAuth();
      await refreshNotifications();
      toast("Welcome back to SkySource Admin");
      router.replace("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-brand-900 to-slate-950 p-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white dark:bg-slate-900 p-7 sm:p-9 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            SkySource Admin
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Enterprise E-Commerce Control Panel — Authorized Personnel Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!needs2FA ? (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@skysourcebd.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3.5 text-sm outline-none focus:border-brand-600 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type={showPwd ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm outline-none focus:border-brand-600 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Two-Factor Authenticator Code (6 Digits)
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3.5 text-center text-lg font-bold tracking-[0.4em] outline-none focus:border-brand-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:border-rose-900 dark:text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-brand-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
          >
            {submitting ? "Authenticating..." : needs2FA ? "Verify & Sign In" : "Sign In to Admin Panel"}
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] text-slate-600 space-y-1 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
          <p className="font-semibold text-slate-800 dark:text-slate-200">Seeded Accounts (RBAC Tested)</p>
          <p>Super Admin: <code className="text-brand-700 dark:text-brand-300">admin@skysourcebd.com</code> / <code>Admin@12345</code></p>
          <p>Manager: <code className="text-brand-700 dark:text-brand-300">manager@skysourcebd.com</code> / <code>Manager@123</code></p>
        </div>
      </div>
    </div>
  );
}
