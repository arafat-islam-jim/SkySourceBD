import type { CategoryInfo, CategorySlug } from "@/lib/types";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "bag",
    name: "Bag",
    description:
      "Wholesale women's handbags, leather totes, crossbody purses, travel backpacks, and bulk luggage sourced directly from Guangzhou & Yiwu factories.",
  },
  {
    slug: "women-cloth",
    name: "Women Cloth",
    description:
      "Boutique dresses, winter outerwear, tailored suits, casual frocks, and modern women's clothing ready for wholesale resale across Bangladesh.",
  },
  {
    slug: "t-shirt",
    name: "T-Shirt",
    description:
      "Heavyweight combed cotton T-shirts, raglan tees, long-sleeve pullovers, and casual shirts sourced directly from apparel factories at low MOQ.",
  },
  {
    slug: "food",
    name: "Food",
    description:
      "Wholesale packaged food essentials, organic honey, coffee, cooking oil, milk, juice, protein powder, and bulk pantry groceries.",
  },
  {
    slug: "skin-care",
    name: "Skin Care Product",
    description:
      "Daily skin care essentials, body wash, moisturizing lotions, hand soaps, setting powders, lipsticks, and beauty cosmetics packed safely for import.",
  },
  {
    slug: "sunglass",
    name: "Sunglass",
    description:
      "UV400 polarized sunglasses, classic metal bridge frames, sport driving shades, and fashion eyewear with protective retail pouches.",
  },
  {
    slug: "watch",
    name: "Watch",
    description:
      "Men's and women's stainless steel, leather-strap, and minimalist quartz wristwatches shipped with shock-proof gift box packaging.",
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function isValidCategorySlug(slug: string): slug is CategorySlug {
  return CATEGORIES.some((c) => c.slug === slug);
}
