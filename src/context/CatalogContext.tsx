"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import type { CategoryInfo, Product } from "@/lib/types";
import { CATEGORIES as STATIC_CATEGORIES } from "@/data/categories";
import {
  PRODUCTS as STATIC_PRODUCTS,
  searchProducts as staticSearchProducts,
} from "@/data/products";
import { HERO_BANNERS as STATIC_BANNERS, type HeroBanner } from "@/data/banners";

const ADMIN_API_BASE =
  process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3001";

interface StorefrontResponse {
  syncedAt: string;
  categories: CategoryInfo[];
  products: Product[];
  banners: HeroBanner[];
  settings: Record<string, string>;
  contentBlocks: Record<string, { title: string; body: string }>;
}

interface CatalogContextValue {
  products: Product[];
  categories: CategoryInfo[];
  banners: HeroBanner[];
  settings: Record<string, string>;
  isLiveSynced: boolean;
  lastSyncedAt: string | null;
  refreshCatalog: () => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (slug: string) => Product[];
  getCategoryBySlug: (slug: string) => CategoryInfo | undefined;
  searchProducts: (query: string) => Product[];
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canon(tok: string) {
  return tok
    .replace(/^shart$/, "shirt")
    .replace(/^tshart$/, "tshirt")
    .replace(/^sart$/, "shirt")
    .replace(/^begs?$/, "bag")
    .replace(/^woch(es)?$/, "watch")
    .replace(/^ghory?i$/, "watch")
    .replace(/^chasma$/, "sunglass")
    .replace(/^chosma$/, "sunglass")
    .replace(/^sanglas+$/, "sunglass");
}

function filterLiveProducts(list: Product[], query: string): Product[] {
  const norm = normalize(query);
  if (!norm) return list;
  const compact = norm.replace(/\s+/g, "");
  const tokens = norm.split(" ").filter(Boolean).map(canon);
  const joined = tokens.join("");

  const scored: Array<{ p: Product; score: number }> = [];
  for (const p of list) {
    const titleNorm = normalize(p.title);
    const catNorm = normalize(p.category.replace(/-/g, " "));
    const kwNorm = normalize((p.keywords ?? []).join(" "));
    const skuNorm = normalize(p.id);
    const hay = `${titleNorm} ${catNorm} ${kwNorm} ${skuNorm}`;
    const hayCompact = hay.replace(/\s+/g, "");

    let score = 0;
    if (titleNorm.includes(norm) || titleNorm.replace(/\s+/g, "").includes(compact)) score += 100;
    if (joined.length >= 3 && (titleNorm.replace(/\s+/g, "").includes(joined) || hayCompact.includes(joined))) score += 85;
    if (catNorm.includes(norm) || catNorm.replace(/\s+/g, "").includes(joined)) score += 70;
    if (kwNorm.includes(norm)) score += 60;

    for (const t of tokens) {
      if (t.length < 2) continue;
      if (titleNorm.includes(t)) score += 30;
      else if (hay.includes(t)) score += 15;
    }

    if (score > 0) scored.push({ p, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((x) => x.p);
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS);
  const [categories, setCategories] = useState<CategoryInfo[]>(STATIC_CATEGORIES);
  const [banners, setBanners] = useState<HeroBanner[]>(STATIC_BANNERS);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const refreshCatalog = useCallback(async () => {
    try {
      const res = await fetch(`${ADMIN_API_BASE}/api/storefront`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as StorefrontResponse;
      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      }
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        setCategories(data.categories);
      }
      if (Array.isArray(data.banners) && data.banners.length > 0) {
        setBanners(data.banners);
      }
      if (data.settings) setSettings(data.settings);
      setIsLiveSynced(true);
      setLastSyncedAt(data.syncedAt);
    } catch {
      // Static fallback stays active (e.g. GitHub Pages without local backend)
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
    // Auto re-sync whenever user switches back from Admin tab!
    const onFocus = () => refreshCatalog();
    const onVisibility = () => {
      if (document.visibilityState === "visible") refreshCatalog();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [refreshCatalog]);

  const getProductById = useCallback(
    (id: string) =>
      products.find((p) => p.id === id) ||
      STATIC_PRODUCTS.find((p) => p.id === id),
    [products]
  );

  const getProductsByCategory = useCallback(
    (slug: string) => products.filter((p) => p.category === slug),
    [products]
  );

  const getCategoryBySlug = useCallback(
    (slug: string) => categories.find((c) => c.slug === slug),
    [categories]
  );

  const searchProducts = useCallback(
    (query: string) => {
      if (!isLiveSynced) return staticSearchProducts(query);
      return filterLiveProducts(products, query);
    },
    [isLiveSynced, products]
  );

  const value = useMemo<CatalogContextValue>(
    () => ({
      products,
      categories,
      banners,
      settings,
      isLiveSynced,
      lastSyncedAt,
      refreshCatalog,
      getProductById,
      getProductsByCategory,
      getCategoryBySlug,
      searchProducts,
    }),
    [
      products,
      categories,
      banners,
      settings,
      isLiveSynced,
      lastSyncedAt,
      refreshCatalog,
      getProductById,
      getProductsByCategory,
      getCategoryBySlug,
      searchProducts,
    ]
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error("useCatalog must be used inside CatalogProvider");
  }
  return ctx;
}
