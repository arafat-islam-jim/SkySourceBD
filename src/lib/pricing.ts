import { BRAND } from "./brand";
import type { ShippingMethod } from "./types";

export function formatBDT(amount: number, showDecimals = false): string {
  const fixed = showDecimals
    ? amount.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : Math.round(amount).toLocaleString("en-US");
  return `৳ ${fixed}`;
}

export function getShippingRatePerKg(method: ShippingMethod): number {
  return method === "air"
    ? BRAND.shipping.airRatePerKg
    : BRAND.shipping.seaRatePerKg;
}

export function calculateItemPricing(
  unitPrice: number,
  weightKg: number,
  quantity: number,
  method: ShippingMethod
) {
  const safeQty = Math.max(1, quantity);
  const productPrice = unitPrice * safeQty;
  const totalWeight = Math.round(weightKg * safeQty * 100) / 100;
  const ratePerKg = getShippingRatePerKg(method);
  const shippingCharge = Math.round(totalWeight * ratePerKg);
  const totalPrice = productPrice + shippingCharge;
  const advancePayment =
    Math.round(totalPrice * (BRAND.advancePaymentPercent / 100));
  const dueOnDelivery = totalPrice - advancePayment;

  return {
    productPrice,
    totalWeight,
    ratePerKg,
    shippingCharge,
    totalPrice,
    advancePayment,
    dueOnDelivery,
  };
}
