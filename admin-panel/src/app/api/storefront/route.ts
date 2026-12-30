import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createNotification } from "@/lib/audit";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

function absoluteAssetUrl(url: string | null | undefined, origin: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  return `${origin}${url.startsWith("/") ? "" : "/"}${url}`;
}

export async function GET(req: Request) {
  const origin = new URL(req.url).origin;

  const [categories, brands, products, banners, blocks, settings] = await Promise.all([
    prisma.category.findMany({
      where: { status: "ACTIVE", parentId: null },
      orderBy: { createdAt: "asc" },
    }),
    prisma.brand.findMany({ where: { status: "ACTIVE" }, orderBy: { name: "asc" } }),
    prisma.product.findMany({
      where: { status: { in: ["ACTIVE", "OUT_OF_STOCK"] } },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        brand: { select: { id: true, name: true } },
        images: { orderBy: { sortOrder: "asc" } },
      },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.banner.findMany({
      where: { status: "ACTIVE" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
    prisma.contentBlock.findMany(),
    prisma.setting.findMany(),
  ]);

  const mappedCategories = categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    description: c.description || `Wholesale ${c.name} sourced directly from verified suppliers.`,
    imageUrl: absoluteAssetUrl(c.imageUrl, origin),
  }));

  const mappedProducts = products.map((p) => {
    const imgUrls = p.images.map((i) => absoluteAssetUrl(i.url, origin)).filter(Boolean);
    const primaryImg = imgUrls[0] || "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp";
    const categorySlug = p.category?.slug || "watch";
    const displayPrice = p.discountPrice != null && p.discountPrice > 0 ? p.discountPrice : p.regularPrice;

    return {
      id: p.id,
      sku: p.sku,
      slug: p.slug,
      title: p.name,
      category: categorySlug,
      price: displayPrice,
      regularPrice: p.regularPrice,
      stockQty: p.stockQty,
      status: p.status,
      moq: 1,
      weightKg: 0.5,
      image: primaryImg,
      images: imgUrls.length > 0 ? imgUrls : [primaryImg],
      colors: [{ name: p.color || "Standard", hex: "#0E6B7E" }],
      description: p.description || `${p.name} — available from our Dhaka hub.`,
      specs: {
        SKU: p.sku,
        Brand: p.brand?.name || "SkySource Verified",
        Size: p.size || "Standard",
        Color: p.color || "Assorted",
        Stock: `${p.stockQty} units`,
      },
      supplierOrigin: p.brand?.name ? `${p.brand.name} · Verified` : "Dhaka Central Hub",
      keywords: [
        p.name.toLowerCase(),
        p.sku.toLowerCase(),
        categorySlug.replace(/-/g, " "),
        p.subcategory?.toLowerCase() || "",
        p.brand?.name.toLowerCase() || "",
      ].filter(Boolean),
    };
  });

  const mappedBanners = banners.map((b, idx) => ({
    id: b.id,
    eyebrow: b.type === "HERO" ? "Featured Wholesale Collection" : "Limited Offer",
    title: b.title,
    subtitle: b.subtitle || "Sourced directly for Bangladeshi resellers.",
    ctaLabel: "Shop Now",
    ctaHref: b.linkUrl?.startsWith("/shop/") ? b.linkUrl : b.linkUrl ? `/shop${b.linkUrl.startsWith("/") ? b.linkUrl : `/${b.linkUrl}`}` : "/",
    image: absoluteAssetUrl(b.imageUrl, origin),
    bgClass: idx % 2 === 0 ? "from-[#0A4F5E] via-[#0E6B7E] to-[#117D92]" : "from-[#DDF3F7] via-[#EDF8FA] to-[#FFFFFF]",
    theme: idx % 2 === 0 ? "dark" : "light",
  }));

  const settingsMap: Record<string, string> = {};
  for (const s of settings) settingsMap[s.key] = s.value;

  const blocksMap: Record<string, { title: string; body: string }> = {};
  for (const b of blocks) blocksMap[b.key] = { title: b.title, body: b.body };

  return NextResponse.json(
    {
      syncedAt: new Date().toISOString(),
      categories: mappedCategories,
      brands,
      products: mappedProducts,
      banners: mappedBanners,
      contentBlocks: blocksMap,
      settings: settingsMap,
    },
    { headers: CORS_HEADERS }
  );
}

// Allow customer checkout on localhost:3000 to create real orders inside the Admin Panel DB
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customer, paymentMethod, items, shippingCharge = 0 } = body;
    if (!customer?.name || !customer?.phone || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Invalid order payload" }, { status: 400, headers: CORS_HEADERS });
    }

    const email = (customer.email || `${String(customer.phone).replace(/\D/g, "")}@buyer.skysourcebd.com`).toLowerCase();
    let dbCustomer = await prisma.customer.findUnique({ where: { email } });
    if (!dbCustomer) {
      dbCustomer = await prisma.customer.create({
        data: {
          name: String(customer.name),
          email,
          phone: String(customer.phone),
          status: "ACTIVE",
        },
      });
    }

    const addr = await prisma.address.create({
      data: {
        customerId: dbCustomer.id,
        label: "Delivery",
        recipient: String(customer.name),
        phone: String(customer.phone),
        street: String(customer.address || "Dhaka"),
        area: customer.area ? String(customer.area) : null,
        city: String(customer.district || "Dhaka"),
        district: String(customer.district || "Dhaka"),
        isDefault: true,
      },
    });

    const subtotal = items.reduce((s: number, it: { unitPrice: number; quantity: number }) => s + Number(it.unitPrice) * Number(it.quantity), 0);
    const totalAmount = subtotal + Number(shippingCharge || 0);
    const orderNumber = `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const methodMap: Record<string, string> = { bKash: "BKASH", Nagad: "NAGAD", "Bank Transfer": "BANK" };

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerId: dbCustomer.id,
        addressId: addr.id,
        subtotal,
        discountAmount: 0,
        shippingCharge: Number(shippingCharge || 0),
        totalAmount,
        status: "NEW",
        paymentStatus: "PENDING",
        paymentMethod: methodMap[paymentMethod] || "COD",
        internalNotes: customer.note ? String(customer.note) : null,
        items: {
          create: items.map((it: { productId?: string; title: string; sku?: string; unitPrice: number; quantity: number; color?: string }) => ({
            productId: null,
            productName: String(it.title),
            sku: String(it.sku || it.productId || "ITEM"),
            unitPrice: Number(it.unitPrice),
            quantity: Number(it.quantity),
            variantInfo: it.color ? String(it.color) : null,
            lineTotal: Number(it.unitPrice) * Number(it.quantity),
          })),
        },
        payments: {
          create: {
            method: methodMap[paymentMethod] || "COD",
            amount: totalAmount,
            currency: "BDT",
            status: "PENDING",
          },
        },
      },
    });

    await createNotification({
      type: "ORDER",
      title: `New Storefront Order ${orderNumber}`,
      message: `${customer.name} placed an order totaling ৳ ${Math.round(totalAmount).toLocaleString()}.`,
      link: "/orders",
    });

    return NextResponse.json({ ok: true, orderNumber: order.orderNumber, id: order.id }, { status: 201, headers: CORS_HEADERS });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Order sync failed" },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
