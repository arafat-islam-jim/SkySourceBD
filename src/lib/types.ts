export type CategorySlug =
  | "bag"
  | "women-cloth"
  | "t-shirt"
  | "food"
  | "skin-care"
  | "sunglass"
  | "watch";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface ColorVariant {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  price: number; // Current / sale price in BDT (৳)
  regularPrice?: number; // Original MRP price before discount
  sku?: string;
  brand?: string;
  stockQty?: number;
  moq: number; // Minimum Order Quantity
  weightKg: number; // Per-unit weight in KG
  image: string;
  images: string[];
  colors: ColorVariant[];
  description: string;
  specs: Record<string, string>;
  supplierOrigin: string;
  keywords?: string[];
}

export type ShippingMethod = "air" | "sea";

export interface CartItem {
  id: string; // productId::colorName
  productId: string;
  color: string;
  colorHex: string;
  quantity: number;
  shippingMethod: ShippingMethod;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status:
    | "Confirmed"
    | "Sourcing in China"
    | "In Transit"
    | "Ready for Delivery"
    | "Delivered";
  customer: {
    name: string;
    phone: string;
    address: string;
    district: string;
    area: string;
    note?: string;
  };
  paymentMethod: "bKash" | "Nagad" | "Bank Transfer";
  items: Array<{
    productId: string;
    title: string;
    image: string;
    color: string;
    unitPrice: number;
    weightKg: number;
    quantity: number;
    shippingMethod: ShippingMethod;
    productTotal: number;
    shippingCharge: number;
  }>;
  productTotal: number;
  shippingCharge: number;
  grandTotal: number;
  advancePayment: number;
  dueOnDelivery: number;
}

export interface UserProfile {
  phone: string;
  name: string;
  businessName: string;
  email: string;
  district: string;
  address: string;
}
