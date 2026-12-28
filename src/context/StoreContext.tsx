"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import type {
  CartItem,
  OrderRecord,
  ShippingMethod,
  UserProfile,
} from "@/lib/types";
import { useCatalog } from "@/context/CatalogContext";
import { calculateItemPricing } from "@/lib/pricing";

const ADMIN_API_BASE =
  process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:3001";

export type FloatingModalType = "app" | "chat" | "support" | "image-search" | null;

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "info" | "warning";
}

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  user: UserProfile | null;
  mobileSidebarOpen: boolean;
  floatingModal: FloatingModalType;
  toasts: ToastMessage[];
  cartCount: number;
  wishlistCount: number;
  setMobileSidebarOpen: (open: boolean) => void;
  setFloatingModal: (modal: FloatingModalType) => void;
  showToast: (message: string, type?: "success" | "info" | "warning") => void;
  dismissToast: (id: string) => void;
  addToCart: (params: {
    productId: string;
    color: string;
    colorHex: string;
    quantity: number;
    shippingMethod?: ShippingMethod;
    silent?: boolean;
  }) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  updateCartShipping: (cartItemId: string, method: ShippingMethod) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (params: {
    customer: OrderRecord["customer"];
    paymentMethod: OrderRecord["paymentMethod"];
    singleItem?: CartItem;
  }) => OrderRecord | null;
  loginUser: (phone: string, name?: string) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  logoutUser: () => void;
  getCartTotals: () => {
    productTotal: number;
    shippingCharge: number;
    grandTotal: number;
    advancePayment: number;
    dueOnDelivery: number;
    totalWeight: number;
  };
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: "skysource_cart_v1",
  wishlist: "skysource_wishlist_v1",
  orders: "skysource_orders_v1",
  user: "skysource_user_v1",
};

const SAMPLE_ORDER: OrderRecord = {
  id: "SS-2025-8421",
  createdAt: "2025-02-14T09:30:00.000Z",
  status: "In Transit",
  customer: {
    name: "Tanvir Ahmed",
    phone: "+880 1711-234567",
    address: "Shop 18, Level 3, Bashundhara City Shopping Complex",
    district: "Dhaka",
    area: "Panthapath",
    note: "Call before warehouse dispatch.",
  },
  paymentMethod: "bKash",
  items: [
    {
      productId: "bag-01",
      title: "Luxury Structured Faux Leather Women's Tote Handbag Wholesale",
      image: "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/thumbnail.webp",
      color: "Ocean Blue",
      unitPrice: 1140,
      weightKg: 0.7,
      quantity: 5,
      shippingMethod: "air",
      productTotal: 5700,
      shippingCharge: 2730,
    },
    {
      productId: "watch-01",
      title: "Classic Brown Leather Strap Quartz Dress Watch Bulk Pack",
      image: "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp",
      color: "Espresso Brown",
      unitPrice: 1450,
      weightKg: 0.25,
      quantity: 4,
      shippingMethod: "air",
      productTotal: 5800,
      shippingCharge: 780,
    },
  ],
  productTotal: 11500,
  shippingCharge: 3510,
  grandTotal: 15010,
  advancePayment: 10507,
  dueOnDelivery: 4503,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { getProductById } = useCatalog();
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([SAMPLE_ORDER]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [floatingModal, setFloatingModal] = useState<FloatingModalType>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
      const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
      const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
      const savedUser = localStorage.getItem(STORAGE_KEYS.user);

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders);
        if (Array.isArray(parsed) && parsed.length > 0) setOrders(parsed);
      }
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {}
  }, [user, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: "success" | "info" | "warning" = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    },
    []
  );

  const addToCart = useCallback(
    ({
      productId,
      color,
      colorHex,
      quantity,
      shippingMethod = "air",
      silent = false,
    }: {
      productId: string;
      color: string;
      colorHex: string;
      quantity: number;
      shippingMethod?: ShippingMethod;
      silent?: boolean;
    }) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(product.moq, quantity);
      const itemId = `${productId}::${color}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.id === itemId);
        if (existing) {
          return prev.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  quantity: Math.max(product.moq, item.quantity + safeQty),
                  shippingMethod,
                }
              : item
          );
        }
        return [
          ...prev,
          {
            id: itemId,
            productId,
            color,
            colorHex,
            quantity: safeQty,
            shippingMethod,
          },
        ];
      });

      if (!silent) {
        showToast(`Added ${safeQty} × ${product.title.slice(0, 28)}... to cart`);
      }
    },
    [showToast, getProductById]
  );

  const removeFromCart = useCallback(
    (cartItemId: string) => {
      setCart((prev) => prev.filter((i) => i.id !== cartItemId));
      showToast("Item removed from cart", "info");
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((cartItemId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== cartItemId) return item;
        const product = getProductById(item.productId);
        const minQty = product?.moq ?? 1;
        return { ...item, quantity: Math.max(minQty, quantity) };
      })
    );
  }, [getProductById]);

  const updateCartShipping = useCallback(
    (cartItemId: string, method: ShippingMethod) => {
      setCart((prev) =>
        prev.map((item) =>
          item.id === cartItemId ? { ...item, shippingMethod: method } : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Removed from wishlist", "info");
          return prev.filter((id) => id !== productId);
        }
        showToast("Saved to wishlist", "success");
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const getCartTotals = useCallback(() => {
    let productTotal = 0;
    let shippingCharge = 0;
    let totalWeight = 0;

    for (const item of cart) {
      const product = getProductById(item.productId);
      if (!product) continue;
      const calc = calculateItemPricing(
        product.price,
        product.weightKg,
        item.quantity,
        item.shippingMethod
      );
      productTotal += calc.productPrice;
      shippingCharge += calc.shippingCharge;
      totalWeight += calc.totalWeight;
    }

    const grandTotal = productTotal + shippingCharge;
    const advancePayment = Math.round(grandTotal * 0.7);
    const dueOnDelivery = grandTotal - advancePayment;

    return {
      productTotal,
      shippingCharge,
      grandTotal,
      advancePayment,
      dueOnDelivery,
      totalWeight: Math.round(totalWeight * 100) / 100,
    };
  }, [cart, getProductById]);

  const placeOrder = useCallback(
    ({
      customer,
      paymentMethod,
      singleItem,
    }: {
      customer: OrderRecord["customer"];
      paymentMethod: OrderRecord["paymentMethod"];
      singleItem?: CartItem;
    }): OrderRecord | null => {
      const sourceItems = singleItem ? [singleItem] : cart;
      if (sourceItems.length === 0) return null;

      let productTotal = 0;
      let shippingCharge = 0;

      const items: OrderRecord["items"] = [];
      for (const ci of sourceItems) {
        const product = getProductById(ci.productId);
        if (!product) continue;
        const calc = calculateItemPricing(
          product.price,
          product.weightKg,
          ci.quantity,
          ci.shippingMethod
        );
        productTotal += calc.productPrice;
        shippingCharge += calc.shippingCharge;
        items.push({
          productId: product.id,
          title: product.title,
          image: product.image,
          color: ci.color,
          unitPrice: product.price,
          weightKg: product.weightKg,
          quantity: ci.quantity,
          shippingMethod: ci.shippingMethod,
          productTotal: calc.productPrice,
          shippingCharge: calc.shippingCharge,
        });
      }

      if (items.length === 0) return null;

      const grandTotal = productTotal + shippingCharge;
      const advancePayment = Math.round(grandTotal * 0.7);
      const dueOnDelivery = grandTotal - advancePayment;
      const randomNum = Math.floor(1000 + Math.random() * 9000);

      const newOrder: OrderRecord = {
        id: `SS-2025-${randomNum}`,
        createdAt: new Date().toISOString(),
        status: "Confirmed",
        customer,
        paymentMethod,
        items,
        productTotal,
        shippingCharge,
        grandTotal,
        advancePayment,
        dueOnDelivery,
      };

      setOrders((prev) => [newOrder, ...prev]);
      if (!singleItem) {
        setCart([]);
      }
      // Best-effort sync to Admin Panel database (when running locally)
      fetch(`${ADMIN_API_BASE}/api/storefront`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer, paymentMethod, items, shippingCharge }),
      }).catch(() => {});
      return newOrder;
    },
    [cart, getProductById]
  );

  const loginUser = useCallback(
    (phone: string, name?: string) => {
      setUser({
        phone,
        name: name || "Tanvir Ahmed",
        businessName: "Dhaka Retail Hub",
        email: "merchant@dhakaretailhub.com",
        district: "Dhaka",
        address: "Uttara Sector 4, Dhaka-1230",
      });
      showToast("Signed in successfully");
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (partial: Partial<UserProfile>) => {
      setUser((prev) => (prev ? { ...prev, ...partial } : prev));
      showToast("Profile updated");
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    showToast("Logged out successfully", "info");
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + 1, 0),
    [cart]
  );
  const wishlistCount = wishlist.length;

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      cart,
      wishlist,
      orders,
      user,
      mobileSidebarOpen,
      floatingModal,
      toasts,
      cartCount,
      wishlistCount,
      setMobileSidebarOpen,
      setFloatingModal,
      showToast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      updateCartShipping,
      clearCart,
      toggleWishlist,
      isInWishlist,
      placeOrder,
      loginUser,
      updateProfile,
      logoutUser,
      getCartTotals,
    }),
    [
      hydrated,
      cart,
      wishlist,
      orders,
      user,
      mobileSidebarOpen,
      floatingModal,
      toasts,
      cartCount,
      wishlistCount,
      showToast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      updateCartShipping,
      clearCart,
      toggleWishlist,
      isInWishlist,
      placeOrder,
      loginUser,
      updateProfile,
      logoutUser,
      getCartTotals,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
