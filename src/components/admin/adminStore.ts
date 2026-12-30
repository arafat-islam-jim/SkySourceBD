export interface AdminBrand {
  id: string;
  name: string;
  description: string;
  logoUrl?: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  district: string;
  ordersCount: number;
  totalSpent: number;
  status: "ACTIVE" | "BLOCKED";
  joinedAt: string;
}

export interface AdminStockLog {
  id: string;
  sku: string;
  productName: string;
  type: "RESTOCK" | "DEDUCTION" | "ADJUSTMENT";
  prevQty: number;
  newQty: number;
  reason: string;
  createdAt: string;
}

export interface AdminPayment {
  id: string;
  orderId: string;
  customer: string;
  method: "BKASH" | "NAGAD" | "BANK" | "COD";
  amount: number;
  status: "SUCCESS" | "PENDING" | "FAILED" | "REFUNDED";
  createdAt: string;
}

export interface AdminCoupon {
  id: string;
  code: string;
  description: string;
  type: "PERCENTAGE" | "FIXED";
  value: number;
  minOrder: number;
  maxDiscount: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface AdminShippingZone {
  id: string;
  name: string;
  region: string;
  insideCity: number;
  outsideCity: number;
  freeMin: number;
  partner: string;
  eta: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface AdminReturn {
  id: string;
  orderId: string;
  customer: string;
  reason: string;
  amount: number;
  status: "REQUESTED" | "APPROVED" | "REJECTED" | "REFUNDED";
  createdAt: string;
}

export interface AdminReview {
  id: string;
  productName: string;
  customer: string;
  rating: number;
  comment: string;
  status: "PENDING" | "APPROVED" | "HIDDEN";
  reply?: string;
  createdAt: string;
}

export interface AdminCampaign {
  id: string;
  name: string;
  type: "FLASH_SALE" | "PROMO" | "DISCOUNT";
  offer: string;
  startDate: string;
  endDate: string;
  budget: number;
  conversions: number;
  status: "ACTIVE" | "SCHEDULED" | "ENDED";
}

export interface AdminSubscriber {
  id: string;
  email: string;
  name: string;
  status: "SUBSCRIBED" | "UNSUBSCRIBED";
  joinedAt: string;
}

export interface AdminStaff {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface AdminRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface AdminNotification {
  id: string;
  type: "ORDER" | "STOCK" | "CUSTOMER" | "PAYMENT" | "RETURN" | "SYSTEM";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface AdminActivityLog {
  id: string;
  actor: string;
  action: string;
  module: string;
  details: string;
  createdAt: string;
}

export interface AdminContentBlock {
  key: string;
  title: string;
  body: string;
}

export interface AdminSuiteState {
  brands: AdminBrand[];
  customers: AdminCustomer[];
  stockMap: Record<string, number>;
  stockLogs: AdminStockLog[];
  payments: AdminPayment[];
  coupons: AdminCoupon[];
  shippingZones: AdminShippingZone[];
  returns: AdminReturn[];
  reviews: AdminReview[];
  campaigns: AdminCampaign[];
  subscribers: AdminSubscriber[];
  contentBlocks: AdminContentBlock[];
  staff: AdminStaff[];
  roles: AdminRole[];
  notifications: AdminNotification[];
  activityLogs: AdminActivityLog[];
  settings: {
    siteName: string;
    email: string;
    phone: string;
    address: string;
    currency: string;
    timezone: string;
    codEnabled: boolean;
    bkashEnabled: boolean;
    nagadEnabled: boolean;
    maintenanceMode: boolean;
    twoFactorEnabled: boolean;
  };
}

export const ALL_PERM_MODULES = [
  "dashboard",
  "orders",
  "products",
  "categories",
  "brands",
  "inventory",
  "customers",
  "payments",
  "shipping",
  "returns",
  "reviews",
  "coupons",
  "marketing",
  "content",
  "reports",
  "staff",
  "notifications",
  "settings",
];

export const INITIAL_ADMIN_SUITE: AdminSuiteState = {
  brands: [
    { id: "br-1", name: "SkyLux", description: "Signature leather handbags & travel backpacks", status: "ACTIVE" },
    { id: "br-2", name: "UrbanThread", description: "Men's cotton T-shirts & women's clothing", status: "ACTIVE" },
    { id: "br-3", name: "PureHarvest", description: "Certified natural pantry & grocery foods", status: "ACTIVE" },
    { id: "br-4", name: "AuraDerm", description: "Botanical skin care & body essentials", status: "ACTIVE" },
    { id: "br-5", name: "SolarVibe", description: "Polarized UV400 eyewear & sunglasses", status: "ACTIVE" },
    { id: "br-6", name: "ChronoCraft", description: "Precision quartz & steel wristwatches", status: "ACTIVE" },
  ],
  customers: [
    { id: "cu-1", name: "Tanvir Ahmed", email: "tanvir@dhakaretail.com", phone: "+880 1711-234567", district: "Dhaka", ordersCount: 8, totalSpent: 48200, status: "ACTIVE", joinedAt: "2025-11-10" },
    { id: "cu-2", name: "Sadia Afrin", email: "sadia@stylebd.com", phone: "+880 1712-987654", district: "Dhaka", ordersCount: 5, totalSpent: 27450, status: "ACTIVE", joinedAt: "2025-11-18" },
    { id: "cu-3", name: "Rafiqul Islam", email: "rafiq@ctgtraders.com", phone: "+880 1819-334455", district: "Chattogram", ordersCount: 4, totalSpent: 21900, status: "ACTIVE", joinedAt: "2025-12-01" },
    { id: "cu-4", name: "Mitu Chowdhury", email: "mitu@sylhetboutique.com", phone: "+880 1715-556677", district: "Sylhet", ordersCount: 3, totalSpent: 15800, status: "ACTIVE", joinedAt: "2025-12-08" },
    { id: "cu-5", name: "Shakil Mahmud", email: "shakil@boguramall.com", phone: "+880 1716-332211", district: "Bogura", ordersCount: 1, totalSpent: 3200, status: "BLOCKED", joinedAt: "2025-12-12" },
  ],
  stockMap: {
    "bag-01": 84,
    "bag-04": 8,
    "women-05": 6,
    "tee-01": 180,
    "food-02": 7,
    "skin-02": 9,
    "eye-01": 165,
    "watch-01": 29,
  },
  stockLogs: [
    { id: "sl-1", sku: "BAG-01", productName: "Luxury Structured Tote Handbag", type: "RESTOCK", prevQty: 40, newQty: 84, reason: "China Air Cargo Restock", createdAt: "2026-12-28 11:20" },
    { id: "sl-2", sku: "BAG-04", productName: "White Faux Leather Backpack", type: "DEDUCTION", prevQty: 14, newQty: 8, reason: "Bulk order fulfillment", createdAt: "2026-12-29 14:15" },
  ],
  payments: [
    { id: "pay-1", orderId: "SS-2025-8421", customer: "Tanvir Ahmed", method: "BKASH", amount: 15010, status: "SUCCESS", createdAt: "2026-12-28" },
    { id: "pay-2", orderId: "SS-2026-1002", customer: "Sadia Afrin", method: "NAGAD", amount: 8940, status: "PENDING", createdAt: "2026-12-29" },
    { id: "pay-3", orderId: "SS-2026-1003", customer: "Rafiqul Islam", method: "COD", amount: 6420, status: "PENDING", createdAt: "2026-12-29" },
    { id: "pay-4", orderId: "SS-2026-1004", customer: "Shakil Mahmud", method: "BANK", amount: 3200, status: "FAILED", createdAt: "2026-12-27" },
  ],
  coupons: [
    { id: "cp-1", code: "WELCOME10", description: "10% off first wholesale order", type: "PERCENTAGE", value: 10, minOrder: 1500, maxDiscount: 1000, usageLimit: 500, usedCount: 42, expiresAt: "2027-06-30", status: "ACTIVE" },
    { id: "cp-2", code: "BULK500", description: "Flat ৳500 off orders above ৳5,000", type: "FIXED", value: 500, minOrder: 5000, maxDiscount: 500, usageLimit: 200, usedCount: 19, expiresAt: "2027-04-30", status: "ACTIVE" },
    { id: "cp-3", code: "WINTER20", description: "Seasonal winter promo", type: "PERCENTAGE", value: 20, minOrder: 3000, maxDiscount: 1500, usageLimit: 100, usedCount: 100, expiresAt: "2026-12-01", status: "INACTIVE" },
  ],
  shippingZones: [
    { id: "sz-1", name: "Dhaka Metro", region: "Dhaka Division", insideCity: 70, outsideCity: 130, freeMin: 5000, partner: "Pathao Courier", eta: "1–2 Business Days", status: "ACTIVE" },
    { id: "sz-2", name: "Chattogram & Sylhet", region: "East Region", insideCity: 100, outsideCity: 150, freeMin: 8000, partner: "Steadfast Express", eta: "2–4 Business Days", status: "ACTIVE" },
    { id: "sz-3", name: "Nationwide Rural", region: "All 64 Districts", insideCity: 120, outsideCity: 160, freeMin: 10000, partner: "RedX Logistics", eta: "3–5 Business Days", status: "ACTIVE" },
  ],
  returns: [
    { id: "rt-1", orderId: "SS-2026-1002", customer: "Sadia Afrin", reason: "Damaged Packaging", amount: 1140, status: "REQUESTED", createdAt: "2026-12-28" },
    { id: "rt-2", orderId: "SS-2025-8421", customer: "Tanvir Ahmed", reason: "Size Exchange", amount: 460, status: "REFUNDED", createdAt: "2026-12-20" },
  ],
  reviews: [
    { id: "rv-1", productName: "Structured Leather Tote Handbag", customer: "Tanvir Ahmed", rating: 5, comment: "Excellent stitching and fast air delivery!", status: "APPROVED", reply: "Thank you for sourcing with SkySource BD!", createdAt: "2026-12-26" },
    { id: "rv-2", productName: "Heavyweight Cotton T-Shirt", customer: "Sadia Afrin", rating: 5, comment: "210 GSM cotton feels premium.", status: "PENDING", createdAt: "2026-12-28" },
    { id: "rv-3", productName: "UV400 Polarized Sunglass", customer: "Rafiqul Islam", rating: 4, comment: "Strong hinges and clear polarized glass.", status: "PENDING", createdAt: "2026-12-29" },
  ],
  campaigns: [
    { id: "cm-1", name: "Year-End Flash Sale", type: "FLASH_SALE", offer: "Up to 20% Off", startDate: "2026-12-26", endDate: "2027-01-05", budget: 50000, conversions: 128, status: "ACTIVE" },
    { id: "cm-2", name: "T-Shirt Wholesale Bundle", type: "DISCOUNT", offer: "Flat ৳500 Off", startDate: "2026-12-20", endDate: "2027-01-20", budget: 35000, conversions: 64, status: "ACTIVE" },
  ],
  subscribers: [
    { id: "sb-1", email: "buyer1@dhakastore.com", name: "Rashedul Islam", status: "SUBSCRIBED", joinedAt: "2026-12-01" },
    { id: "sb-2", email: "buyer2@ctghub.com", name: "Tasnim Ara", status: "SUBSCRIBED", joinedAt: "2026-12-09" },
    { id: "sb-3", email: "buyer3@sylhetshop.com", name: "Fahim Hasan", status: "SUBSCRIBED", joinedAt: "2026-12-18" },
  ],
  contentBlocks: [
    { key: "about_us", title: "About Us Content", body: "SkySource BD connects Bangladeshi resellers and small business owners directly with verified manufacturers in China." },
    { key: "contact_info", title: "Contact Information", body: "House 24, Road 11, Sector 4, Uttara, Dhaka-1230 | +880 1700-123456 | support@skysourcebd.com" },
    { key: "faq", title: "FAQ Content", body: "Q: What is MOQ?\nA: Minimum Order Quantity varies by product.\n\nQ: Shipping time?\nA: Air 7–12 days, Sea 35–50 days." },
    { key: "footer", title: "Footer & Social Links", body: "One Stop Global Sourcing Solution In Bangladesh. Facebook: facebook.com/skysourcebd" },
  ],
  staff: [
    { id: "st-1", name: "Arafat Islam Jim", email: "admin@skysourcebd.com", department: "Executive", role: "Super Admin", status: "ACTIVE" },
    { id: "st-2", name: "Nusrat Jahan", email: "manager@skysourcebd.com", department: "Operations", role: "Manager", status: "ACTIVE" },
    { id: "st-3", name: "Kamrul Hasan", email: "kamrul@skysourcebd.com", department: "Catalog", role: "Product Manager", status: "ACTIVE" },
    { id: "st-4", name: "Farhana Akter", email: "farhana@skysourcebd.com", department: "Fulfillment", role: "Order Manager", status: "ACTIVE" },
    { id: "st-5", name: "Sajid Rahman", email: "sajid@skysourcebd.com", department: "Warehouse", role: "Inventory Manager", status: "ACTIVE" },
  ],
  roles: [
    { id: "r-1", name: "Super Admin", description: "Full unrestricted system access", permissions: ["*"] },
    { id: "r-2", name: "Manager", description: "Operations across orders, catalog & marketing", permissions: ["dashboard", "orders", "products", "categories", "brands", "inventory", "customers", "payments", "shipping", "returns", "reviews", "coupons", "marketing", "reports"] },
    { id: "r-3", name: "Product Manager", description: "Manages products, categories & brands", permissions: ["dashboard", "products", "categories", "brands", "reviews"] },
    { id: "r-4", name: "Order Manager", description: "Orders, shipping, returns & payments", permissions: ["dashboard", "orders", "shipping", "returns", "payments", "reports"] },
    { id: "r-5", name: "Inventory Manager", description: "Stock adjustments & warehouse logs", permissions: ["dashboard", "products", "inventory", "reports"] },
    { id: "r-6", name: "Customer Support Staff", description: "Customer care, returns & reviews", permissions: ["dashboard", "orders", "customers", "returns", "reviews"] },
  ],
  notifications: [
    { id: "nt-1", type: "ORDER", title: "New Order Received", message: "SS-2026-1002 placed for ৳ 8,940 via Nagad.", isRead: false, createdAt: "2026-12-29 10:15" },
    { id: "nt-2", type: "STOCK", title: "Low Stock Alert", message: "White Faux Leather Backpack has only 8 units left.", isRead: false, createdAt: "2026-12-29 08:40" },
    { id: "nt-3", type: "RETURN", title: "Return Request Pending", message: "Sadia Afrin requested a return for damaged packaging.", isRead: false, createdAt: "2026-12-28 16:05" },
    { id: "nt-4", type: "PAYMENT", title: "Payment Confirmed", message: "bKash payment of ৳ 15,010 verified for SS-2025-8421.", isRead: true, createdAt: "2026-12-28 09:30" },
  ],
  activityLogs: [
    { id: "al-1", actor: "Arafat Islam Jim", action: "LOGIN", module: "auth", details: "Signed in as Super Admin", createdAt: "2026-12-30 20:50" },
    { id: "al-2", actor: "Kamrul Hasan", action: "UPDATE", module: "products", details: "Updated watch catalog prices", createdAt: "2026-12-29 17:12" },
    { id: "al-3", actor: "Sajid Rahman", action: "STOCK_ADJUST", module: "inventory", details: "Restocked BAG-01 (+44 units)", createdAt: "2026-12-28 11:20" },
  ],
  settings: {
    siteName: "SkySource BD",
    email: "support@skysourcebd.com",
    phone: "+880 1700-123456",
    address: "House 24, Road 11, Sector 4, Uttara, Dhaka-1230",
    currency: "BDT",
    timezone: "Asia/Dhaka",
    codEnabled: true,
    bkashEnabled: true,
    nagadEnabled: true,
    maintenanceMode: false,
    twoFactorEnabled: false,
  },
};

export function downloadCsvFile(
  filename: string,
  headers: string[],
  rows: (string | number | boolean | null | undefined)[][]
) {
  const esc = (v: unknown) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [headers.map(esc).join(","), ...rows.map((r) => r.map(esc).join(","))].join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadExcelFile(
  filename: string,
  headers: string[],
  rows: (string | number | boolean | null | undefined)[][]
) {
  const esc = (v: unknown) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  const table = `<table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"/></head><body>${table}</body></html>`;
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".xls") ? filename : `${filename}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}
