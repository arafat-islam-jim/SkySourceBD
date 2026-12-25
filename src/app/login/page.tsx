"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe2, Plane, ShieldCheck, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
import { BangladeshFlag } from "@/components/BangladeshFlag";
import { BRAND } from "@/lib/brand";
import { useStore } from "@/context/StoreContext";

const FEATURES = [
  {
    icon: Globe2,
    title: "Global Sourcing",
    desc: "Direct access to 4,500+ verified Chinese wholesale manufacturers.",
  },
  {
    icon: Plane,
    title: "Fast Shipping",
    desc: "Reliable Air (7–12 days) and Sea freight with door-to-door clearance.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Protected 70% advance booking via bKash, Nagad, or Bank Transfer.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { loginUser, showToast } = useStore();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [fullName, setFullName] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phoneDigits.replace(/\D/g, "");
    if (clean.length < 9) {
      setError("Please enter a valid Bangladesh mobile number.");
      return;
    }
    setError("");
    setStep("otp");
    showToast("Demo OTP sent: use 1234", "info");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanOtp = otp.replace(/\D/g, "");
    if (cleanOtp.length !== 4) {
      setError("Enter the 4-digit verification code.");
      return;
    }
    setError("");
    loginUser(
      `+880 ${phoneDigits.replace(/\D/g, "")}`,
      mode === "signup" && fullName.trim() ? fullName.trim() : undefined
    );
    router.push("/account");
  };

  return (
    <div className="min-h-[calc(100vh-70px)] flex items-stretch">
      {/* Left Pale Gradient Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-gradient-to-br from-cyan-pale via-[#EDF8FA] to-white p-12 xl:p-16 border-r border-line">
        <div className="space-y-8 max-w-md my-auto">
          <Logo variant="dark" size="lg" />
          <div>
            <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight text-navy leading-tight">
              Welcome Back to{" "}
              <span className="text-teal-brand">{BRAND.name}</span>
            </h1>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              {BRAND.tagline}. Sign in to track shipments, manage bulk orders,
              and access reseller wholesale pricing.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="flex items-start gap-4 rounded-2xl bg-white/80 p-4 border border-teal-brand/10 shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-brand text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-navy">{f.title}</h2>
                    <p className="mt-0.5 text-xs text-muted leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-muted">
          © {BRAND.copyrightYear} {BRAND.name}. All rights reserved.
        </p>
      </div>

      {/* Right White Sign-In Card */}
      <div className="flex flex-1 items-center justify-center p-5 sm:p-10 bg-surface">
        <div className="w-full max-w-md rounded-2xl border border-line bg-white p-6 sm:p-9 shadow-card space-y-6">
          <div className="text-center space-y-2">
            <div className="flex justify-center lg:hidden mb-3">
              <Logo variant="dark" size="md" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-navy">
              {mode === "signin"
                ? `Sign In to ${BRAND.name}`
                : `Create ${BRAND.name} Account`}
            </h2>
            <p className="text-xs sm:text-sm text-muted">
              {step === "phone"
                ? "Enter your mobile number to receive a one-time verification code"
                : `We sent a 4-digit OTP to +880 ${phoneDigits}`}
            </p>
          </div>

          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name or shop owner name"
                    className="w-full rounded-xl border border-line px-4 py-3 text-sm text-navy outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy">
                  Phone Number
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-line bg-white transition focus-within:border-teal-brand focus-within:ring-2 focus-within:ring-teal-brand/15">
                  <div className="flex items-center gap-2 border-r border-line bg-surface px-3.5 py-3 text-sm font-semibold text-navy shrink-0">
                    <BangladeshFlag />
                    <span>+880</span>
                  </div>
                  <input
                    type="tel"
                    required
                    value={phoneDigits}
                    onChange={(e) => setPhoneDigits(e.target.value)}
                    placeholder="17XX-XXXXXX"
                    className="w-full px-3.5 py-3 text-sm text-navy outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-teal-brand py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-dark"
              >
                Send OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-brand hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Change phone number
              </button>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy">
                  Enter 4-Digit OTP
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="• • • •"
                  className="w-full rounded-xl border border-line px-4 py-3 text-center text-xl font-bold tracking-[0.6em] text-navy outline-none focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15"
                />
                <p className="mt-1.5 text-center text-[11px] text-muted">
                  Demo mode: enter any 4 digits (e.g.{" "}
                  <strong className="text-navy">1234</strong>)
                </p>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-teal-brand py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-dark"
              >
                Verify &amp; Continue
              </button>
            </form>
          )}

          <div className="border-t border-line pt-4 text-center text-xs text-muted">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setStep("phone");
                  }}
                  className="font-semibold text-teal-brand hover:underline"
                >
                  Create Account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setStep("phone");
                  }}
                  className="font-semibold text-teal-brand hover:underline"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
