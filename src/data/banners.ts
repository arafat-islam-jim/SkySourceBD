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
    title: "Women Cloth Collection",
    subtitle:
      "Bulk outerwear, evening dresses, and seasonal fashion essentials ready for fast Air & Sea shipping to Dhaka.",
    ctaLabel: "Shop Women Cloth",
    ctaHref: "/shop/women-cloth",
    image: assetPath("/images/banners/freight.jpg"),
    bgClass: "from-[#0A4F5E] via-[#0E6B7E] to-[#117D92]",
    theme: "dark",
  },
  {
    id: "handbags-wholesale",
    eyebrow: "High-Margin Reseller Picks",
    title: "Bags & Backpacks",
    subtitle:
      "Structured leather totes, crossbody purses, and canvas laptop backpacks starting at MOQ 2.",
    ctaLabel: "Shop Bag",
    ctaHref: "/shop/bag",
    image: assetPath("/images/banners/handbags.jpg"),
    bgClass: "from-[#DDF3F7] via-[#EDF8FA] to-[#FFFFFF]",
    theme: "light",
  },
  {
    id: "skin-care-bulk",
    eyebrow: "Verified Factory Cosmetics",
    title: "Skin Care Product Bulk",
    subtitle:
      "Hydrating lotions, body washes, soaps, and daily beauty essentials packed safely for door-to-door import.",
    ctaLabel: "Shop Skin Care",
    ctaHref: "/shop/skin-care",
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
    id: "t-shirt-watches",
    eyebrow: "Fast-Moving Reseller Stock",
    title: "T-Shirts, Sunglass & Watch",
    subtitle:
      "Cotton T-shirts, UV400 polarized sunglasses, and quartz wristwatches with 70% advance booking.",
    ctaLabel: "Shop T-Shirt",
    ctaHref: "/shop/t-shirt",
    image: assetPath("/images/banners/handbags.jpg"),
    bgClass: "from-[#E6F3F6] via-[#DDF3F7] to-[#CBEAF0]",
    theme: "light",
  },
];
