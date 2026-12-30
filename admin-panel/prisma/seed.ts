import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import { ACTIONS, MODULES, ROLE_PERMISSION_PRESETS } from "../src/lib/permissions";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function daysAgo(days: number, hour = 12): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, Math.floor(Math.random() * 55), 0, 0);
  return d;
}

async function main() {
  console.log("Seeding SkySource Enterprise Admin database...");

  // 1. Permissions
  const permMap = new Map<string, string>();
  for (const mod of MODULES) {
    for (const action of ACTIONS) {
      const key = `${mod}:${action}`;
      const p = await prisma.permission.upsert({
        where: { key },
        update: {},
        create: {
          key,
          module: mod,
          action,
          description: `Can ${action} ${mod}`,
        },
      });
      permMap.set(key, p.id);
    }
  }

  // 2. Roles
  const roleDefs = [
    { name: "Super Admin", slug: "super-admin", description: "Full unrestricted system access", isSystem: true },
    { name: "Manager", slug: "manager", description: "Operations management across orders, catalog, and marketing", isSystem: true },
    { name: "Product Manager", slug: "product-manager", description: "Manages products, categories, brands, and catalog", isSystem: true },
    { name: "Order Manager", slug: "order-manager", description: "Processes orders, shipments, returns, and payments", isSystem: true },
    { name: "Inventory Manager", slug: "inventory-manager", description: "Monitors stock levels and warehouse adjustments", isSystem: true },
    { name: "Customer Support Staff", slug: "support-staff", description: "Handles customer inquiries, returns, and reviews", isSystem: true },
  ];

  const roleMap = new Map<string, string>();
  for (const rd of roleDefs) {
    const role = await prisma.role.upsert({
      where: { slug: rd.slug },
      update: { name: rd.name, description: rd.description },
      create: rd,
    });
    roleMap.set(rd.slug, role.id);

    // Sync default permissions
    const preset = ROLE_PERMISSION_PRESETS[rd.slug] ?? [];
    const keys = preset.includes("*") ? Array.from(permMap.keys()) : preset;
    await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
    for (const k of keys) {
      const pid = permMap.get(k);
      if (pid) {
        await prisma.rolePermission.create({
          data: { roleId: role.id, permissionId: pid },
        });
      }
    }
  }

  // 3. Admins
  const superAdmin = await prisma.admin.upsert({
    where: { email: "admin@skysourcebd.com" },
    update: {},
    create: {
      name: "Arafat Islam Jim",
      email: "admin@skysourcebd.com",
      phone: "+880 1700-123456",
      passwordHash: hashPassword("Admin@12345"),
      roleId: roleMap.get("super-admin")!,
      status: "ACTIVE",
    },
  });

  await prisma.admin.upsert({
    where: { email: "manager@skysourcebd.com" },
    update: {},
    create: {
      name: "Nusrat Jahan",
      email: "manager@skysourcebd.com",
      phone: "+880 1711-223344",
      passwordHash: hashPassword("Manager@123"),
      roleId: roleMap.get("manager")!,
      status: "ACTIVE",
    },
  });

  // 4. Staff
  const staffCount = await prisma.staff.count();
  if (staffCount === 0) {
    await prisma.staff.createMany({
      data: [
        { name: "Kamrul Hasan", email: "kamrul@skysourcebd.com", phone: "+880 1712-100201", department: "Catalog", roleId: roleMap.get("product-manager")!, status: "ACTIVE", lastActive: daysAgo(0, 10) },
        { name: "Farhana Akter", email: "farhana@skysourcebd.com", phone: "+880 1712-100202", department: "Fulfillment", roleId: roleMap.get("order-manager")!, status: "ACTIVE", lastActive: daysAgo(0, 11) },
        { name: "Sajid Rahman", email: "sajid@skysourcebd.com", phone: "+880 1712-100203", department: "Warehouse", roleId: roleMap.get("inventory-manager")!, status: "ACTIVE", lastActive: daysAgo(1, 16) },
        { name: "Mehedi Karim", email: "mehedi@skysourcebd.com", phone: "+880 1712-100204", department: "Support", roleId: roleMap.get("support-staff")!, status: "ACTIVE", lastActive: daysAgo(0, 9) },
      ],
    });
  }

  // 5. Categories & Subcategories
  const categoryDefs = [
    { name: "Bag", slug: "bag", description: "Handbags, totes, crossbody purses, and backpacks", imageUrl: "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/1.webp" },
    { name: "Women Cloth", slug: "women-cloth", description: "Dresses, winter outerwear, suits, and casual wear", imageUrl: "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp" },
    { name: "T-Shirt", slug: "t-shirt", description: "Cotton T-shirts, raglan tees, and casual shirts", imageUrl: "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp" },
    { name: "Food", slug: "food", description: "Packaged groceries, honey, coffee, oil, rice, and drinks", imageUrl: "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp" },
    { name: "Skin Care Product", slug: "skin-care", description: "Body wash, moisturizing lotions, soaps, and beauty care", imageUrl: "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp" },
    { name: "Sunglass", slug: "sunglass", description: "UV400 polarized sunglasses and fashion eyewear", imageUrl: "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp" },
    { name: "Watch", slug: "watch", description: "Leather strap, steel, and minimalist quartz watches", imageUrl: "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp" },
  ];

  const catMap = new Map<string, string>();
  for (const cd of categoryDefs) {
    const c = await prisma.category.upsert({
      where: { slug: cd.slug },
      update: {},
      create: cd,
    });
    catMap.set(cd.slug, c.id);
  }

  // Subcategories
  await prisma.category.upsert({
    where: { slug: "handbags" },
    update: {},
    create: { name: "Handbags", slug: "handbags", parentId: catMap.get("bag"), description: "Structured totes and shoulder purses" },
  });
  await prisma.category.upsert({
    where: { slug: "backpacks" },
    update: {},
    create: { name: "Backpacks", slug: "backpacks", parentId: catMap.get("bag"), description: "Laptop and campus daypacks" },
  });

  // 6. Brands
  const brandDefs = [
    { name: "SkyLux", slug: "skylux", description: "Signature leather handbags and travel gear" },
    { name: "UrbanThread", slug: "urbanthread", description: "Contemporary mens & womens apparel" },
    { name: "PureHarvest", slug: "pureharvest", description: "Certified natural pantry & grocery foods" },
    { name: "AuraDerm", slug: "auraderm", description: "Daily botanical skin care & body essentials" },
    { name: "SolarVibe", slug: "solarvibe", description: "Polarized UV400 eyewear & shades" },
    { name: "ChronoCraft", slug: "chronocraft", description: "Precision quartz and steel wristwatches" },
  ];
  const brandMap = new Map<string, string>();
  for (const bd of brandDefs) {
    const b = await prisma.brand.upsert({ where: { slug: bd.slug }, update: {}, create: bd });
    brandMap.set(bd.slug, b.id);
  }

  // 7. Products, Images, Variants, Inventory
  const productDefs = [
    { name: "Structured Leather Tote Bag", sku: "BAG-1001", slug: "structured-leather-tote-bag", cat: "bag", sub: "Handbags", brand: "skylux", reg: 1450, disc: 1140, stock: 84, size: "28×12×21 cm", color: "Ocean Blue", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/1.webp" },
    { name: "Soft Leather Office Carryall", sku: "BAG-1002", slug: "soft-leather-office-carryall", cat: "bag", sub: "Handbags", brand: "skylux", reg: 1790, disc: 1480, stock: 42, size: "34×13×26 cm", color: "Caramel Brown", featured: false, best: true, img: "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp" },
    { name: "White Faux Leather Backpack", sku: "BAG-1003", slug: "white-faux-leather-backpack", cat: "bag", sub: "Backpacks", brand: "skylux", reg: 1550, disc: 1290, stock: 8, size: "15L", color: "Pure White", featured: true, best: false, img: "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp" },
    { name: "Executive Black Handbag Tote", sku: "BAG-1004", slug: "executive-black-handbag-tote", cat: "bag", sub: "Handbags", brand: "skylux", reg: 1620, disc: 1350, stock: 31, size: "32×13×24 cm", color: "Matte Black", featured: false, best: false, img: "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/1.webp" },
    { name: "Evening Pleated Maxi Dress", sku: "WCL-2001", slug: "evening-pleated-maxi-dress", cat: "women-cloth", sub: "Dresses", brand: "urbanthread", reg: 2100, disc: 1740, stock: 55, size: "S-XL", color: "Noir Black", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp" },
    { name: "Tailored Boutique Suit Set", sku: "WCL-2002", slug: "tailored-boutique-suit-set", cat: "women-cloth", sub: "Suits", brand: "urbanthread", reg: 2350, disc: 1960, stock: 6, size: "M-XL", color: "Red / Black", featured: true, best: false, img: "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/1.webp" },
    { name: "Printed Summer Midi Frock", sku: "WCL-2003", slug: "printed-summer-midi-frock", cat: "women-cloth", sub: "Frocks", brand: "urbanthread", reg: 890, disc: 740, stock: 95, size: "M-XL", color: "Sky Blue", featured: false, best: true, img: "https://cdn.dummyjson.com/product-images/tops/blue-frock/1.webp" },
    { name: "Heavyweight Printed Cotton T-Shirt", sku: "TSH-3001", slug: "heavyweight-printed-cotton-tshirt", cat: "t-shirt", sub: "Crew Neck", brand: "urbanthread", reg: 580, disc: 460, stock: 180, size: "M-XXL", color: "Jet Black", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp" },
    { name: "Short Sleeve Linen Blend Shirt", sku: "TSH-3002", slug: "short-sleeve-linen-blend-shirt", cat: "t-shirt", sub: "Short Sleeve", brand: "urbanthread", reg: 850, disc: 690, stock: 112, size: "M-XXL", color: "Sky Slate", featured: false, best: true, img: "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp" },
    { name: "Brushed Cotton Check Shirt", sku: "TSH-3003", slug: "brushed-cotton-check-shirt", cat: "t-shirt", sub: "Casual", brand: "urbanthread", reg: 980, disc: 780, stock: 0, size: "M-XXL", color: "Blue / Black", featured: false, best: false, img: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp" },
    { name: "Pure Multiflora Honey Jar 500g", sku: "FOD-4001", slug: "pure-multiflora-honey-jar", cat: "food", sub: "Pantry", brand: "pureharvest", reg: 780, disc: 680, stock: 64, size: "500g", color: "Golden", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp" },
    { name: "Classic Roasted Coffee Jar 200g", sku: "FOD-4002", slug: "classic-roasted-coffee-jar", cat: "food", sub: "Beverage", brand: "pureharvest", reg: 640, disc: 540, stock: 7, size: "200g", color: "Brown", featured: false, best: true, img: "https://cdn.dummyjson.com/product-images/groceries/nescafe-coffee/1.webp" },
    { name: "Shea Butter Body Wash 400ml", sku: "SKN-5001", slug: "shea-butter-body-wash", cat: "skin-care", sub: "Body Care", brand: "auraderm", reg: 690, disc: 590, stock: 140, size: "400ml", color: "Cream", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp" },
    { name: "Daily Moisture Face & Body Lotion", sku: "SKN-5002", slug: "daily-moisture-lotion", cat: "skin-care", sub: "Lotion", brand: "auraderm", reg: 540, disc: 460, stock: 9, size: "200ml", color: "Fresh White", featured: false, best: false, img: "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/1.webp" },
    { name: "UV400 Polarized Square Sunglass", sku: "SUN-6001", slug: "uv400-polarized-square-sunglass", cat: "sunglass", sub: "Polarized", brand: "solarvibe", reg: 460, disc: 340, stock: 165, size: "Free Size", color: "Matte Black", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp" },
    { name: "Brown Leather Strap Quartz Watch", sku: "WCH-7001", slug: "brown-leather-strap-quartz-watch", cat: "watch", sub: "Analog", brand: "chronocraft", reg: 1750, disc: 1450, stock: 29, size: "40mm", color: "Espresso Brown", featured: true, best: true, img: "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp" },
  ];

  const createdProducts: { id: string; name: string; sku: string; price: number }[] = [];
  for (const pd of productDefs) {
    const existing = await prisma.product.findUnique({ where: { sku: pd.sku } });
    if (existing) {
      createdProducts.push({ id: existing.id, name: existing.name, sku: existing.sku, price: existing.discountPrice ?? existing.regularPrice });
      continue;
    }
    const prod = await prisma.product.create({
      data: {
        name: pd.name,
        slug: pd.slug,
        sku: pd.sku,
        description: `Verified wholesale ${pd.name} stocked at our Dhaka Central Hub with consistent quality inspection and export-ready packaging.`,
        categoryId: catMap.get(pd.cat)!,
        subcategory: pd.sub,
        brandId: brandMap.get(pd.brand)!,
        regularPrice: pd.reg,
        discountPrice: pd.disc,
        stockQty: pd.stock,
        lowStockLevel: 10,
        size: pd.size,
        color: pd.color,
        isFeatured: pd.featured,
        isBestSeller: pd.best,
        isNewArrival: pd.stock > 100,
        isFlashSale: pd.disc < pd.reg * 0.85,
        status: pd.stock === 0 ? "OUT_OF_STOCK" : "ACTIVE",
        images: { create: [{ url: pd.img, alt: pd.name, isPrimary: true, sortOrder: 0 }] },
        variants: {
          create: [
            { sku: `${pd.sku}-STD`, size: pd.size, color: pd.color, price: pd.disc, stockQty: pd.stock },
          ],
        },
        inventory: {
          create: {
            sku: pd.sku,
            availableQty: pd.stock,
            reservedQty: Math.min(3, Math.floor(pd.stock / 5)),
            reorderLevel: 10,
            warehouse: "Dhaka Central Hub",
            lastRestocked: daysAgo(Math.floor(Math.random() * 14)),
          },
        },
      },
    });
    await prisma.stockHistory.create({
      data: {
        productId: prod.id,
        adminId: superAdmin.id,
        changeType: "RESTOCK",
        quantityDiff: pd.stock,
        previousQty: 0,
        newQty: pd.stock,
        reason: "Initial inventory import",
        reference: "PO-INIT-2025",
        createdAt: daysAgo(20),
      },
    });
    createdProducts.push({ id: prod.id, name: prod.name, sku: prod.sku, price: pd.disc });
  }

  // 8. Shipping Zones
  const zoneDhaka = await prisma.shippingZone.upsert({
    where: { name: "Dhaka Metro" },
    update: {},
    create: { name: "Dhaka Metro", region: "Dhaka Division", insideCityCharge: 70, outsideCityCharge: 130, freeShippingMin: 5000, partnerName: "Pathao Courier", estimatedDays: "1-2 Business Days", status: "ACTIVE" },
  });
  await prisma.shippingZone.upsert({
    where: { name: "Chattogram & Sylhet" },
    update: {},
    create: { name: "Chattogram & Sylhet", region: "East Region", insideCityCharge: 100, outsideCityCharge: 150, freeShippingMin: 8000, partnerName: "Steadfast Express", estimatedDays: "2-4 Business Days", status: "ACTIVE" },
  });
  await prisma.shippingZone.upsert({
    where: { name: "Nationwide Rural" },
    update: {},
    create: { name: "Nationwide Rural", region: "All 64 Districts", insideCityCharge: 120, outsideCityCharge: 160, freeShippingMin: 10000, partnerName: "RedX Logistics", estimatedDays: "3-5 Business Days", status: "ACTIVE" },
  });

  // 9. Coupons
  const c1 = await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: { code: "WELCOME10", description: "10% off first wholesale order", discountType: "PERCENTAGE", discountValue: 10, minOrderAmount: 1500, maxDiscount: 1000, usageLimit: 500, usedCount: 42, expiresAt: daysAgo(-90), status: "ACTIVE" },
  });
  await prisma.coupon.upsert({
    where: { code: "BULK500" },
    update: {},
    create: { code: "BULK500", description: "Flat ৳500 off orders over ৳5,000", discountType: "FIXED", discountValue: 500, minOrderAmount: 5000, maxDiscount: 500, usageLimit: 200, usedCount: 19, expiresAt: daysAgo(-60), status: "ACTIVE" },
  });
  await prisma.coupon.upsert({
    where: { code: "WINTER20" },
    update: {},
    create: { code: "WINTER20", description: "Expired seasonal campaign", discountType: "PERCENTAGE", discountValue: 20, minOrderAmount: 3000, maxDiscount: 1500, usageLimit: 100, usedCount: 100, expiresAt: daysAgo(15), status: "INACTIVE" },
  });

  // 10. Customers & Addresses
  const customerDefs = [
    { name: "Tanvir Ahmed", email: "tanvir@dhakaretail.com", phone: "+880 1711-234567", city: "Dhaka", district: "Dhaka", street: "House 14, Road 7, Dhanmondi" },
    { name: "Sadia Afrin", email: "sadia@stylebd.com", phone: "+880 1712-987654", city: "Dhaka", district: "Dhaka", street: "Sector 11, Road 4, Uttara" },
    { name: "Rafiqul Islam", email: "rafiq@ctgtraders.com", phone: "+880 1819-334455", city: "Chattogram", district: "Chattogram", street: "Agrabad Commercial Area" },
    { name: "Mitu Chowdhury", email: "mitu@sylhetboutique.com", phone: "+880 1715-556677", city: "Sylhet", district: "Sylhet", street: "Zindabazar Main Road" },
    { name: "Ariful Haque", email: "ariful@gazipurshop.com", phone: "+880 1911-889900", city: "Gazipur", district: "Gazipur", street: "Tongi Station Road" },
    { name: "Nadia Sultana", email: "nadia@mirpurfashion.com", phone: "+880 1612-445566", city: "Dhaka", district: "Dhaka", street: "Mirpur 10 Roundabout" },
    { name: "Imran Hossain", email: "imran@khulnamart.com", phone: "+880 1718-778899", city: "Khulna", district: "Khulna", street: "KDA Avenue, Shop 12" },
    { name: "Tania Akter", email: "tania@rajshahistore.com", phone: "+880 1720-667788", city: "Rajshahi", district: "Rajshahi", street: "Shaheb Bazar Zero Point" },
    { name: "Shakil Mahmud", email: "shakil@boguramall.com", phone: "+880 1716-332211", city: "Bogura", district: "Bogura", street: "Satmatha Market" },
    { name: "Fariha Islam", email: "fariha@narayanganj.com", phone: "+880 1719-998877", city: "Narayanganj", district: "Narayanganj", street: "Chashara Main Street" },
  ];

  const customers: { id: string; addressId: string; name: string }[] = [];
  for (let i = 0; i < customerDefs.length; i++) {
    const cd = customerDefs[i];
    let cust = await prisma.customer.findUnique({ where: { email: cd.email }, include: { addresses: true } });
    if (!cust) {
      cust = await prisma.customer.create({
        data: {
          name: cd.name,
          email: cd.email,
          phone: cd.phone,
          status: i === 8 ? "BLOCKED" : "ACTIVE",
          createdAt: daysAgo(35 - i * 3),
          addresses: {
            create: {
              label: "Shop",
              recipient: cd.name,
              phone: cd.phone,
              street: cd.street,
              city: cd.city,
              district: cd.district,
              isDefault: true,
            },
          },
        },
        include: { addresses: true },
      });
    }
    customers.push({ id: cust.id, addressId: cust.addresses[0]?.id ?? "", name: cust.name });
  }

  // 11. Orders, Order Items, Payments, Transactions, Returns, Refunds
  const existingOrders = await prisma.order.count();
  if (existingOrders === 0) {
    const statuses = [
      "DELIVERED", "DELIVERED", "DELIVERED", "DELIVERED", "DELIVERED", "DELIVERED",
      "DELIVERED", "DELIVERED", "SHIPPED", "OUT_FOR_DELIVERY", "PROCESSING", "CONFIRMED",
      "PENDING", "PENDING", "NEW", "NEW", "CANCELLED", "RETURN_REQUESTED",
      "DELIVERED", "DELIVERED", "CONFIRMED", "PENDING", "DELIVERED", "CANCELLED",
    ];
    const methods = ["BKASH", "NAGAD", "CARD", "COD", "BANK"];
    let firstDeliveredOrderId = "";
    let firstReturnOrderId = "";
    let firstReturnCustomerId = "";

    for (let i = 0; i < statuses.length; i++) {
      const cust = customers[i % customers.length];
      const p1 = createdProducts[i % createdProducts.length];
      const p2 = createdProducts[(i + 5) % createdProducts.length];
      const qty1 = (i % 4) + 2;
      const qty2 = (i % 2) + 1;
      const subtotal = p1.price * qty1 + p2.price * qty2;
      const discount = i % 5 === 0 ? Math.round(subtotal * 0.1) : 0;
      const shipping = subtotal >= 5000 ? 0 : 120;
      const total = subtotal - discount + shipping;
      const status = statuses[i];
      const method = methods[i % methods.length];
      const payStatus =
        status === "DELIVERED" || status === "SHIPPED" || status === "OUT_FOR_DELIVERY"
          ? "PAID"
          : status === "CANCELLED"
          ? "FAILED"
          : method === "COD"
          ? "PENDING"
          : i % 2 === 0
          ? "PAID"
          : "PENDING";
      const createdAt = daysAgo(i === 0 ? 0 : i === 1 ? 0 : i === 2 ? 1 : Math.min(34, Math.floor(i * 1.45)), 9 + (i % 10));

      const order = await prisma.order.create({
        data: {
          orderNumber: `ORD-2026-${1001 + i}`,
          customerId: cust.id,
          addressId: cust.addressId || null,
          shippingZoneId: zoneDhaka.id,
          couponId: i % 5 === 0 ? c1.id : null,
          subtotal,
          discountAmount: discount,
          shippingCharge: shipping,
          totalAmount: total,
          status,
          paymentStatus: payStatus,
          paymentMethod: method,
          deliveryPartner: ["SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(status) ? "Pathao Courier" : null,
          trackingNumber: ["SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(status) ? `PTH-${88001 + i}` : null,
          estimatedDelivery: daysAgo(-3),
          internalNotes: status === "PENDING" ? "Awaiting confirmation call." : null,
          createdAt,
          items: {
            create: [
              { productId: p1.id, productName: p1.name, sku: p1.sku, unitPrice: p1.price, quantity: qty1, lineTotal: p1.price * qty1 },
              { productId: p2.id, productName: p2.name, sku: p2.sku, unitPrice: p2.price, quantity: qty2, lineTotal: p2.price * qty2 },
            ],
          },
          payments: {
            create: {
              method,
              amount: total,
              currency: "BDT",
              status: payStatus === "PAID" ? "SUCCESS" : payStatus === "FAILED" ? "FAILED" : "PENDING",
              gatewayRef: `GW-${202600 + i}`,
              paidAt: payStatus === "PAID" ? createdAt : null,
              createdAt,
              transactions: {
                create: {
                  txRef: `TXN-${2026000 + i}`,
                  type: "PAYMENT",
                  amount: total,
                  status: payStatus === "PAID" ? "SUCCESS" : payStatus === "FAILED" ? "FAILED" : "PENDING",
                  gateway: method,
                  createdAt,
                },
              },
            },
          },
        },
      });

      if (status === "DELIVERED" && !firstDeliveredOrderId) firstDeliveredOrderId = order.id;
      if (status === "RETURN_REQUESTED") {
        firstReturnOrderId = order.id;
        firstReturnCustomerId = cust.id;
      }
    }

    // Return & Refund records
    if (firstReturnOrderId && firstReturnCustomerId) {
      const ret = await prisma.returnRequest.create({
        data: {
          orderId: firstReturnOrderId,
          customerId: firstReturnCustomerId,
          reason: "Damaged Packaging",
          details: "One unit arrived with a cracked box during transit.",
          status: "REQUESTED",
        },
      });
      await prisma.refund.create({
        data: {
          orderId: firstReturnOrderId,
          returnRequestId: ret.id,
          amount: 1140,
          method: "BKASH",
          status: "PENDING",
          reason: "Partial refund for damaged item",
        },
      });
    }
    if (firstDeliveredOrderId) {
      await prisma.refund.create({
        data: {
          orderId: firstDeliveredOrderId,
          amount: 460,
          method: "ORIGINAL",
          status: "PROCESSED",
          reason: "Price adjustment approved",
          processedAt: daysAgo(2),
        },
      });
    }
  }

  // 12. Reviews
  const reviewCount = await prisma.review.count();
  if (reviewCount === 0) {
    await prisma.review.createMany({
      data: [
        { productId: createdProducts[0].id, customerId: customers[0].id, rating: 5, title: "Superb stitching", comment: "Customers loved the structured feel and zippers.", status: "APPROVED", adminReply: "Thank you for your wholesale feedback!", repliedAt: daysAgo(1) },
        { productId: createdProducts[7].id, customerId: customers[1].id, rating: 5, title: "Heavy GSM cotton", comment: "Very comfortable fabric quality for the price.", status: "PENDING" },
        { productId: createdProducts[14].id, customerId: customers[2].id, rating: 4, title: "Good polarization", comment: "Solid hinge build and sleek matte frame.", status: "PENDING" },
        { productId: createdProducts[10].id, customerId: customers[3].id, rating: 2, title: "Buy cheap links spam", comment: "Visit randomspam.example for free promo!", status: "HIDDEN" },
      ],
    });
  }

  // 13. Banners & Content Blocks
  const bannerCount = await prisma.banner.count();
  if (bannerCount === 0) {
    await prisma.banner.createMany({
      data: [
        { title: "Winter Fashion Wholesale", subtitle: "Up to 25% bulk margin on coats & dresses", type: "HERO", imageUrl: "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp", linkUrl: "/women-cloth", sortOrder: 1, status: "ACTIVE" },
        { title: "T-Shirt Mega Restock", subtitle: "210 GSM combed cotton tees ready to ship", type: "PROMO", imageUrl: "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp", linkUrl: "/t-shirt", sortOrder: 2, status: "ACTIVE" },
        { title: "Skin Care Direct Import", subtitle: "Verified factory moisturizing care essentials", type: "PROMO", imageUrl: "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp", linkUrl: "/skin-care", sortOrder: 3, status: "ACTIVE" },
      ],
    });
  }

  const contentDefaults = [
    { key: "about_us", title: "About Us Content", body: "SkySource BD connects Bangladeshi resellers and small business owners directly with verified manufacturers across China." },
    { key: "contact_info", title: "Contact Information", body: "Uttara Sector 4, Dhaka-1230, Bangladesh | +880 1700-123456 | support@skysourcebd.com" },
    { key: "faq", title: "FAQ Content", body: "Q: What is MOQ?\nA: Minimum Order Quantity varies per product and is enforced at checkout.\n\nQ: How long does shipping take?\nA: 1–2 days inside Dhaka, 2–5 days nationwide." },
    { key: "footer_content", title: "Footer Content", body: "One Stop Global Sourcing Solution In Bangladesh. © 2026 SkySource BD." },
    { key: "social_links", title: "Social Media Links", body: JSON.stringify({ facebook: "https://facebook.com/skysourcebd", linkedin: "https://linkedin.com/company/skysourcebd", instagram: "https://instagram.com/skysourcebd" }) },
  ];
  for (const cb of contentDefaults) {
    await prisma.contentBlock.upsert({ where: { key: cb.key }, update: {}, create: cb });
  }

  // 14. Campaigns & Newsletter
  if ((await prisma.campaign.count()) === 0) {
    await prisma.campaign.createMany({
      data: [
        { name: "Year-End Flash Sale", type: "FLASH_SALE", discountLabel: "Up to 20% Off", startDate: daysAgo(2), endDate: daysAgo(-5), budget: 50000, conversions: 128, status: "ACTIVE" },
        { name: "Wholesale T-Shirt Bundle", type: "DISCOUNT", discountLabel: "Flat ৳500 Off", startDate: daysAgo(10), endDate: daysAgo(-20), budget: 35000, conversions: 64, status: "ACTIVE" },
        { name: "Eid Pre-Booking Teaser", type: "PROMO", discountLabel: "Early Access", startDate: daysAgo(-15), endDate: daysAgo(-45), budget: 80000, conversions: 0, status: "SCHEDULED" },
      ],
    });
  }
  if ((await prisma.newsletterSubscriber.count()) === 0) {
    await prisma.newsletterSubscriber.createMany({
      data: [
        { email: "buyer1@dhakastore.com", name: "Rashedul Islam", status: "SUBSCRIBED" },
        { email: "buyer2@ctghub.com", name: "Tasnim Ara", status: "SUBSCRIBED" },
        { email: "buyer3@sylhetshop.com", name: "Fahim Hasan", status: "SUBSCRIBED" },
        { email: "buyer4@khulnaretail.com", name: "Sumaiya Akter", status: "UNSUBSCRIBED" },
      ],
    });
  }

  // 15. Notifications
  if ((await prisma.notification.count()) === 0) {
    await prisma.notification.createMany({
      data: [
        { type: "ORDER", title: "New Order Received", message: "ORD-2026-1015 placed for ৳ 4,260 via bKash.", link: "/orders", isRead: false, createdAt: daysAgo(0, 11) },
        { type: "STOCK", title: "Out of Stock Alert", message: "Brushed Cotton Check Shirt (TSH-3003) reached 0 stock.", link: "/inventory", isRead: false, createdAt: daysAgo(0, 9) },
        { type: "STOCK", title: "Low Stock Alert", message: "White Faux Leather Backpack (BAG-1003) has only 8 units left.", link: "/inventory", isRead: false, createdAt: daysAgo(0, 8) },
        { type: "RETURN", title: "Return Request Pending", message: "Customer requested return for damaged packaging.", link: "/returns", isRead: false, createdAt: daysAgo(1, 14) },
        { type: "PAYMENT", title: "Payment Confirmed", message: "TXN-2026000 confirmed for ORD-2026-1001.", link: "/payments", isRead: true, createdAt: daysAgo(2, 12) },
        { type: "CUSTOMER", title: "New Customer Registered", message: "Fariha Islam joined from Narayanganj.", link: "/customers", isRead: true, createdAt: daysAgo(3, 15) },
      ],
    });
  }

  // 16. Settings
  const defaultSettings = [
    { key: "site_name", group: "general", value: "SkySource BD" },
    { key: "contact_email", group: "general", value: "support@skysourcebd.com" },
    { key: "contact_phone", group: "general", value: "+880 1700-123456" },
    { key: "business_address", group: "general", value: "House 24, Road 11, Sector 4, Uttara, Dhaka-1230" },
    { key: "currency", group: "payment", value: "BDT" },
    { key: "currency_symbol", group: "payment", value: "৳" },
    { key: "cod_enabled", group: "payment", value: "true" },
    { key: "bkash_enabled", group: "payment", value: "true" },
    { key: "nagad_enabled", group: "payment", value: "true" },
    { key: "default_inside_city", group: "shipping", value: "70" },
    { key: "default_outside_city", group: "shipping", value: "130" },
    { key: "free_shipping_threshold", group: "shipping", value: "5000" },
    { key: "maintenance_mode", group: "system", value: "false" },
    { key: "timezone", group: "system", value: "Asia/Dhaka" },
    { key: "language", group: "system", value: "en" },
  ];
  for (const s of defaultSettings) {
    await prisma.setting.upsert({ where: { key: s.key }, update: {}, create: s });
  }

  // 17. Initial activity log
  if ((await prisma.activityLog.count()) === 0) {
    await prisma.activityLog.createMany({
      data: [
        { adminId: superAdmin.id, action: "SEED", module: "system", details: "Initialized relational database with enterprise seed data", ipAddress: "127.0.0.1" },
        { adminId: superAdmin.id, action: "CREATE", module: "products", details: "Imported 16 verified wholesale catalog items", ipAddress: "127.0.0.1" },
      ],
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
