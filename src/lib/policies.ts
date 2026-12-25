import { BRAND } from "./brand";

export const BD_DISTRICTS = [
  "Dhaka",
  "Chattogram",
  "Gazipur",
  "Narayanganj",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Rangpur",
  "Barishal",
  "Mymensingh",
  "Cumilla",
  "Bogura",
  "Cox's Bazar",
  "Jashore",
  "Narsingdi",
  "Tangail",
  "Feni",
  "Noakhali",
  "Dinajpur",
  "Kushtia",
];

export const SHIPPING_RATE_TABLE = [
  { category: "Bags & Backpacks", air: 780, sea: 230, etaAir: "7–12 Days", etaSea: "35–50 Days" },
  { category: "Jewelry & Imitation", air: 920, sea: 290, etaAir: "7–12 Days", etaSea: "35–50 Days" },
  { category: "Shoes & Footwear", air: 760, sea: 220, etaAir: "7–12 Days", etaSea: "35–50 Days" },
  { category: "Beauty & Skincare", air: 890, sea: 270, etaAir: "10–14 Days", etaSea: "40–55 Days" },
  { category: "Men's & Women's Wear", air: 740, sea: 210, etaAir: "7–12 Days", etaSea: "35–50 Days" },
  { category: "Eyewear & Sunglasses", air: 820, sea: 250, etaAir: "7–12 Days", etaSea: "35–50 Days" },
  { category: "Baby Items & Gear", air: 780, sea: 220, etaAir: "7–12 Days", etaSea: "35–50 Days" },
  { category: "Watches (Analog/Smart)", air: 950, sea: 300, etaAir: "10–14 Days", etaSea: "40–55 Days" },
  { category: "Gadgets & Electronics", air: 980, sea: 310, etaAir: "10–15 Days", etaSea: "40–55 Days" },
];

export const ABOUT_HIGHLIGHTS = [
  { value: "12,000+", label: "Active BD Resellers" },
  { value: "4,500+", label: "Verified China Factories" },
  { value: "180+", label: "Weekly Air & Sea Shipments" },
  { value: "64", label: "Districts Covered" },
];

export const POLICY_META = {
  brandName: BRAND.name,
  updated: "January 2025",
};
