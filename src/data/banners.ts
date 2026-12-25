import { assetPath } from "@/lib/assetPath";

export interface HeroBanner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  bgClass: string;
  theme: "dark" | "light";
}

export const HERO_BANNERS: HeroBanner[] = [
  {
    id: "winter-collection",
    eyebrow: "Direct From Guangzhou & Yiwu",
    title: "Winter Collection",
    subtitle:
      "Bulk outerwear, knitwear, and everyday fashion essentials ready for fast Air & Sea shipping to Dhaka.",
    ctaLabel: "Explore Collection",
    ctaHref: "/shop/women-wear",
    image: assetPath("/images/banners/freight.jpg"),
    bgClass: "from-[#0A4F5E] via-[#0E6B7E] to-[#117D92]",
    theme: "dark",
  },
  {
    id: "handbags-footwear",
    eyebrow: "High-Margin Reseller Picks",
    title: "Handbags & Footwear",
    subtitle:
      "Structured leather totes, crossbody purses, and wholesale sneaker cartons starting at MOQ 2.",
    ctaLabel: "Shop Bags",
    ctaHref: "/shop/bags",
    image: assetPath("/images/banners/handbags.jpg"),
    bgClass: "from-[#DDF3F7] via-[#EDF8FA] to-[#FFFFFF]",
    theme: "light",
  },
  {
    id: "beauty-skincare",
    eyebrow: "Verified Factory Cosmetics",
    title: "Beauty & Skincare Bulk",
    subtitle:
      "Trending palettes, lipsticks, serums, and signature fragrances packed safely for door-to-door import.",
    ctaLabel: "Shop Beauty",
    ctaHref: "/shop/beauty",
    image: assetPath("/images/banners/beauty.jpg"),
    bgClass: "from-[#FFF1E6] via-[#FEE8D6] to-[#FCE0C8]",
    theme: "light",
  },
  {
    id: "air-sea-freight",
    eyebrow: "Transparent Per-KG Rates",
    title: "Global Air & Sea Freight",
    subtitle:
      "Air cargo in 7–12 days from ৳ 780/KG or Sea freight from ৳ 240/KG with full customs clearance.",
    ctaLabel: "View Shipping Rates",
    ctaHref: "/shipping-charge",
    image: assetPath("/images/banners/freight.jpg"),
    bgClass: "from-[#17202A] via-[#0E4856] to-[#0E6B7E]",
    theme: "dark",
  },
  {
    id: "smart-gadgets",
    eyebrow: "Shenzhen Tech Direct",
    title: "Smart Gadgets & Watches",
    subtitle:
      "Wireless earbuds, fast chargers, smartwatches, and bestselling accessories with 70% advance booking.",
    ctaLabel: "Shop Gadgets",
    ctaHref: "/shop/gadgets",
    image: assetPath("/images/banners/handbags.jpg"),
    bgClass: "from-[#E6F3F6] via-[#DDF3F7] to-[#CBEAF0]",
    theme: "light",
  },
];
