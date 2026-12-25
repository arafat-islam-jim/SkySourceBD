"use client";

import React, { useState } from "react";
import { Plane, Ship, Calculator } from "lucide-react";
import { PolicyPageShell } from "@/components/PolicyPageShell";
import { SHIPPING_RATE_TABLE } from "@/lib/policies";
import { formatBDT } from "@/lib/pricing";

export default function ShippingChargePage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [weightKg, setWeightKg] = useState("2.5");
  const [mode, setMode] = useState<"air" | "sea">("air");

  const row = SHIPPING_RATE_TABLE[selectedIdx];
  const numericWeight = Math.max(0.1, parseFloat(weightKg) || 0);
  const rate = mode === "air" ? row.air : row.sea;
  const estimate = Math.round(numericWeight * rate);

  return (
    <PolicyPageShell
      title="Custom & Shipping Charge"
      subtitle="Transparent per-KG Air & Sea freight rates from China to Dhaka including customs clearance"
    >
      {/* Quick Estimator */}
      <div className="rounded-2xl border border-teal-brand/20 bg-gradient-to-br from-teal-light/60 to-white p-5 space-y-4">
        <div className="flex items-center gap-2 text-navy font-bold text-base">
          <Calculator className="h-5 w-5 text-teal-brand" />
          Freight Rate Estimator
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Category
            </label>
            <select
              value={selectedIdx}
              onChange={(e) => setSelectedIdx(Number(e.target.value))}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-teal-brand"
            >
              {SHIPPING_RATE_TABLE.map((item, i) => (
                <option key={item.category} value={i}>
                  {item.category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Total Weight (KG)
            </label>
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-teal-brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted">
              Method
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMode("air")}
                className={`flex-1 inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-semibold border transition ${
                  mode === "air"
                    ? "bg-teal-brand text-white border-teal-brand"
                    : "bg-white text-navy border-line"
                }`}
              >
                <Plane className="h-3.5 w-3.5" />
                Air
              </button>
              <button
                type="button"
                onClick={() => setMode("sea")}
                className={`flex-1 inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-semibold border transition ${
                  mode === "sea"
                    ? "bg-teal-brand text-white border-teal-brand"
                    : "bg-white text-navy border-line"
                }`}
              >
                <Ship className="h-3.5 w-3.5" />
                Sea
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-line px-4 py-3 text-sm">
          <span className="text-muted">
            Estimated Charge ({numericWeight} KG × ৳ {rate}/KG ·{" "}
            {mode === "air" ? row.etaAir : row.etaSea})
          </span>
          <span className="text-lg font-extrabold text-orange-brand">
            {formatBDT(estimate)}
          </span>
        </div>
      </div>

      {/* Full Rate Table */}
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-teal-brand text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Product Category</th>
              <th className="px-4 py-3 font-semibold">By Air (৳/KG)</th>
              <th className="px-4 py-3 font-semibold">Air ETA</th>
              <th className="px-4 py-3 font-semibold">By Sea (৳/KG)</th>
              <th className="px-4 py-3 font-semibold">Sea ETA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-white">
            {SHIPPING_RATE_TABLE.map((item) => (
              <tr key={item.category} className="hover:bg-teal-light/30">
                <td className="px-4 py-3 font-medium text-navy">{item.category}</td>
                <td className="px-4 py-3 font-semibold text-teal-brand">
                  ৳ {item.air}
                </td>
                <td className="px-4 py-3 text-muted">{item.etaAir}</td>
                <td className="px-4 py-3 font-semibold text-orange-brand">
                  ৳ {item.sea}
                </td>
                <td className="px-4 py-3 text-muted">{item.etaSea}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PolicyPageShell>
  );
}
