import type { CategorySlug, Product } from "@/lib/types";
import { assetPath } from "@/lib/assetPath";

const dj = (path: string) => `https://cdn.dummyjson.com/product-images/${path}`;

export const PRODUCTS: Product[] = [
  // ===================== BAGS (7) =====================
  {
    id: "bag-01",
    slug: "luxury-structured-blue-tote-handbag",
    title: "Luxury Structured Faux Leather Women's Tote Handbag Wholesale Crossbody Strap",
    category: "bags",
    price: 1139.67,
    moq: 3,
    weightKg: 0.7,
    image: dj("womens-bags/blue-women's-handbag/1.webp"),
    images: [
      dj("womens-bags/blue-women's-handbag/1.webp"),
      dj("womens-bags/blue-women's-handbag/2.webp"),
      dj("womens-bags/blue-women's-handbag/3.webp"),
    ],
    colors: [
      { name: "Ocean Blue", hex: "#2A5B84" },
      { name: "Classic Black", hex: "#1C1F24" },
      { name: "Warm Tan", hex: "#B57B4C" },
      { name: "Pearl Cream", hex: "#EDE6DC" },
    ],
    description:
      "Direct Guangzhou factory women's structured tote handbag crafted from soft pebble-grain PU leather with reinforced stitching, gold-tone hardware, and detachable adjustable crossbody strap. Ideal for retail boutiques, Facebook commerce sellers, and gift shops across Bangladesh.",
    specs: {
      Material: "Premium PU Leather",
      Dimensions: "28 × 12 × 21 cm",
      Closure: "Zipper & Magnetic Flap",
      Lining: "Durable Polyester Twill",
      Packaging: "Dust Bag + Export Carton",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "bag-02",
    slug: "heshe-leather-shoulder-bag-bulk",
    title: "Classic Soft Leather Women's Shoulder Tote Bag Multi-Pocket Office Carryall",
    category: "bags",
    price: 1480,
    moq: 2,
    weightKg: 0.85,
    image: dj("womens-bags/heshe-women's-leather-bag/1.webp"),
    images: [
      dj("womens-bags/heshe-women's-leather-bag/1.webp"),
      dj("womens-bags/heshe-women's-leather-bag/2.webp"),
      dj("womens-bags/heshe-women's-leather-bag/3.webp"),
    ],
    colors: [
      { name: "Caramel Brown", hex: "#8B5A2B" },
      { name: "Charcoal Black", hex: "#22252A" },
      { name: "Deep Teal", hex: "#0E6B7E" },
    ],
    description:
      "Roomy everyday office shoulder bag with padded interior divider, zip security compartment, and wide ergonomic handle. Consistently top-selling wholesale silhouette for urban Dhaka shoppers.",
    specs: {
      Material: "Top-Layer Split PU",
      Dimensions: "34 × 13 × 26 cm",
      Closure: "Top Smooth Zipper",
      Strap: "Dual Shoulder + Detachable Long Strap",
      Packaging: "Individual Polybag + Shape Filler",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "bag-03",
    slug: "designer-style-structured-mini-bag",
    title: "Boutique Designer-Style Quilted Structured Mini Handbag Chain Shoulder Strap",
    category: "bags",
    price: 1620,
    moq: 2,
    weightKg: 0.65,
    image: dj("womens-bags/prada-women-bag/1.webp"),
    images: [
      dj("womens-bags/prada-women-bag/1.webp"),
      dj("womens-bags/prada-women-bag/2.webp"),
      dj("womens-bags/prada-women-bag/3.webp"),
    ],
    colors: [
      { name: "Jet Black", hex: "#141619" },
      { name: "Burgundy Red", hex: "#7A1F2B" },
      { name: "Ivory White", hex: "#F3EFE9" },
    ],
    description:
      "Elegant semi-formal structured mini handbag featuring clean geometric panels, anti-tarnish alloy clasp, and sturdy bottom feet. Ships individually boxed to prevent creasing during air freight.",
    specs: {
      Material: "Smooth Saffiano PU",
      Dimensions: "24 × 10 × 18 cm",
      Closure: "Turn-Lock Flap",
      Hardware: "Anti-Rust Gold Alloy",
      Packaging: "Non-Woven Dust Bag",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "bag-04",
    slug: "minimalist-white-faux-leather-backpack",
    title: "Minimalist Women's Faux Leather Travel Backpack Anti-Theft Campus Daypack",
    category: "bags",
    price: 1290,
    moq: 3,
    weightKg: 0.78,
    image: dj("womens-bags/white-faux-leather-backpack/1.webp"),
    images: [
      dj("womens-bags/white-faux-leather-backpack/1.webp"),
      dj("womens-bags/white-faux-leather-backpack/2.webp"),
      dj("womens-bags/white-faux-leather-backpack/3.webp"),
    ],
    colors: [
      { name: "Pure White", hex: "#F4F4F2" },
      { name: "Stone Gray", hex: "#8B939C" },
      { name: "Dusty Rose", hex: "#C89FA3" },
    ],
    description:
      "Water-resistant faux leather compact backpack tailored for university students, commuters, and light travel. Features rear hidden anti-theft zip pocket and dual side bottle slots.",
    specs: {
      Material: "Waterproof Faux Leather",
      Dimensions: "27 × 14 × 33 cm",
      Capacity: "15L",
      Features: "Anti-Theft Back Pocket",
      Packaging: "Export Polybag",
    },
    supplierOrigin: "Baoding, China",
  },
  {
    id: "bag-05",
    slug: "classic-black-women-handbag",
    title: "Executive Black Structured Leather Handbag Work Tote With Pouch Insert",
    category: "bags",
    price: 1350,
    moq: 3,
    weightKg: 0.8,
    image: dj("womens-bags/women-handbag-black/1.webp"),
    images: [
      dj("womens-bags/women-handbag-black/1.webp"),
      dj("womens-bags/women-handbag-black/2.webp"),
      dj("womens-bags/women-handbag-black/3.webp"),
    ],
    colors: [
      { name: "Matte Black", hex: "#1B1E23" },
      { name: "Dark Coffee", hex: "#4B3629" },
      { name: "Navy Slate", hex: "#233952" },
    ],
    description:
      "Timeless matte-black work handbag designed to accommodate a tablet, notebook, and daily essentials effortlessly. High repeat-order item for retail stores and corporate gift resellers.",
    specs: {
      Material: "Microfiber PU Leather",
      Dimensions: "32 × 13 × 24 cm",
      Closure: "Center Zip Divider",
      Bonus: "Includes Matching Inner Pouch",
      Packaging: "Dust Bag + Protective Paper",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "bag-06",
    slug: "canvas-laptop-foldsack-backpack-15",
    title: "Unisex Foldsack Canvas Laptop Backpack 15.6 Inch School & Travel Rucksack",
    category: "bags",
    price: 1180,
    moq: 4,
    weightKg: 0.62,
    image: assetPath("/images/products/fs-backpack.png"),
    images: [assetPath("/images/products/fs-backpack.png")],
    colors: [
      { name: "Slate Navy", hex: "#2D3E50" },
      { name: "Forest Olive", hex: "#4B5D43" },
      { name: "Charcoal", hex: "#303338" },
    ],
    description:
      "Heavy-duty woven canvas rucksack with padded 15-inch laptop sleeve, twin front utility straps, and breathable padded shoulder harness. Very strong margins for student-focused online stores.",
    specs: {
      Material: "600D Water-Repellent Canvas",
      LaptopFit: "Up to 15.6 Inch",
      Dimensions: "30 × 15 × 42 cm",
      Closure: "Buckle Flap + Zip Main",
      Packaging: "Flat-Pack Bulk Carton",
    },
    supplierOrigin: "Quanzhou, China",
  },
  {
    id: "bag-07",
    slug: "korean-style-everyday-shoulder-tote",
    title: "Korean Fashion Minimalist Everyday Crossbody Tote Bag Wholesale Assorted",
    category: "bags",
    price: 940,
    moq: 5,
    weightKg: 0.48,
    image: dj("womens-bags/blue-women's-handbag/2.webp"),
    images: [
      dj("womens-bags/blue-women's-handbag/2.webp"),
      dj("womens-bags/heshe-women's-leather-bag/2.webp"),
    ],
    colors: [
      { name: "Sky Blue", hex: "#4C87B5" },
      { name: "Cream Beige", hex: "#DFD3C3" },
      { name: "Mocha", hex: "#6F4E37" },
    ],
    description:
      "Lightweight Korean-trend shoulder tote featuring clean silhouette and soft-touch finish. Low shipping weight makes it an ideal fast-mover via Air Cargo.",
    specs: {
      Material: "Soft Grain PU",
      Dimensions: "26 × 10 × 20 cm",
      WeightClass: "Ultra-Light",
      Closure: "Snap & Zip",
      Packaging: "Individual Opp Bag",
    },
    supplierOrigin: "Yiwu, China",
  },

  // ===================== JEWELRY (7) =====================
  {
    id: "jewel-01",
    slug: "green-crystal-drop-earrings-bulk",
    title: "Emerald Green Crystal Drop Statement Earrings Gold Plated Alloy Party Wear",
    category: "jewelry",
    price: 265,
    moq: 10,
    weightKg: 0.08,
    image: dj("womens-jewellery/green-crystal-earring/1.webp"),
    images: [
      dj("womens-jewellery/green-crystal-earring/1.webp"),
      dj("womens-jewellery/green-crystal-earring/2.webp"),
      dj("womens-jewellery/green-crystal-earring/3.webp"),
    ],
    colors: [
      { name: "Emerald Gold", hex: "#1B7A5C" },
      { name: "Ruby Gold", hex: "#A62639" },
      { name: "Sapphire Silver", hex: "#2A52BE" },
    ],
    description:
      "Sparkling faceted crystal drop earrings with hypoallergenic stainless steel posts and vacuum gold plating. Lightweight wholesale pack ideal for festive and wedding seasons in Bangladesh.",
    specs: {
      Material: "Brass Alloy + K9 Crystal",
      Plating: "18K Gold Flash",
      Length: "5.2 cm",
      Post: "Nickel-Free Hypoallergenic",
      Packaging: "Display Card + Opp Sleeve",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "jewel-02",
    slug: "green-oval-stud-earrings",
    title: "Vintage Green Oval Stone Stud Earrings Elegant Brass Fashion Jewelry Lot",
    category: "jewelry",
    price: 220,
    moq: 12,
    weightKg: 0.06,
    image: dj("womens-jewellery/green-oval-earring/1.webp"),
    images: [
      dj("womens-jewellery/green-oval-earring/1.webp"),
      dj("womens-jewellery/green-oval-earring/2.webp"),
      dj("womens-jewellery/green-oval-earring/3.webp"),
    ],
    colors: [
      { name: "Jade Green", hex: "#2E8B57" },
      { name: "Champagne", hex: "#D4AF37" },
      { name: "Pearl White", hex: "#F0EDE5" },
    ],
    description:
      "Minimalist vintage oval cabochon earrings surrounded by fine micro-pave trim. Excellent impulse-buy SKU for jewelry pages and offline accessory counters.",
    specs: {
      Material: "Zinc Alloy + Resin Stone",
      Size: "2.4 × 1.8 cm",
      Style: "Classic Vintage Stud",
      Packaging: "Backing Card Included",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "jewel-03",
    slug: "tropical-enamel-hoop-earrings",
    title: "Tropical Leaf Enamel Dangle Earrings Summer Resort Wholesale Jewelry Set",
    category: "jewelry",
    price: 195,
    moq: 12,
    weightKg: 0.07,
    image: dj("womens-jewellery/tropical-earring/1.webp"),
    images: [
      dj("womens-jewellery/tropical-earring/1.webp"),
      dj("womens-jewellery/tropical-earring/2.webp"),
      dj("womens-jewellery/tropical-earring/3.webp"),
    ],
    colors: [
      { name: "Palm Gold", hex: "#C9A227" },
      { name: "Turquoise", hex: "#14919B" },
      { name: "Coral Pink", hex: "#E57373" },
    ],
    description:
      "Lightweight tropical-inspired dangle earrings with hand-painted glossy enamel detailing. Designed for comfortable all-day wear and strong visual appeal on social media ads.",
    specs: {
      Material: "Enamel + Alloy",
      Length: "4.6 cm",
      WeightPerPair: "12g",
      Packaging: "Carded Wholesale Pack",
    },
    supplierOrigin: "Qingdao, China",
  },
  {
    id: "jewel-04",
    slug: "dragon-station-chain-bracelet",
    title: "Two-Tone Woven Chain Station Bracelet Gold & Silver Accent Unisex Bulk",
    category: "jewelry",
    price: 540,
    moq: 6,
    weightKg: 0.12,
    image: assetPath("/images/products/fs-bracelet.png"),
    images: [assetPath("/images/products/fs-bracelet.png")],
    colors: [
      { name: "Two-Tone Silver", hex: "#B9C0C7" },
      { name: "Antique Gold", hex: "#C29B40" },
    ],
    description:
      "Intricately braided station chain bracelet featuring sculpted clasp motifs and solid tarnish-resistant finish. Packed individually in velvet-lined pouches for boutique resale.",
    specs: {
      Material: "316L Stainless Steel",
      Length: "19 cm (Adjustable)",
      Finish: "Polished Two-Tone",
      Packaging: "Velvet Pouch",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "jewel-05",
    slug: "petite-micropave-eternity-ring",
    title: "Solid Gold-Plated Petite Micropave Cubic Zirconia Band Ring Women's Jewelry",
    category: "jewelry",
    price: 380,
    moq: 8,
    weightKg: 0.05,
    image: assetPath("/images/products/fs-ring-gold.png"),
    images: [assetPath("/images/products/fs-ring-gold.png")],
    colors: [
      { name: "Yellow Gold", hex: "#D4AF37" },
      { name: "Rose Gold", hex: "#B76E79" },
      { name: "Rhodium Silver", hex: "#C0C4C8" },
    ],
    description:
      "Refined stackable micropave ring lined with precision-cut AAA cubic zirconia stones. Available in mixed wholesale sizes 6, 7, and 8.",
    specs: {
      Material: "Copper Alloy + AAA CZ",
      Sizes: "US 6 / 7 / 8 Assorted",
      Plating: "Vacuum PVD",
      Packaging: "Gift Box Optional",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "jewel-06",
    slug: "princess-solitaire-statement-ring",
    title: "White Gold Plated Princess Cut Solitaire Engagement Style Ring Wholesale",
    category: "jewelry",
    price: 420,
    moq: 8,
    weightKg: 0.06,
    image: assetPath("/images/products/fs-ring-white.png"),
    images: [assetPath("/images/products/fs-ring-white.png")],
    colors: [
      { name: "White Gold", hex: "#E2E6EA" },
      { name: "Soft Gold", hex: "#DFC16E" },
    ],
    description:
      "Classic high-prong solitaire ring with brilliant princess-cut center zircon and tapered accent band. Popular gift-box item with minimal freight cost.",
    specs: {
      Material: "Brass + White Rhodium",
      Stone: "8mm Princess Zircon",
      Sizes: "US 6 / 7 / 8",
      Packaging: "Clear Ring Box",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "jewel-07",
    slug: "rose-gold-double-flared-studs",
    title: "Rose Gold Plated Stainless Steel Minimalist Double Accent Ear Studs Bulk",
    category: "jewelry",
    price: 250,
    moq: 10,
    weightKg: 0.05,
    image: assetPath("/images/products/fs-studs-rose.png"),
    images: [assetPath("/images/products/fs-studs-rose.png")],
    colors: [
      { name: "Rose Gold", hex: "#C87E74" },
      { name: "Silver", hex: "#C4C9CE" },
      { name: "Black Steel", hex: "#282C34" },
    ],
    description:
      "Sleek modern rose-gold stainless steel ear studs resistant to sweat and humidity — ideal for Bangladesh's tropical climate.",
    specs: {
      Material: "316L Surgical Steel",
      Plating: "18K Rose Gold PVD",
      Hypoallergenic: "Yes",
      Packaging: "Sealed Pair Pack",
    },
    supplierOrigin: "Yiwu, China",
  },

  // ===================== SHOES (7) =====================
  {
    id: "shoe-01",
    slug: "high-top-red-black-basketball-sneakers",
    title: "Men's High-Top Retro Basketball Sneakers Red & Black PU Leather Rubber Sole",
    category: "shoes",
    price: 1850,
    moq: 3,
    weightKg: 1.1,
    image: dj("mens-shoes/nike-air-jordan-1-red-and-black/1.webp"),
    images: [
      dj("mens-shoes/nike-air-jordan-1-red-and-black/1.webp"),
      dj("mens-shoes/nike-air-jordan-1-red-and-black/2.webp"),
      dj("mens-shoes/nike-air-jordan-1-red-and-black/3.webp"),
      dj("mens-shoes/nike-air-jordan-1-red-and-black/4.webp"),
    ],
    colors: [
      { name: "Red / Black", hex: "#C0292B" },
      { name: "Panda White", hex: "#222428" },
      { name: "Royal Blue", hex: "#1F4E8C" },
    ],
    description:
      "Durable high-top streetwear sneakers sourced from Putian footwear manufacturers with cushioned ankle collar, breathable toe perforations, and stitched cupsole grip.",
    specs: {
      Upper: "Synthetic Grain Leather",
      Sole: "Anti-Slip TPR Rubber",
      Sizes: "EU 40–44",
      Insole: "Memory Foam EVA",
      Packaging: "Individual Shoe Box",
    },
    supplierOrigin: "Putian, China",
  },
  {
    id: "shoe-02",
    slug: "athletic-training-cleats-bulk",
    title: "Men's Lightweight Athletic Turf Training Shoes Breathable Mesh Grip Outsole",
    category: "shoes",
    price: 1520,
    moq: 4,
    weightKg: 0.95,
    image: dj("mens-shoes/nike-baseball-cleats/1.webp"),
    images: [
      dj("mens-shoes/nike-baseball-cleats/1.webp"),
      dj("mens-shoes/nike-baseball-cleats/2.webp"),
      dj("mens-shoes/nike-baseball-cleats/3.webp"),
    ],
    colors: [
      { name: "Graphite Black", hex: "#2A2D32" },
      { name: "Steel Gray", hex: "#767E87" },
    ],
    description:
      "Performance outdoor sports trainers engineered with molded cleat traction, reinforced heel counter, and sweat-wicking textile lining.",
    specs: {
      Upper: "Mesh + TPU Overlay",
      Outsole: "Molded Traction Studs",
      Sizes: "EU 39–44",
      WeightClass: "Lightweight Sport",
    },
    supplierOrigin: "Jinjiang, China",
  },
  {
    id: "shoe-03",
    slug: "future-rider-casual-trainers",
    title: "Retro Colorblock Casual Running Sneakers Cushioned Sole Wholesale Carton",
    category: "shoes",
    price: 1640,
    moq: 3,
    weightKg: 0.92,
    image: dj("mens-shoes/puma-future-rider-trainers/1.webp"),
    images: [
      dj("mens-shoes/puma-future-rider-trainers/1.webp"),
      dj("mens-shoes/puma-future-rider-trainers/2.webp"),
      dj("mens-shoes/puma-future-rider-trainers/3.webp"),
    ],
    colors: [
      { name: "Multi Sport", hex: "#2A6B8F" },
      { name: "Navy Orange", hex: "#F58220" },
      { name: "Stone White", hex: "#EAE6DF" },
    ],
    description:
      "Stylish retro-inspired everyday running trainers combining suede-feel overlays, nylon upper panels, and responsive shock-absorbing midsole foam.",
    specs: {
      Upper: "Nylon + Micro-Suede",
      Midsole: "Dual-Density EVA",
      Sizes: "EU 39–44",
      Packaging: "Boxed or Poly-Carton",
    },
    supplierOrigin: "Wenzhou, China",
  },
  {
    id: "shoe-04",
    slug: "off-white-red-sports-sneakers",
    title: "Men's Breathable Off-White & Red Low-Top Sports Sneakers Everyday Jogging",
    category: "shoes",
    price: 1380,
    moq: 4,
    weightKg: 0.88,
    image: dj("mens-shoes/sports-sneakers-off-white-&-red/1.webp"),
    images: [
      dj("mens-shoes/sports-sneakers-off-white-&-red/1.webp"),
      dj("mens-shoes/sports-sneakers-off-white-&-red/2.webp"),
      dj("mens-shoes/sports-sneakers-off-white-&-red/3.webp"),
    ],
    colors: [
      { name: "Off-White / Red", hex: "#D93E36" },
      { name: "Off-White / Navy", hex: "#1F3B5C" },
    ],
    description:
      "All-season low-top sneakers with clean off-white silhouette and bold red accent panels. High resale velocity for e-commerce shoe shops in Bangladesh.",
    specs: {
      Upper: "PU + Breathable Knit",
      Sole: "Flexible Rubber",
      Sizes: "EU 40–44",
      Style: "Casual Athleisure",
    },
    supplierOrigin: "Jinjiang, China",
  },
  {
    id: "shoe-05",
    slug: "womens-black-brown-comfort-slippers",
    title: "Women's Soft Sole Flat Slide Slippers Black & Brown Casual Daily Footwear",
    category: "shoes",
    price: 580,
    moq: 6,
    weightKg: 0.45,
    image: dj("womens-shoes/black-&-brown-slipper/1.webp"),
    images: [
      dj("womens-shoes/black-&-brown-slipper/1.webp"),
      dj("womens-shoes/black-&-brown-slipper/2.webp"),
      dj("womens-shoes/black-&-brown-slipper/3.webp"),
    ],
    colors: [
      { name: "Black / Tan", hex: "#3D2B1F" },
      { name: "Beige Nude", hex: "#C8B39B" },
      { name: "Classic Black", hex: "#1D1F22" },
    ],
    description:
      "Comfortable padded open-toe slides built with anti-slip textured soles and flexible faux-leather straps. Low weight makes sea or air restocking effortless.",
    specs: {
      Upper: "Soft PU Strap",
      Sole: "Non-Slip PVC",
      Sizes: "EU 36–40",
      HeelHeight: "1.5 cm Flat",
    },
    supplierOrigin: "Wenzhou, China",
  },
  {
    id: "shoe-06",
    slug: "womens-pointed-toe-heel-shoes",
    title: "Women's Classic Pointed-Toe Block Heel Dress Pumps Office & Party Footwear",
    category: "shoes",
    price: 1290,
    moq: 3,
    weightKg: 0.72,
    image: dj("womens-shoes/calvin-klein-heel-shoes/1.webp"),
    images: [
      dj("womens-shoes/calvin-klein-heel-shoes/1.webp"),
      dj("womens-shoes/calvin-klein-heel-shoes/2.webp"),
      dj("womens-shoes/calvin-klein-heel-shoes/3.webp"),
    ],
    colors: [
      { name: "Gloss Black", hex: "#181A1E" },
      { name: "Champagne Nude", hex: "#D5BFA9" },
      { name: "Crimson Red", hex: "#9E2028" },
    ],
    description:
      "Sophisticated pointed-toe pumps with soft cushioned footbed and stable mid-height heel engineered for formal events, corporate wear, and evening occasions.",
    specs: {
      Upper: "Matte / Patent PU",
      HeelHeight: "7.0 cm",
      Sizes: "EU 36–40",
      Lining: "Breathable Microfiber",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "shoe-07",
    slug: "womens-golden-party-heels",
    title: "Women's Metallic Gold Festive Heel Sandals Bridal & Reception Wholesale",
    category: "shoes",
    price: 1420,
    moq: 3,
    weightKg: 0.7,
    image: dj("womens-shoes/golden-shoes-woman/1.webp"),
    images: [
      dj("womens-shoes/golden-shoes-woman/1.webp"),
      dj("womens-shoes/golden-shoes-woman/2.webp"),
      dj("womens-shoes/golden-shoes-woman/3.webp"),
    ],
    colors: [
      { name: "Champagne Gold", hex: "#C8A951" },
      { name: "Rose Silver", hex: "#C9B3A9" },
    ],
    description:
      "Festive metallic gold party heels perfect for Bangladesh's bridal and Eid retail seasons. Features cushioned forefoot padding and durable anti-skid rubber base.",
    specs: {
      Upper: "Metallic Shimmer PU",
      HeelHeight: "6.5 cm",
      Sizes: "EU 36–41",
      Packaging: "Individually Boxed",
    },
    supplierOrigin: "Guangzhou, China",
  },

  // ===================== BEAUTY (7) =====================
  {
    id: "beauty-01",
    slug: "lash-princess-volume-mascara",
    title: "False Lash Effect Waterproof Volume Mascara Fiber Brush Wholesale Carton",
    category: "beauty",
    price: 340,
    moq: 10,
    weightKg: 0.09,
    image: dj("beauty/essence-mascara-lash-princess/1.webp"),
    images: [dj("beauty/essence-mascara-lash-princess/1.webp")],
    colors: [
      { name: "Deep Black", hex: "#141619" },
      { name: "Dark Brown", hex: "#432F25" },
    ],
    description:
      "Smudge-proof lengthening and volumizing mascara with conical fiber wand for dramatic lash separation. High-volume repeat SKU for cosmetic shops and online beauty resellers.",
    specs: {
      NetWeight: "12 ml",
      Formula: "Waterproof Fiber",
      ShelfLife: "36 Months",
      Packaging: "Sealed Retail Tube",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "beauty-02",
    slug: "eyeshadow-palette-with-mirror",
    title: "18-Shade Matte & Shimmer Eyeshadow Palette With Built-In Mirror Wholesale",
    category: "beauty",
    price: 680,
    moq: 6,
    weightKg: 0.24,
    image: dj("beauty/eyeshadow-palette-with-mirror/1.webp"),
    images: [dj("beauty/eyeshadow-palette-with-mirror/1.webp")],
    colors: [
      { name: "Nude Warm", hex: "#B98062" },
      { name: "Rose Mauve", hex: "#A86C79" },
      { name: "Smokey Bronze", hex: "#6B5141" },
    ],
    description:
      "Highly pigmented velvet matte and luminous shimmer eyeshadow palette packaged in a sleek magnetic hard case with full-width vanity mirror.",
    specs: {
      Shades: "18 Colors",
      Finish: "Matte + Shimmer + Foil",
      NetWeight: "21 g",
      Packaging: "Bubble-Wrapped Export Box",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "beauty-03",
    slug: "translucent-setting-powder-canister",
    title: "Silky Matte Translucent Loose Setting Powder Canister Oil Control Finish",
    category: "beauty",
    price: 450,
    moq: 8,
    weightKg: 0.14,
    image: dj("beauty/powder-canister/1.webp"),
    images: [dj("beauty/powder-canister/1.webp")],
    colors: [
      { name: "Translucent", hex: "#F2E9E1" },
      { name: "Natural Beige", hex: "#DFC3A5" },
      { name: "Warm Honey", hex: "#C89B73" },
    ],
    description:
      "Ultra-fine micro-milled loose setting powder engineered to blur pores and control midday shine in humid climates. Comes with integrated sifter and soft puff.",
    specs: {
      NetWeight: "15 g",
      SkinType: "All / Oily-Combination",
      Finish: "Soft Matte",
      Packaging: "Sealed Jar",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "beauty-04",
    slug: "velvet-matte-red-lipstick",
    title: "Velvet Matte Moisturizing Bullet Lipstick Long-Lasting Rich Pigment Bulk",
    category: "beauty",
    price: 290,
    moq: 12,
    weightKg: 0.06,
    image: dj("beauty/red-lipstick/1.webp"),
    images: [dj("beauty/red-lipstick/1.webp")],
    colors: [
      { name: "Classic Crimson", hex: "#A81E2B" },
      { name: "Terracotta Nude", hex: "#B06150" },
      { name: "Berry Rose", hex: "#8B3A54" },
      { name: "Peach Coral", hex: "#D47A6A" },
    ],
    description:
      "Creamy non-drying velvet matte lipstick infused with vitamin E for smooth one-swipe color payoff. Top-performing wholesale beauty starter item.",
    specs: {
      NetWeight: "3.8 g",
      Finish: "Velvet Matte",
      ShelfLife: "36 Months",
      Packaging: "Luxury Matte Case",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "beauty-05",
    slug: "glossy-gel-red-nail-polish",
    title: "High-Gloss Quick-Dry Gel Effect Nail Enamel Lacquer Bottle 15ml Wholesale",
    category: "beauty",
    price: 165,
    moq: 15,
    weightKg: 0.07,
    image: dj("beauty/red-nail-polish/1.webp"),
    images: [dj("beauty/red-nail-polish/1.webp")],
    colors: [
      { name: "Cherry Red", hex: "#C21D2E" },
      { name: "Nude Blush", hex: "#D9A89C" },
      { name: "Deep Plum", hex: "#5A243C" },
    ],
    description:
      "Chip-resistant quick-dry gel-look nail enamel formulated without harsh toxins. Wide fan brush applies evenly in two coats without UV lamp curing.",
    specs: {
      Volume: "15 ml",
      Finish: "Mirror Gloss",
      DryTime: "90 Seconds",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "beauty-06",
    slug: "shea-butter-moisture-body-wash",
    title: "Ultra-Moisture Shea Butter Hydrating Body Wash Pump Bottle 400ml Bulk",
    category: "beauty",
    price: 590,
    moq: 6,
    weightKg: 0.48,
    image: dj("skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp"),
    images: [dj("skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp")],
    colors: [{ name: "Shea Milk", hex: "#F0DFC8" }],
    description:
      "Rich creamy body wash enriched with natural shea butter extracts for soft, hydrated skin after every shower. Leak-proof pump lock installed for cargo safety.",
    specs: {
      Volume: "400 ml",
      KeyIngredient: "Shea Butter & Vitamin B3",
      Packaging: "Leak-Sealed Pump Bottle",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "beauty-07",
    slug: "floral-bloom-eau-de-parfum",
    title: "Botanical Floral Eau De Parfum Glass Spray Bottle 100ml Wholesale Lot",
    category: "beauty",
    price: 1120,
    moq: 4,
    weightKg: 0.36,
    image: dj("fragrances/gucci-bloom-eau-de/1.webp"),
    images: [
      dj("fragrances/gucci-bloom-eau-de/1.webp"),
      dj("fragrances/gucci-bloom-eau-de/2.webp"),
    ],
    colors: [
      { name: "Jasmine Bloom", hex: "#EACBD2" },
      { name: "Citrus Shine", hex: "#F3D37E" },
    ],
    description:
      "Long-lasting botanical floral eau de parfum presented in a thick frosted glass atomizer bottle. Ships with double-wall foam insert to guarantee intact delivery.",
    specs: {
      Volume: "100 ml",
      Concentration: "Eau De Parfum (EDP)",
      Notes: "Jasmine, Tuberose, Sandalwood",
    },
    supplierOrigin: "Guangzhou, China",
  },

  // ===================== MENS WEAR (7) =====================
  {
    id: "men-01",
    slug: "blue-black-check-flannel-shirt",
    title: "Men's Brushed Cotton Check Flannel Casual Long Sleeve Shirt Wholesale",
    category: "mens-wear",
    price: 780,
    moq: 5,
    weightKg: 0.35,
    image: dj("mens-shirts/blue-&-black-check-shirt/1.webp"),
    images: [
      dj("mens-shirts/blue-&-black-check-shirt/1.webp"),
      dj("mens-shirts/blue-&-black-check-shirt/2.webp"),
      dj("mens-shirts/blue-&-black-check-shirt/3.webp"),
    ],
    colors: [
      { name: "Blue / Black", hex: "#284B6E" },
      { name: "Red / Black", hex: "#8B2635" },
      { name: "Olive Check", hex: "#4D5E46" },
    ],
    description:
      "Soft yarn-dyed brushed cotton flannel shirt with button chest pocket and durable double-needle hem. Essential winter bestseller for menswear shops.",
    specs: {
      Fabric: "100% Cotton Flannel (190 GSM)",
      Fit: "Regular Comfort Fit",
      Sizes: "M, L, XL, XXL",
      Packaging: "Individual Zip Polybag",
    },
    supplierOrigin: "Hangzhou, China",
  },
  {
    id: "men-02",
    slug: "graphic-cotton-tshirt-mens",
    title: "Men's Heavyweight Combed Cotton Printed Crew Neck T-Shirt Summer Stock",
    category: "mens-wear",
    price: 460,
    moq: 6,
    weightKg: 0.24,
    image: dj("mens-shirts/gigabyte-aorus-men-tshirt/1.webp"),
    images: [
      dj("mens-shirts/gigabyte-aorus-men-tshirt/1.webp"),
      dj("mens-shirts/gigabyte-aorus-men-tshirt/2.webp"),
    ],
    colors: [
      { name: "Jet Black", hex: "#1B1E23" },
      { name: "Heather Gray", hex: "#8C939A" },
      { name: "Navy Blue", hex: "#20334A" },
    ],
    description:
      "Breathable 210 GSM combed cotton graphic tee featuring crack-resistant screen print and pre-shrunk collar ribbing built for long wear.",
    specs: {
      Fabric: "210 GSM Combed Cotton",
      Neckline: "Crew Ribbed Collar",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "men-03",
    slug: "classic-man-plaid-shirt",
    title: "Men's Classic Tartan Plaid Button-Down Shirt Smart Casual Office Wear",
    category: "mens-wear",
    price: 820,
    moq: 5,
    weightKg: 0.34,
    image: dj("mens-shirts/man-plaid-shirt/1.webp"),
    images: [
      dj("mens-shirts/man-plaid-shirt/1.webp"),
      dj("mens-shirts/man-plaid-shirt/2.webp"),
    ],
    colors: [
      { name: "Crimson Plaid", hex: "#9A3434" },
      { name: "Teal Plaid", hex: "#0E6B7E" },
      { name: "Charcoal", hex: "#383E46" },
    ],
    description:
      "Sharp tailored plaid shirt constructed with wrinkle-resistant cotton-poly weave. Easy to iron and highly versatile for casual and semi-formal resale.",
    specs: {
      Fabric: "70% Cotton / 30% Poly",
      Fit: "Tailored Slim",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Hangzhou, China",
  },
  {
    id: "men-04",
    slug: "mens-short-sleeve-summer-shirt",
    title: "Men's Breathable Short Sleeve Linen-Blend Button Shirt Summer Collection",
    category: "mens-wear",
    price: 690,
    moq: 5,
    weightKg: 0.25,
    image: dj("mens-shirts/man-short-sleeve-shirt/1.webp"),
    images: [
      dj("mens-shirts/man-short-sleeve-shirt/1.webp"),
      dj("mens-shirts/man-short-sleeve-shirt/2.webp"),
    ],
    colors: [
      { name: "Sky Slate", hex: "#6F8EA3" },
      { name: "Sand Beige", hex: "#D4C5AF" },
      { name: "Crisp White", hex: "#F5F5F5" },
    ],
    description:
      "Airy linen-cotton blend half-sleeve shirt crafted specifically for hot and humid tropical climates. Features coconut-style buttons and clean straight hem.",
    specs: {
      Fabric: "Cotton-Linen Blend",
      Sleeve: "Short Sleeve",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Dongguan, China",
  },
  {
    id: "men-05",
    slug: "mens-cotton-casual-jacket",
    title: "Men's Winter Windproof Cotton Stand-Collar Bomber Jacket Quilted Lining",
    category: "mens-wear",
    price: 1680,
    moq: 3,
    weightKg: 0.85,
    image: assetPath("/images/products/fs-men-jacket.png"),
    images: [assetPath("/images/products/fs-men-jacket.png")],
    colors: [
      { name: "Khaki Tan", hex: "#A88D6A" },
      { name: "Army Green", hex: "#4B5943" },
      { name: "Obsidian Black", hex: "#1F2328" },
    ],
    description:
      "Heavyweight wind-resistant cotton twill winter jacket lined with soft brushed flannel. Features zippered chest pocket, rib-knit cuffs, and smooth brass zipper.",
    specs: {
      Shell: "100% Cotton Twill",
      Lining: "Thermal Soft Fleece",
      Sizes: "L, XL, XXL, 3XL",
      Season: "Autumn / Winter",
    },
    supplierOrigin: "Shishi, China",
  },
  {
    id: "men-06",
    slug: "mens-slim-fit-raglan-tee",
    title: "Men's Contrast Raglan Sleeve Slim Fit Cotton T-Shirt Wholesale Lot",
    category: "mens-wear",
    price: 440,
    moq: 6,
    weightKg: 0.22,
    image: assetPath("/images/products/fs-men-raglan.png"),
    images: [
      assetPath("/images/products/fs-men-raglan.png"),
    ],
    colors: [
      { name: "White / Black", hex: "#2A2D34" },
      { name: "Gray / Navy", hex: "#354B66" },
    ],
    description:
      "Classic baseball-inspired raglan Henley t-shirt with three-button placket and breathable stretch cotton jersey fabric.",
    specs: {
      Fabric: "95% Cotton / 5% Spandex",
      Fit: "Athletic Slim",
      Sizes: "M, L, XL",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "men-07",
    slug: "mens-casual-slim-long-sleeve",
    title: "Men's Solid Soft Knit Long Sleeve Pullover Casual Sweater Basic Wholesale",
    category: "mens-wear",
    price: 620,
    moq: 5,
    weightKg: 0.3,
    image: assetPath("/images/products/fs-men-longsleeve.png"),
    images: [assetPath("/images/products/fs-men-longsleeve.png")],
    colors: [
      { name: "Slate Blue", hex: "#4D6D8C" },
      { name: "Charcoal", hex: "#3A3F47" },
      { name: "Burgundy", hex: "#6B2D38" },
    ],
    description:
      "Clean everyday slim-fit long sleeve jersey knit ideal for layering under jackets or solo wear during cool evenings.",
    specs: {
      Fabric: "Soft Knit Cotton Blend",
      Neckline: "Round Neck",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Hangzhou, China",
  },

  // ===================== WOMEN WEAR (7) =====================
  {
    id: "women-01",
    slug: "womens-3-in-1-winter-jacket",
    title: "Women's 3-in-1 Hooded Waterproof Winter Coat Detachable Fleece Liner",
    category: "women-wear",
    price: 2150,
    moq: 2,
    weightKg: 1.05,
    image: assetPath("/images/products/fs-women-winter.png"),
    images: [assetPath("/images/products/fs-women-winter.png")],
    colors: [
      { name: "Royal Purple", hex: "#5A3D7A" },
      { name: "Deep Teal", hex: "#0E6B7E" },
      { name: "Classic Black", hex: "#1F2429" },
    ],
    description:
      "All-weather 3-in-1 winter parka featuring windproof outer shell, removable polar fleece inner jacket, and adjustable storm hood.",
    specs: {
      Shell: "Water-Repellent Taslan",
      Liner: "Detachable Polar Fleece",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Shishi, China",
  },
  {
    id: "women-02",
    slug: "womens-faux-leather-moto-jacket",
    title: "Women's Hooded Faux Leather Moto Biker Jacket Slim Fit Winter Outerwear",
    category: "women-wear",
    price: 1890,
    moq: 3,
    weightKg: 0.9,
    image: assetPath("/images/products/fs-women-moto.png"),
    images: [assetPath("/images/products/fs-women-moto.png")],
    colors: [
      { name: "Matte Black", hex: "#181A1D" },
      { name: "Espresso", hex: "#4D3326" },
    ],
    description:
      "Edgy tailored faux-leather moto jacket featuring zip front closure, side pockets, and removable knit hoodie layer for versatile seasonal styling.",
    specs: {
      Material: "Soft Washed PU Leather",
      Lining: "Satin Polyester",
      Sizes: "S, M, L, XL",
    },
    supplierOrigin: "Hangzhou, China",
  },
  {
    id: "women-03",
    slug: "womens-striped-rain-windbreaker",
    title: "Women's Lightweight Striped Hooded Windbreaker Trench Rain Jacket Bulk",
    category: "women-wear",
    price: 1320,
    moq: 4,
    weightKg: 0.45,
    image: assetPath("/images/products/fs-women-rain.png"),
    images: [assetPath("/images/products/fs-women-rain.png")],
    colors: [
      { name: "Navy Stripe", hex: "#1E3A5F" },
      { name: "Mustard Yellow", hex: "#D19A22" },
    ],
    description:
      "Packable breathable rain windbreaker with drawstring waist and nautical striped inner lining — popular across both monsoon and winter seasons.",
    specs: {
      Material: "Coated Micro-Polyester",
      Features: "Drawstring Waist + Hood",
      Sizes: "M, L, XL",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "women-04",
    slug: "womens-elegant-black-evening-gown",
    title: "Women's Elegant Black Maxi Evening Dress Pleated Flare Boutique Collection",
    category: "women-wear",
    price: 1740,
    moq: 3,
    weightKg: 0.55,
    image: dj("womens-dresses/black-women's-gown/1.webp"),
    images: [
      dj("womens-dresses/black-women's-gown/1.webp"),
      dj("womens-dresses/black-women's-gown/2.webp"),
    ],
    colors: [
      { name: "Noir Black", hex: "#15171A" },
      { name: "Deep Maroon", hex: "#6B1F2C" },
    ],
    description:
      "Flowing floor-length evening dress sewn with soft draped crepe fabric and concealed back zipper. Premium look with comfortable breathability.",
    specs: {
      Fabric: "Georgette Crepe + Lining",
      Length: "Full Maxi",
      Sizes: "S, M, L, XL",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "women-05",
    slug: "womens-red-black-tailored-suit",
    title: "Women's Two-Piece Red & Black Tailored Boutique Suit Set Formal Fashion",
    category: "women-wear",
    price: 1960,
    moq: 2,
    weightKg: 0.72,
    image: dj("womens-dresses/marni-red-&-black-suit/1.webp"),
    images: [
      dj("womens-dresses/marni-red-&-black-suit/1.webp"),
      dj("womens-dresses/marni-red-&-black-suit/2.webp"),
    ],
    colors: [
      { name: "Red / Black", hex: "#A8242C" },
      { name: "Teal / Ivory", hex: "#0E6B7E" },
    ],
    description:
      "Eye-catching modern contrast two-piece blazer and trouser set engineered for sharp boutique presentation and high-value retail resale.",
    specs: {
      Fabric: "Structured Suiting Blend",
      Pieces: "2-Piece Set",
      Sizes: "M, L, XL",
    },
    supplierOrigin: "Hangzhou, China",
  },
  {
    id: "women-06",
    slug: "womens-blue-summer-frock",
    title: "Women's Casual Blue Printed Summer Frock Flared Midi Dress Wholesale",
    category: "women-wear",
    price: 740,
    moq: 5,
    weightKg: 0.28,
    image: dj("tops/blue-frock/1.webp"),
    images: [
      dj("tops/blue-frock/1.webp"),
      dj("tops/blue-frock/2.webp"),
    ],
    colors: [
      { name: "Sky Blue", hex: "#4D88B8" },
      { name: "Mint Green", hex: "#76B09D" },
    ],
    description:
      "Soft breathable midi frock with delicate cinched waist and flattering flared hem for effortless everyday wear.",
    specs: {
      Fabric: "Rayon Viscose",
      Length: "Knee / Midi",
      Sizes: "M, L, XL",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "women-07",
    slug: "womens-tartan-plaid-casual-dress",
    title: "Women's Checkered Tartan Casual Day Dress Soft Cotton Blend Bulk Pack",
    category: "women-wear",
    price: 820,
    moq: 4,
    weightKg: 0.34,
    image: dj("tops/tartan-dress/1.webp"),
    images: [
      dj("tops/tartan-dress/1.webp"),
      dj("tops/tartan-dress/2.webp"),
    ],
    colors: [
      { name: "Classic Tartan", hex: "#8B363A" },
      { name: "Navy Check", hex: "#283E56" },
    ],
    description:
      "Charming yarn-dyed tartan dress combining classic plaid aesthetics with comfortable A-line tailoring.",
    specs: {
      Fabric: "Soft Brushed Cotton",
      Style: "A-Line Casual",
      Sizes: "M, L, XL",
    },
    supplierOrigin: "Yiwu, China",
  },

  // ===================== EYEWEAR (7) =====================
  {
    id: "eye-01",
    slug: "polarized-black-wayfarer-sunglasses",
    title: "UV400 Polarized Matte Black Square Sunglasses Unisex Travel Eyewear Bulk",
    category: "eyewear",
    price: 340,
    moq: 10,
    weightKg: 0.1,
    image: dj("sunglasses/black-sun-glasses/1.webp"),
    images: [
      dj("sunglasses/black-sun-glasses/1.webp"),
      dj("sunglasses/black-sun-glasses/2.webp"),
      dj("sunglasses/black-sun-glasses/3.webp"),
    ],
    colors: [
      { name: "Matte Black", hex: "#1B1E23" },
      { name: "Tortoise Brown", hex: "#6B4423" },
      { name: "Slate Gray", hex: "#5C636E" },
    ],
    description:
      "Timeless square-frame UV400 sunglasses crafted with sturdy spring hinges and anti-glare TAC polarized lenses. Comes with microfiber pouch.",
    specs: {
      Lens: "TAC Polarized UV400",
      Frame: "Lightweight Polycarbonate",
      BridgeWidth: "18 mm",
      Packaging: "Zip Pouch + Cloth",
    },
    supplierOrigin: "Taizhou, China",
  },
  {
    id: "eye-02",
    slug: "classic-aviator-style-sunglasses",
    title: "Classic Retro Metal Bridge Sunglasses Dark Gradient Lens Wholesale Lot",
    category: "eyewear",
    price: 390,
    moq: 8,
    weightKg: 0.11,
    image: dj("sunglasses/classic-sun-glasses/1.webp"),
    images: [
      dj("sunglasses/classic-sun-glasses/1.webp"),
      dj("sunglasses/classic-sun-glasses/2.webp"),
      dj("sunglasses/classic-sun-glasses/3.webp"),
    ],
    colors: [
      { name: "Smoke Black", hex: "#282C30" },
      { name: "Gold Amber", hex: "#C29B40" },
      { name: "Teal Mirror", hex: "#0E6B7E" },
    ],
    description:
      "Refined classic sunglasses with adjustable silicone nose pads and scratch-resistant gradient tint lenses for driving and outdoor travel.",
    specs: {
      Lens: "Polycarbonate Gradient UV400",
      Frame: "Stainless Alloy + Acetate",
      Weight: "28g",
    },
    supplierOrigin: "Wenzhou, China",
  },
  {
    id: "eye-03",
    slug: "green-and-black-sport-glasses",
    title: "Green & Black Two-Tone Polarized Sport Driving Sunglasses Wholesale Pack",
    category: "eyewear",
    price: 360,
    moq: 8,
    weightKg: 0.1,
    image: dj("sunglasses/green-and-black-glasses/1.webp"),
    images: [
      dj("sunglasses/green-and-black-glasses/1.webp"),
      dj("sunglasses/green-and-black-glasses/2.webp"),
      dj("sunglasses/green-and-black-glasses/3.webp"),
    ],
    colors: [
      { name: "Green / Black", hex: "#2E6F4E" },
      { name: "All Black", hex: "#1B1E23" },
    ],
    description:
      "Bold two-tone frames built with wrap-around sun coverage and anti-slip temple tips ideal for cycling, motorbiking, and sunny commutes.",
    specs: {
      Lens: "UV400 Anti-Glare",
      Frame: "TR90 Flexible Resin",
      Style: "Active Outdoor",
    },
    supplierOrigin: "Taizhou, China",
  },
  {
    id: "eye-04",
    slug: "fashion-party-tinted-sunglasses",
    title: "Trendy Colored Lens Festival & Party Sunglasses Fashion Eyewear Assortment",
    category: "eyewear",
    price: 270,
    moq: 12,
    weightKg: 0.08,
    image: dj("sunglasses/party-glasses/1.webp"),
    images: [
      dj("sunglasses/party-glasses/1.webp"),
      dj("sunglasses/party-glasses/2.webp"),
      dj("sunglasses/party-glasses/3.webp"),
    ],
    colors: [
      { name: "Ocean Tint", hex: "#2D8EA8" },
      { name: "Sunset Orange", hex: "#F58220" },
      { name: "Berry Rose", hex: "#B54A6A" },
    ],
    description:
      "Eye-catching colorful translucent sunglasses trending heavily among Gen-Z shoppers and lifestyle boutiques.",
    specs: {
      Lens: "UV400 Tinted Resin",
      Frame: "Gloss PC",
      MOQNote: "Mixed colors supported",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "eye-05",
    slug: "vintage-round-uv400-sunglasses",
    title: "Vintage Round Frame UV400 Sunglasses Minimalist Unisex Summer Eyewear",
    category: "eyewear",
    price: 310,
    moq: 10,
    weightKg: 0.09,
    image: dj("sunglasses/sunglasses/1.webp"),
    images: [
      dj("sunglasses/sunglasses/1.webp"),
      dj("sunglasses/sunglasses/2.webp"),
      dj("sunglasses/sunglasses/3.webp"),
    ],
    colors: [
      { name: "Jet Black", hex: "#1F2226" },
      { name: "Brown Tortoise", hex: "#704224" },
    ],
    description:
      "Classic round minimalist frames crafted for balanced comfort and clean unisex appeal. Ships in crush-resistant inner cartons.",
    specs: {
      Lens: "UV400 Protective",
      Frame: "Acetate Composite",
      Fit: "Universal Adult",
    },
    supplierOrigin: "Wenzhou, China",
  },
  {
    id: "eye-06",
    slug: "anti-blue-light-computer-glasses",
    title: "Slim Acetate UV400 Streetwear Driving Sunglasses Matte Frame Series",
    category: "eyewear",
    price: 325,
    moq: 10,
    weightKg: 0.09,
    image: dj("sunglasses/black-sun-glasses/2.webp"),
    images: [
      dj("sunglasses/black-sun-glasses/2.webp"),
      dj("sunglasses/black-sun-glasses/3.webp"),
    ],
    colors: [
      { name: "Graphite", hex: "#383D45" },
      { name: "Deep Teal", hex: "#0E6B7E" },
    ],
    description:
      "Lightweight everyday streetwear sunglasses offering crisp optical clarity, strong hinge durability, and sleek matte coating.",
    specs: {
      Lens: "HD UV400",
      Frame: "Matte PC",
      Weight: "24g",
    },
    supplierOrigin: "Taizhou, China",
  },
  {
    id: "eye-07",
    slug: "luxury-metal-temple-shades",
    title: "Executive Metal Temple Sunglasses Hard-Case Ready Wholesale Carton",
    category: "eyewear",
    price: 460,
    moq: 6,
    weightKg: 0.14,
    image: dj("sunglasses/classic-sun-glasses/2.webp"),
    images: [
      dj("sunglasses/classic-sun-glasses/2.webp"),
      dj("sunglasses/classic-sun-glasses/3.webp"),
    ],
    colors: [
      { name: "Gunmetal", hex: "#4D5359" },
      { name: "Brushed Gold", hex: "#BA9742" },
    ],
    description:
      "Premium executive sunglasses paired with reinforced hard-shell leatherette case and cleaning cloth for elevated gift presentation.",
    specs: {
      Lens: "Polarized UV400",
      CaseIncluded: "Yes (Hard PU Case)",
      Frame: "Alloy Metal",
    },
    supplierOrigin: "Wenzhou, China",
  },

  // ===================== BABY ITEMS (7) =====================
  {
    id: "baby-01",
    slug: "foldable-lightweight-baby-stroller",
    title: "One-Click Foldable Lightweight Baby Stroller Reclining Canopy Shock Wheels",
    category: "baby-items",
    price: 5850,
    moq: 2,
    weightKg: 5.4,
    image: assetPath("/images/products/baby-stroller.jpg"),
    images: [assetPath("/images/products/baby-stroller.jpg")],
    colors: [
      { name: "Sage Green", hex: "#6F8A7B" },
      { name: "Charcoal Gray", hex: "#3B4046" },
      { name: "Warm Beige", hex: "#D5C7B2" },
    ],
    description:
      "Compact travel-ready baby stroller featuring one-hand folding mechanism, multi-angle recline, 5-point safety harness, breathable UV canopy, and 360-degree swivel shock-absorbing wheels.",
    specs: {
      Frame: "Aluminum Alloy",
      MaxLoad: "18 kg (0–36 Months)",
      FoldedSize: "52 × 28 × 64 cm",
      Safety: "5-Point Harness + Brake",
    },
    supplierOrigin: "Ningbo, China",
  },
  {
    id: "baby-02",
    slug: "ergonomic-cotton-baby-carrier",
    title: "Ergonomic Breathable Cotton Baby Carrier Backpack Multi-Position Hip Support",
    category: "baby-items",
    price: 1380,
    moq: 3,
    weightKg: 0.68,
    image: assetPath("/images/products/baby-carrier.jpg"),
    images: [assetPath("/images/products/baby-carrier.jpg")],
    colors: [
      { name: "Slate Teal", hex: "#3B6978" },
      { name: "Sand Beige", hex: "#C8B8A2" },
      { name: "Soft Gray", hex: "#8B939A" },
    ],
    description:
      "Soft padded ergonomic infant carrier supporting M-position hip alignment for newborns and toddlers. Distributes weight evenly across shoulders and waist belt.",
    specs: {
      Fabric: "100% Breathable Cotton Mesh",
      AgeRange: "3–36 Months",
      MaxLoad: "15 kg",
      Washable: "Machine Washable",
    },
    supplierOrigin: "Hangzhou, China",
  },
  {
    id: "baby-03",
    slug: "anti-colic-glass-feeding-bottles-set",
    title: "BPA-Free Borosilicate Glass Baby Feeding Bottle Set Anti-Colic Nipple Pack",
    category: "baby-items",
    price: 640,
    moq: 6,
    weightKg: 0.55,
    image: assetPath("/images/products/baby-bottle.jpg"),
    images: [assetPath("/images/products/baby-bottle.jpg")],
    colors: [
      { name: "Aqua Teal", hex: "#1F9BA8" },
      { name: "Pure White", hex: "#ECEEEF" },
    ],
    description:
      "Thermal-shock-resistant wide-neck glass infant feeding bottle set paired with ultra-soft food-grade silicone anti-colic nipples for smooth digestion.",
    specs: {
      Material: "Borosilicate Glass + Silicone",
      Capacity: "150 ml + 240 ml Set",
      BPAFree: "100% Certified BPA-Free",
    },
    supplierOrigin: "Shantou, China",
  },
  {
    id: "baby-04",
    slug: "organic-cotton-newborn-romper",
    title: "Organic Cotton Newborn Baby Summer Romper Snap-Button Breathable Onesie",
    category: "baby-items",
    price: 390,
    moq: 8,
    weightKg: 0.16,
    image: assetPath("/images/products/baby-romper.jpg"),
    images: [assetPath("/images/products/baby-romper.jpg")],
    colors: [
      { name: "Sky Boat", hex: "#7EB2D4" },
      { name: "Mint Cloud", hex: "#95C4B6" },
      { name: "Soft Ivory", hex: "#F2ECE4" },
    ],
    description:
      "Gentle combed organic cotton sleeveless baby romper designed with smooth snap buttons for quick diaper changes and cool summer comfort.",
    specs: {
      Fabric: "100% Combed Organic Cotton",
      Sizes: "0–3M, 3–6M, 6–12M",
      Care: "Gentle Wash",
    },
    supplierOrigin: "Qingdao, China",
  },
  {
    id: "baby-05",
    slug: "soft-sole-canvas-baby-booties",
    title: "Soft Sole Anti-Slip Cotton Infant Kimono Booties First Walker Baby Shoes",
    category: "baby-items",
    price: 280,
    moq: 10,
    weightKg: 0.12,
    image: assetPath("/images/products/baby-shoes.jpg"),
    images: [assetPath("/images/products/baby-shoes.jpg")],
    colors: [
      { name: "Ink / White", hex: "#212529" },
      { name: "Soft Teal", hex: "#2B7A8B" },
      { name: "Blush Pink", hex: "#DFA3A8" },
    ],
    description:
      "Lightweight slip-on newborn booties wrapped in soft breathable cotton lining to cushion tiny feet during crawling and early steps.",
    specs: {
      Upper: "Soft Printed Cotton",
      Sole: "Flexible Cloth / Grip Dots",
      Sizes: "0–6M / 6–12M",
    },
    supplierOrigin: "Wenzhou, China",
  },
  {
    id: "baby-06",
    slug: "knit-swaddle-baby-blanket",
    title: "Soft Breathable Knitted Cotton Baby Swaddle Blanket Nursery Wrap Throw",
    category: "baby-items",
    price: 520,
    moq: 6,
    weightKg: 0.38,
    image: assetPath("/images/products/baby-blanket.jpg"),
    images: [assetPath("/images/products/baby-blanket.jpg")],
    colors: [
      { name: "Soft Lavender", hex: "#C8B8D0" },
      { name: "Cloud Blue", hex: "#B5CDD9" },
      { name: "Cream", hex: "#F1EAE0" },
    ],
    description:
      "Cozy waffle-knit baby swaddle blanket ideal for strollers, cribs, and newborn gifting. Retains softness after repeated washing.",
    specs: {
      Material: "Soft Cotton Knit Yarn",
      Dimensions: "90 × 100 cm",
      AllSeason: "Yes",
    },
    supplierOrigin: "Nantong, China",
  },
  {
    id: "baby-07",
    slug: "montessori-wooden-alphabet-blocks",
    title: "Montessori Natural Wooden ABC Alphabet Stacking Blocks Early Learning Toy",
    category: "baby-items",
    price: 590,
    moq: 6,
    weightKg: 0.65,
    image: assetPath("/images/products/baby-blocks.jpg"),
    images: [assetPath("/images/products/baby-blocks.jpg")],
    colors: [{ name: "Natural Multi", hex: "#D6893A" }],
    description:
      "Sanded smooth beechwood alphabet cubes printed with non-toxic water-based inks to support motor skills, letter recognition, and creative play.",
    specs: {
      Material: "Solid Beechwood",
      Pieces: "26 Cubes per Set",
      Paint: "Non-Toxic Water-Based",
      RecommendedAge: "18 Months+",
    },
    supplierOrigin: "Shantou, China",
  },

  // ===================== WATCHES (7) =====================
  {
    id: "watch-01",
    slug: "brown-leather-strap-quartz-watch",
    title: "Classic Brown Leather Strap Quartz Dress Watch Slim Alloy Case Men's Bulk",
    category: "watches",
    price: 1450,
    moq: 3,
    weightKg: 0.25,
    image: dj("mens-watches/brown-leather-belt-watch/1.webp"),
    images: [
      dj("mens-watches/brown-leather-belt-watch/1.webp"),
      dj("mens-watches/brown-leather-belt-watch/2.webp"),
      dj("mens-watches/brown-leather-belt-watch/3.webp"),
    ],
    colors: [
      { name: "Espresso Brown", hex: "#6B4226" },
      { name: "Midnight Black", hex: "#1F2328" },
      { name: "Tan Cognac", hex: "#B06F3B" },
    ],
    description:
      "Minimalist analog wristwatch featuring Japanese quartz movement, mineral scratch-resistant glass, and stitched soft leather band. Packaged in gift box.",
    specs: {
      Movement: "Japanese Quartz",
      DialSize: "40 mm",
      WaterResistance: "3 ATM Splash Proof",
      Strap: "Genuine Feel PU Leather",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "watch-02",
    slug: "master-collection-steel-watch",
    title: "Luxury Silver Steel Automatic-Style Chronograph Watch Date Window Men's",
    category: "watches",
    price: 2650,
    moq: 2,
    weightKg: 0.34,
    image: dj("mens-watches/longines-master-collection/1.webp"),
    images: [
      dj("mens-watches/longines-master-collection/1.webp"),
      dj("mens-watches/longines-master-collection/2.webp"),
      dj("mens-watches/longines-master-collection/3.webp"),
    ],
    colors: [
      { name: "Brushed Silver", hex: "#C2C8CE" },
      { name: "Blue Dial", hex: "#21466E" },
    ],
    description:
      "Executive dress timepiece featuring textured white dial, blued hands aesthetic, solid 316L stainless steel link band, and butterfly deployment clasp.",
    specs: {
      CaseMaterial: "316L Stainless Steel",
      DialSize: "42 mm",
      Glass: "Hardlex Mineral",
      Packaging: "Padded Watch Box",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "watch-03",
    slug: "cellini-black-dial-dress-watch",
    title: "Men's Black Dial Rose Accent Slim Formal Wristwatch Leather Strap Wholesale",
    category: "watches",
    price: 2380,
    moq: 2,
    weightKg: 0.28,
    image: dj("mens-watches/rolex-cellini-date-black-dial/1.webp"),
    images: [
      dj("mens-watches/rolex-cellini-date-black-dial/1.webp"),
      dj("mens-watches/rolex-cellini-date-black-dial/2.webp"),
    ],
    colors: [
      { name: "Black / Rose", hex: "#1F2124" },
      { name: "White / Gold", hex: "#D6B768" },
    ],
    description:
      "Ultra-slim formal suit watch highlighted by clean sunburst black dial, luminous baton indices, and subtle date sub-dial.",
    specs: {
      Movement: "Precision Quartz",
      DialSize: "39 mm",
      Thickness: "8.5 mm",
      WaterResistance: "3 ATM",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "watch-04",
    slug: "steel-diver-bezel-sport-watch",
    title: "Men's Stainless Steel Rotating Bezel Diver Style Wristwatch Luminous Hands",
    category: "watches",
    price: 2490,
    moq: 2,
    weightKg: 0.36,
    image: dj("mens-watches/rolex-submariner-watch/1.webp"),
    images: [
      dj("mens-watches/rolex-submariner-watch/1.webp"),
      dj("mens-watches/rolex-submariner-watch/2.webp"),
    ],
    colors: [
      { name: "Black / Steel", hex: "#20242A" },
      { name: "Deep Teal Bezel", hex: "#0E6B7E" },
    ],
    description:
      "Rugged diver-inspired sports timepiece featuring unidirectional bezel, magnified date window, and solid brushed stainless steel bracelet.",
    specs: {
      Case: "Stainless Steel 41 mm",
      Bezel: "Ceramic-Look Rotating",
      Strap: "Solid Link Bracelet",
    },
    supplierOrigin: "Guangzhou, China",
  },
  {
    id: "watch-05",
    slug: "womens-automatic-steel-watch",
    title: "Women's Minimalist Silver Stainless Steel Bracelet Watch Elegant Daily Wear",
    category: "watches",
    price: 1890,
    moq: 3,
    weightKg: 0.24,
    image: dj("womens-watches/iwc-ingenieur-automatic-steel/1.webp"),
    images: [
      dj("womens-watches/iwc-ingenieur-automatic-steel/1.webp"),
      dj("womens-watches/iwc-ingenieur-automatic-steel/2.webp"),
    ],
    colors: [
      { name: "Pure Silver", hex: "#C8CDD2" },
      { name: "Pearl Rose", hex: "#D6A8A0" },
    ],
    description:
      "Refined women's brushed steel watch combining clean modern geometry with comfortable slim link bracelet and scratch-resistant dial glass.",
    specs: {
      DialSize: "34 mm",
      Movement: "Japanese Quartz",
      WaterResistance: "3 ATM",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "watch-06",
    slug: "womens-gold-bracelet-fashion-watch",
    title: "Women's Gold-Tone Luxury Mesh Bracelet Dress Watch Gift Box Wholesale",
    category: "watches",
    price: 1620,
    moq: 3,
    weightKg: 0.22,
    image: dj("womens-watches/watch-gold-for-women/1.webp"),
    images: [
      dj("womens-watches/watch-gold-for-women/1.webp"),
      dj("womens-watches/watch-gold-for-women/2.webp"),
    ],
    colors: [
      { name: "Champagne Gold", hex: "#D4AF37" },
      { name: "Rose Gold", hex: "#C58B84" },
    ],
    description:
      "Dainty gold-plated women's wristwatch crafted to pair seamlessly with festive bangles and evening jewelry. High conversion gift SKU.",
    specs: {
      DialSize: "30 mm",
      Plating: "PVD Gold Tone",
      Strap: "Adjustable Steel Mesh",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "watch-07",
    slug: "womens-classic-leather-wristwatch",
    title: "Women's Classic Slim Leather Strap Everyday Quartz Wristwatch Bulk Pack",
    category: "watches",
    price: 1180,
    moq: 4,
    weightKg: 0.19,
    image: dj("womens-watches/women's-wrist-watch/1.webp"),
    images: [
      dj("womens-watches/women's-wrist-watch/1.webp"),
      dj("womens-watches/women's-wrist-watch/2.webp"),
    ],
    colors: [
      { name: "Warm Tan", hex: "#B68255" },
      { name: "Classic Black", hex: "#1F2227" },
      { name: "Blush Pink", hex: "#DCB0B5" },
    ],
    description:
      "Lightweight everyday watch with clean numeral markers, soft stitched leather strap, and dependable long-life battery movement.",
    specs: {
      DialSize: "32 mm",
      BatteryLife: "24 Months",
      Strap: "Soft PU Leather",
    },
    supplierOrigin: "Shenzhen, China",
  },

  // ===================== GADGETS (7) =====================
  {
    id: "gad-01",
    slug: "tws-wireless-earbuds-charging-case",
    title: "TWS Wireless Bluetooth 5.3 Earbuds Noise Isolation Charging Case Wholesale",
    category: "gadgets",
    price: 890,
    moq: 5,
    weightKg: 0.16,
    image: dj("mobile-accessories/apple-airpods/1.webp"),
    images: [
      dj("mobile-accessories/apple-airpods/1.webp"),
      dj("mobile-accessories/apple-airpods/2.webp"),
    ],
    colors: [
      { name: "Gloss White", hex: "#F3F4F6" },
      { name: "Matte Black", hex: "#202328" },
    ],
    description:
      "High-demand Bluetooth 5.3 true wireless earbuds offering crisp stereo bass, touch gesture controls, fast USB-C charging case, and up to 24 hours total playback.",
    specs: {
      Bluetooth: "Version 5.3 (10m Range)",
      Playtime: "5 hrs + 19 hrs Case",
      Charging: "USB-C Fast Charge",
      Warranty: "7-Day Testing Guarantee",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "gad-02",
    slug: "over-ear-anc-wireless-headphones",
    title: "Silver Aluminum Over-Ear Wireless ANC Headphones Hi-Fi Studio Sound Bulk",
    category: "gadgets",
    price: 2250,
    moq: 3,
    weightKg: 0.52,
    image: dj("mobile-accessories/apple-airpods-max-silver/1.webp"),
    images: [dj("mobile-accessories/apple-airpods-max-silver/1.webp")],
    colors: [
      { name: "Space Silver", hex: "#D1D5DB" },
      { name: "Midnight", hex: "#1E242B" },
      { name: "Ocean Blue", hex: "#2C5E7E" },
    ],
    description:
      "Premium over-ear noise-cancelling Bluetooth headphones featuring breathable mesh ear cushions, anodized metal earcups, and immersive spatial audio tuning.",
    specs: {
      Driver: "40 mm Dynamic Neodymium",
      Battery: "30 Hours Playback",
      Connectivity: "Bluetooth 5.3 + AUX",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "gad-03",
    slug: "magnetic-wireless-power-bank-5000",
    title: "Magnetic Snap-On Wireless Battery Pack 5000mAh Slim Travel Power Bank",
    category: "gadgets",
    price: 1180,
    moq: 4,
    weightKg: 0.22,
    image: dj("mobile-accessories/apple-magsafe-battery-pack/1.webp"),
    images: [dj("mobile-accessories/apple-magsafe-battery-pack/1.webp")],
    colors: [
      { name: "Arctic White", hex: "#F0F2F5" },
      { name: "Graphite", hex: "#374151" },
    ],
    description:
      "Pocket-sized magnetic wireless battery pack engineered for seamless snap-on charging with intelligent temperature protection and LED battery indicator.",
    specs: {
      Capacity: "5,000 mAh Li-Polymer",
      Output: "15W Wireless / 20W PD",
      Safety: "Overcharge & Heat Guard",
    },
    supplierOrigin: "Dongguan, China",
  },
  {
    id: "gad-04",
    slug: "compact-smart-bluetooth-speaker",
    title: "360° Compact Mesh Smart Bluetooth Desktop Speaker Rich Bass Wholesale",
    category: "gadgets",
    price: 1350,
    moq: 4,
    weightKg: 0.45,
    image: dj("mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp"),
    images: [dj("mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp")],
    colors: [
      { name: "Cosmic Gray", hex: "#4B5563" },
      { name: "Chalk White", hex: "#E5E7EB" },
      { name: "Sunset Orange", hex: "#F58220" },
    ],
    description:
      "Spherical acoustic fabric desktop speaker delivering clean 360-degree room-filling audio with dual passive radiators and top touch volume ring.",
    specs: {
      Output: "10W Full-Range",
      Connectivity: "Bluetooth 5.2 / AUX",
      Power: "USB-C Cable Included",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "gad-05",
    slug: "gold-smartwatch-amoled-series",
    title: "AMOLED Fitness Smartwatch Gold Aluminum Case Health & Call Tracking Bulk",
    category: "gadgets",
    price: 1980,
    moq: 3,
    weightKg: 0.24,
    image: dj("mobile-accessories/apple-watch-series-4-gold/1.webp"),
    images: [
      dj("mobile-accessories/apple-watch-series-4-gold/1.webp"),
      dj("mobile-accessories/apple-watch-series-4-gold/2.webp"),
    ],
    colors: [
      { name: "Champagne Gold", hex: "#D4A373" },
      { name: "Matte Black", hex: "#1F2429" },
      { name: "Silver", hex: "#C4C9CE" },
    ],
    description:
      "Full-touch curved-glass smartwatch with Bluetooth calling, heart-rate and sleep monitoring, 100+ sport modes, and IP68 splash resistance.",
    specs: {
      Display: "1.96\" HD Full-Touch",
      Battery: "5–7 Days Typical",
      Waterproof: "IP68 Rated",
      Compatibility: "Android & iOS",
    },
    supplierOrigin: "Shenzhen, China",
  },
  {
    id: "gad-06",
    slug: "led-ring-selfie-lamp-stand",
    title: "Adjustable LED Ring Fill Light Phone Holder Tripod Stand Vlogging Kit",
    category: "gadgets",
    price: 690,
    moq: 5,
    weightKg: 0.58,
    image: dj("mobile-accessories/selfie-lamp-with-iphone/1.webp"),
    images: [dj("mobile-accessories/selfie-lamp-with-iphone/1.webp")],
    colors: [{ name: "Studio Black", hex: "#1F2428" }],
    description:
      "Essential studio lighting kit for Facebook live sellers, YouTubers, and makeup creators featuring 3 color temperature modes and 10 brightness levels.",
    specs: {
      RingSize: "10 Inch (26 cm)",
      Modes: "Warm / Neutral / Cool",
      Power: "USB 5V Plug-and-Play",
    },
    supplierOrigin: "Yiwu, China",
  },
  {
    id: "gad-07",
    slug: "portable-external-usb3-drive",
    title: "USB 3.0 High-Speed Portable External Hard Drive Slim Shockproof Case",
    category: "gadgets",
    price: 3850,
    moq: 2,
    weightKg: 0.28,
    image: assetPath("/images/products/fs-hdd.png"),
    images: [assetPath("/images/products/fs-hdd.png")],
    colors: [{ name: "Matte Black", hex: "#1A1D21" }],
    description:
      "Compact plug-and-play external storage enclosure supporting USB 3.0 transfer speeds up to 5 Gbps with universal Windows, macOS, and Linux compatibility.",
    specs: {
      Interface: "USB 3.0 (Backwards USB 2.0)",
      TransferSpeed: "Up to 5 Gbps",
      Dimensions: "11.0 × 8.2 × 1.5 cm",
    },
    supplierOrigin: "Shenzhen, China",
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getSuggestedProducts(
  excludeId?: string,
  preferredCategory?: CategorySlug,
  limit = 10
): Product[] {
  const pool = PRODUCTS.filter((p) => p.id !== excludeId);
  const prioritized = preferredCategory
    ? [
        ...pool.filter((p) => p.category === preferredCategory),
        ...pool.filter((p) => p.category !== preferredCategory),
      ]
    : pool;
  // Deterministic interleaving for crisp visual variety
  const result: Product[] = [];
  let idx = 0;
  while (result.length < Math.min(limit, prioritized.length)) {
    const candidate = prioritized[idx % prioritized.length];
    if (!result.includes(candidate)) result.push(candidate);
    idx += preferredCategory ? 1 : 3;
    if (idx > prioritized.length * 4) break;
  }
  return result;
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.replace("-", " ").toLowerCase().includes(q) ||
      p.supplierOrigin.toLowerCase().includes(q) ||
      p.colors.some((c) => c.name.toLowerCase().includes(q))
  );
}
