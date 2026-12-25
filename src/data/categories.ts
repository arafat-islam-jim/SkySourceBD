import type { CategoryInfo, CategorySlug } from "@/lib/types";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "bags",
    name: "Bags",
    description:
      "Wholesale women's handbags, leather totes, crossbody purses, travel backpacks, and bulk luggage sourced directly from Guangzhou & Yiwu factories.",
  },
  {
    slug: "jewelry",
    name: "Jewelry",
    description:
      "High-margin imitation and gold-plated earrings, bracelets, rings, and bridal sets crafted for Bangladeshi boutiques and online sellers.",
  },
  {
    slug: "shoes",
    name: "Shoes",
    description:
      "Direct factory sneakers, formal heels, casual loafers, and seasonal footwear in bulk cartons with full size assortments.",
  },
  {
    slug: "beauty",
    name: "Beauty",
    description:
      "Trending cosmetics, skincare essentials, lipsticks, palettes, and personal care fragrances packaged safely for air and sea import.",
  },
  {
    slug: "mens-wear",
    name: "Mens Wear",
    description:
      "Cotton shirts, check flannels, casual t-shirts, jackets, and seasonal menswear ready for wholesale resale across Bangladesh.",
  },
  {
    slug: "women-wear",
    name: "Women Wear",
    description:
      "Boutique dresses, winter outerwear, casual tops, and modern modest silhouettes sourced at competitive MOQ tiers.",
  },
  {
    slug: "eyewear",
    name: "Eyewear",
    description:
      "UV400 polarized sunglasses, acetate optical frames, and seasonal fashion eyewear with protective retail cases.",
  },
  {
    slug: "baby-items",
    name: "Baby Items",
    description:
      "Foldable strollers, ergonomic carriers, feeding sets, organic cotton rompers, soft blankets, and Montessori wooden toys.",
  },
  {
    slug: "watches",
    name: "Watches",
    description:
      "Men's and women's stainless steel, leather-strap, and minimalist quartz wristwatches shipped with shock-proof packaging.",
  },
  {
    slug: "gadgets",
    name: "Gadgets",
    description:
      "Wireless earbuds, chargers, smartwatches, mobile accessories, and high-demand consumer electronics directly from Shenzhen.",
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function isValidCategorySlug(slug: string): slug is CategorySlug {
  return CATEGORIES.some((c) => c.slug === slug);
}
