import type { CategorySlug, Product } from "@/lib/types";
import { assetPath } from "@/lib/assetPath";

const dj = (path: string) => `https://cdn.dummyjson.com/product-images/${path}`;

export const PRODUCTS: Product[] = [
  // ===================== BAG (7) =====================
  {
    id: "bag-01",
    slug: "luxury-structured-blue-tote-handbag",
    title: "Luxury Structured Faux Leather Women's Tote Handbag Wholesale Crossbody Strap",
    category: "bag",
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
    keywords: ["bag", "handbag", "tote bag", "ladies bag", "purse", "crossbody", "beg"],
  },
  {
    id: "bag-02",
    slug: "heshe-leather-shoulder-bag-bulk",
    title: "Classic Soft Leather Women's Shoulder Tote Bag Multi-Pocket Office Carryall",
    category: "bag",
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
    keywords: ["bag", "shoulder bag", "office bag", "leather bag", "tote"],
  },
  {
    id: "bag-03",
    slug: "designer-style-structured-mini-bag",
    title: "Boutique Designer-Style Quilted Structured Mini Handbag Chain Shoulder Strap",
    category: "bag",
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
    keywords: ["bag", "mini bag", "party bag", "handbag", "chain bag"],
  },
  {
    id: "bag-04",
    slug: "minimalist-white-faux-leather-backpack",
    title: "Minimalist Women's Faux Leather Travel Backpack Anti-Theft Campus Daypack",
    category: "bag",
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
    keywords: ["bag", "backpack", "travel bag", "school bag", "college bag"],
  },
  {
    id: "bag-05",
    slug: "classic-black-women-handbag",
    title: "Executive Black Structured Leather Handbag Work Tote With Pouch Insert",
    category: "bag",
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
    keywords: ["bag", "black bag", "handbag", "work tote", "purse"],
  },
  {
    id: "bag-06",
    slug: "canvas-laptop-foldsack-backpack-15",
    title: "Unisex Foldsack Canvas Laptop Backpack 15.6 Inch School & Travel Rucksack",
    category: "bag",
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
    keywords: ["bag", "laptop bag", "backpack", "canvas bag", "rucksack"],
  },
  {
    id: "bag-07",
    slug: "korean-style-everyday-shoulder-tote",
    title: "Korean Fashion Minimalist Everyday Crossbody Tote Bag Wholesale Assorted",
    category: "bag",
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
    keywords: ["bag", "korean bag", "crossbody bag", "shoulder bag"],
  },

  // ===================== WOMEN CLOTH (7) =====================
  {
    id: "women-01",
    slug: "womens-3-in-1-winter-jacket",
    title: "Women's 3-in-1 Hooded Waterproof Winter Coat Detachable Fleece Liner",
    category: "women-cloth",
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
    keywords: ["women cloth", "coat", "winter jacket", "ladies wear", "outerwear"],
  },
  {
    id: "women-02",
    slug: "womens-faux-leather-moto-jacket",
    title: "Women's Hooded Faux Leather Moto Biker Jacket Slim Fit Winter Outerwear",
    category: "women-cloth",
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
    keywords: ["women cloth", "leather jacket", "moto jacket", "ladies fashion"],
  },
  {
    id: "women-03",
    slug: "womens-striped-rain-windbreaker",
    title: "Women's Lightweight Striped Hooded Windbreaker Trench Rain Jacket Bulk",
    category: "women-cloth",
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
    keywords: ["women cloth", "windbreaker", "rain jacket", "trench coat"],
  },
  {
    id: "women-04",
    slug: "womens-elegant-black-evening-gown",
    title: "Women's Elegant Black Maxi Evening Dress Pleated Flare Boutique Collection",
    category: "women-cloth",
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
    keywords: ["women cloth", "dress", "gown", "maxi dress", "party wear"],
  },
  {
    id: "women-05",
    slug: "womens-red-black-tailored-suit",
    title: "Women's Two-Piece Red & Black Tailored Boutique Suit Set Formal Fashion",
    category: "women-cloth",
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
    keywords: ["women cloth", "suit", "two piece", "blazer", "formal dress"],
  },
  {
    id: "women-06",
    slug: "womens-blue-summer-frock",
    title: "Women's Casual Blue Printed Summer Frock Flared Midi Dress Wholesale",
    category: "women-cloth",
    price: 740,
    moq: 5,
    weightKg: 0.28,
    image: dj("tops/blue-frock/1.webp"),
    images: [dj("tops/blue-frock/1.webp"), dj("tops/blue-frock/2.webp")],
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
    keywords: ["women cloth", "frock", "dress", "summer dress", "tops"],
  },
  {
    id: "women-07",
    slug: "womens-tartan-plaid-casual-dress",
    title: "Women's Checkered Tartan Casual Day Dress Soft Cotton Blend Bulk Pack",
    category: "women-cloth",
    price: 820,
    moq: 4,
    weightKg: 0.34,
    image: dj("tops/tartan-dress/1.webp"),
    images: [dj("tops/tartan-dress/1.webp"), dj("tops/tartan-dress/2.webp")],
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
    keywords: ["women cloth", "tartan dress", "casual dress", "cotton dress"],
  },

  // ===================== T-SHIRT (7) =====================
  {
    id: "tee-01",
    slug: "graphic-cotton-tshirt-mens",
    title: "Men's Heavyweight Combed Cotton Printed Crew Neck T-Shirt Summer Stock",
    category: "t-shirt",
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
      "Breathable 210 GSM combed cotton graphic T-shirt featuring crack-resistant screen print and pre-shrunk collar ribbing built for long wear.",
    specs: {
      Fabric: "210 GSM Combed Cotton",
      Neckline: "Crew Ribbed Collar",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Guangzhou, China",
    keywords: ["t-shirt", "t shirt", "tshirt", "t shart", "tshart", "tee", "cotton tee"],
  },
  {
    id: "tee-02",
    slug: "mens-slim-fit-raglan-tee",
    title: "Men's Contrast Raglan Sleeve Slim Fit Cotton T-Shirt Wholesale Lot",
    category: "t-shirt",
    price: 440,
    moq: 6,
    weightKg: 0.22,
    image: assetPath("/images/products/fs-men-raglan.png"),
    images: [assetPath("/images/products/fs-men-raglan.png")],
    colors: [
      { name: "White / Black", hex: "#2A2D34" },
      { name: "Gray / Navy", hex: "#354B66" },
    ],
    description:
      "Classic baseball-inspired raglan Henley T-shirt with three-button placket and breathable stretch cotton jersey fabric.",
    specs: {
      Fabric: "95% Cotton / 5% Spandex",
      Fit: "Athletic Slim",
      Sizes: "M, L, XL",
    },
    supplierOrigin: "Guangzhou, China",
    keywords: ["t-shirt", "t shirt", "tshirt", "t shart", "raglan", "henley"],
  },
  {
    id: "tee-03",
    slug: "mens-casual-slim-long-sleeve",
    title: "Men's Solid Soft Knit Long Sleeve T-Shirt Pullover Basic Wholesale",
    category: "t-shirt",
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
      "Clean everyday slim-fit long sleeve cotton jersey T-shirt ideal for layering under jackets or solo wear during cool evenings.",
    specs: {
      Fabric: "Soft Knit Cotton Blend",
      Neckline: "Round Neck",
      Sizes: "M, L, XL, XXL",
    },
    supplierOrigin: "Hangzhou, China",
    keywords: ["t-shirt", "t shirt", "tshirt", "t shart", "full sleeve", "long sleeve"],
  },
  {
    id: "tee-04",
    slug: "mens-short-sleeve-summer-shirt",
    title: "Men's Breathable Short Sleeve Linen-Blend Casual T-Shirt Summer Collection",
    category: "t-shirt",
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
    keywords: ["t-shirt", "t shirt", "t shart", "half sleeve", "summer shirt"],
  },
  {
    id: "tee-05",
    slug: "blue-black-check-flannel-shirt",
    title: "Men's Brushed Cotton Check Flannel Casual Shirt Wholesale Stock",
    category: "t-shirt",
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
    keywords: ["shirt", "shart", "check shirt", "flannel", "t-shirt", "t shart"],
  },
  {
    id: "tee-06",
    slug: "classic-man-plaid-shirt",
    title: "Men's Classic Tartan Plaid Button-Down Casual Shirt Smart Everyday Wear",
    category: "t-shirt",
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
    keywords: ["shirt", "shart", "plaid shirt", "casual shirt", "t-shirt"],
  },
  {
    id: "tee-07",
    slug: "mens-cotton-casual-jacket",
    title: "Men's Casual Overshirt Cotton Stand-Collar Layering Top Wholesale",
    category: "t-shirt",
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
      "Heavyweight wind-resistant cotton twill overshirt jacket lined with soft brushed flannel. Features zippered chest pocket, rib-knit cuffs, and smooth brass zipper.",
    specs: {
      Shell: "100% Cotton Twill",
      Lining: "Thermal Soft Fleece",
      Sizes: "L, XL, XXL, 3XL",
      Season: "Autumn / Winter",
    },
    supplierOrigin: "Shishi, China",
    keywords: ["t-shirt", "overshirt", "jacket", "mens wear", "casual top"],
  },

  // ===================== FOOD (7) =====================
  {
    id: "food-01",
    slug: "pure-natural-honey-jar-500g",
    title: "Pure Natural Multiflora Blossom Honey Glass Jar 500g Wholesale Carton",
    category: "food",
    price: 680,
    moq: 6,
    weightKg: 0.65,
    image: dj("groceries/honey-jar/1.webp"),
    images: [dj("groceries/honey-jar/1.webp")],
    colors: [{ name: "Golden Raw", hex: "#D49B2A" }],
    description:
      "Unprocessed golden wildflower honey bottled in sealed food-grade glass jars with tamper-proof lids. High-demand grocery and wellness staple.",
    specs: {
      NetWeight: "500 g",
      Grade: "100% Pure Multiflora",
      ShelfLife: "24 Months",
      Packaging: "Foam-Protected Export Carton",
    },
    supplierOrigin: "Shandong, China",
    keywords: ["food", "honey", "grocery", "organic food", "modhu", "khabar"],
  },
  {
    id: "food-02",
    slug: "instant-roasted-coffee-jar",
    title: "Premium Classic Roasted Instant Coffee Glass Jar 200g Bulk Supply",
    category: "food",
    price: 540,
    moq: 6,
    weightKg: 0.42,
    image: dj("groceries/nescafe-coffee/1.webp"),
    images: [dj("groceries/nescafe-coffee/1.webp")],
    colors: [{ name: "Classic Roast", hex: "#5C3A21" }],
    description:
      "Rich aromatic medium-dark freeze-dried instant coffee designed for cafes, offices, and retail grocery shelves across Bangladesh.",
    specs: {
      NetWeight: "200 g",
      Roast: "Medium-Dark Classic",
      ShelfLife: "18 Months",
    },
    supplierOrigin: "Guangzhou, China",
    keywords: ["food", "coffee", "drink", "beverage", "instant coffee"],
  },
  {
    id: "food-03",
    slug: "refined-cooking-oil-bottle",
    title: "Refined Pure Vegetable Cooking Oil 1L Leak-Seal Kitchen Pantry Bottle",
    category: "food",
    price: 390,
    moq: 8,
    weightKg: 0.96,
    image: dj("groceries/cooking-oil/1.webp"),
    images: [dj("groceries/cooking-oil/1.webp")],
    colors: [{ name: "Golden Clear", hex: "#E5B94C" }],
    description:
      "Light cholesterol-free refined cooking oil suitable for everyday frying and sautéing. Packed with double-seal screw caps for safe bulk transit.",
    specs: {
      Volume: "1 Liter",
      Type: "Refined Vegetable Oil",
      ShelfLife: "18 Months",
    },
    supplierOrigin: "Qingdao, China",
    keywords: ["food", "oil", "cooking oil", "grocery", "kitchen"],
  },
  {
    id: "food-04",
    slug: "premium-long-grain-rice-pack",
    title: "Premium Long Grain Aromatic White Rice 2KG Sealed Wholesale Bag",
    category: "food",
    price: 420,
    moq: 8,
    weightKg: 2.0,
    image: dj("groceries/rice/1.webp"),
    images: [dj("groceries/rice/1.webp")],
    colors: [{ name: "Natural White", hex: "#EFECE6" }],
    description:
      "Selected aged long-grain aromatic white rice vacuum-packed to preserve freshness and grain integrity during sea or air shipping.",
    specs: {
      NetWeight: "2.0 KG",
      Grain: "Extra Long Aromatic",
      Packaging: "Moisture-Lock Pouch",
    },
    supplierOrigin: "Harbin, China",
    keywords: ["food", "rice", "grocery", "staple", "chal"],
  },
  {
    id: "food-05",
    slug: "whey-protein-powder-tub",
    title: "High-Protein Nutrition Blend Powder 900g Sealed Tub Fitness Wholesale",
    category: "food",
    price: 2250,
    moq: 3,
    weightKg: 0.98,
    image: dj("groceries/protein-powder/1.webp"),
    images: [dj("groceries/protein-powder/1.webp")],
    colors: [
      { name: "Vanilla Cream", hex: "#F0E6D2" },
      { name: "Rich Cocoa", hex: "#5C3D2E" },
    ],
    description:
      "Easy-mixing whey nutrition protein powder formulated for gyms, athletes, and health supplement shops looking for bulk margins.",
    specs: {
      NetWeight: "900 g",
      Servings: "30 Scoops",
      ProteinPerScoop: "24 g",
    },
    supplierOrigin: "Shanghai, China",
    keywords: ["food", "protein", "powder", "nutrition", "supplement", "gym"],
  },
  {
    id: "food-06",
    slug: "fresh-fruit-juice-pack",
    title: "100% Pure Tropical Fruit Juice 1L Family Pack Wholesale Beverage Carton",
    category: "food",
    price: 240,
    moq: 12,
    weightKg: 1.05,
    image: dj("groceries/juice/1.webp"),
    images: [dj("groceries/juice/1.webp")],
    colors: [{ name: "Citrus Orange", hex: "#F59E0B" }],
    description:
      "Refreshing vitamin-rich tropical fruit juice bottled in aseptic carton packs requiring zero refrigeration prior to opening.",
    specs: {
      Volume: "1 Liter",
      NoAddedSugar: "Yes",
      ShelfLife: "12 Months",
    },
    supplierOrigin: "Xiamen, China",
    keywords: ["food", "juice", "drink", "beverage", "fruit juice"],
  },
  {
    id: "food-07",
    slug: "full-cream-milk-pack",
    title: "UHT Full Cream Fresh Dairy Milk 1L Sealed Carton Grocery Wholesale",
    category: "food",
    price: 190,
    moq: 12,
    weightKg: 1.04,
    image: dj("groceries/milk/1.webp"),
    images: [dj("groceries/milk/1.webp")],
    colors: [{ name: "Pure Milk", hex: "#F8F9FA" }],
    description:
      "Calcium-rich pasteurized UHT full cream milk packaged for bakeries, coffee shops, and neighborhood grocery retailers.",
    specs: {
      Volume: "1 Liter",
      FatContent: "3.5% Full Cream",
      Packaging: "Tetra Aseptic Pack",
    },
    supplierOrigin: "Inner Mongolia, China",
    keywords: ["food", "milk", "dairy", "grocery", "drink"],
  },

  // ===================== SKIN CARE PRODUCT (7) =====================
  {
    id: "skin-01",
    slug: "shea-butter-moisture-body-wash",
    title: "Ultra-Moisture Shea Butter Hydrating Body Wash Pump Bottle 400ml Bulk",
    category: "skin-care",
    price: 590,
    moq: 6,
    weightKg: 0.48,
    image: dj("skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp"),
    images: [
      dj("skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp"),
      dj("skin-care/olay-ultra-moisture-shea-butter-body-wash/2.webp"),
    ],
    colors: [{ name: "Shea Milk", hex: "#F0DFC8" }],
    description:
      "Rich creamy body wash enriched with natural shea butter extracts for soft, hydrated skin after every shower. Leak-proof pump lock installed for cargo safety.",
    specs: {
      Volume: "400 ml",
      KeyIngredient: "Shea Butter & Vitamin B3",
      Packaging: "Leak-Sealed Pump Bottle",
    },
    supplierOrigin: "Guangzhou, China",
    keywords: ["skin care", "skincare", "body wash", "lotion", "moisturizer", "cream"],
  },
  {
    id: "skin-02",
    slug: "vaseline-body-face-lotion",
    title: "Men & Unisex Daily Moisture Body and Face Lotion 200ml Fast Absorbing",
    category: "skin-care",
    price: 460,
    moq: 6,
    weightKg: 0.25,
    image: dj("skin-care/vaseline-men-body-and-face-lotion/1.webp"),
    images: [
      dj("skin-care/vaseline-men-body-and-face-lotion/1.webp"),
      dj("skin-care/vaseline-men-body-and-face-lotion/2.webp"),
    ],
    colors: [{ name: "Fresh Hydrate", hex: "#D7E6EE" }],
    description:
      "Non-greasy micro-droplet hydrating lotion crafted for dry skin relief on both face and body. Essential year-round seller for cosmetic retailers.",
    specs: {
      Volume: "200 ml",
      SkinType: "Normal to Dry",
      Formula: "Fast Absorbing Non-Sticky",
    },
    supplierOrigin: "Guangzhou, China",
    keywords: ["skin care", "skincare", "lotion", "face cream", "moisturizer", "vaseline"],
  },
  {
    id: "skin-03",
    slug: "super-leaves-hand-soap",
    title: "Botanical Super Leaves Gentle Liquid Hand Soap 473ml Pump Dispenser",
    category: "skin-care",
    price: 490,
    moq: 6,
    weightKg: 0.52,
    image: dj("skin-care/attitude-super-leaves-hand-soap/1.webp"),
    images: [
      dj("skin-care/attitude-super-leaves-hand-soap/1.webp"),
      dj("skin-care/attitude-super-leaves-hand-soap/2.webp"),
    ],
    colors: [{ name: "Olive Leaf", hex: "#9EB08A" }],
    description:
      "Plant-derived soothing liquid hand cleanser formulated with natural leaf extracts to keep hands clean, soft, and nourished.",
    specs: {
      Volume: "473 ml",
      Formula: "Paraben & Sulfate Free",
      Packaging: "Locking Pump Bottle",
    },
    supplierOrigin: "Yiwu, China",
    keywords: ["skin care", "skincare", "hand soap", "cleanser", "wash", "soap"],
  },
  {
    id: "skin-04",
    slug: "translucent-setting-powder-canister",
    title: "Silky Matte Translucent Loose Setting Powder Canister Oil Control Finish",
    category: "skin-care",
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
    keywords: ["skin care", "skincare", "powder", "beauty", "oil control", "makeup"],
  },
  {
    id: "skin-05",
    slug: "velvet-matte-red-lipstick",
    title: "Velvet Matte Moisturizing Lip Care Lipstick Long-Lasting Pigment Bulk",
    category: "skin-care",
    price: 290,
    moq: 12,
    weightKg: 0.06,
    image: dj("beauty/red-lipstick/1.webp"),
    images: [dj("beauty/red-lipstick/1.webp")],
    colors: [
      { name: "Classic Crimson", hex: "#A81E2B" },
      { name: "Terracotta Nude", hex: "#B06150" },
      { name: "Berry Rose", hex: "#8B3A54" },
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
    keywords: ["skin care", "skincare", "lipstick", "lip care", "beauty", "cosmetic"],
  },
  {
    id: "skin-06",
    slug: "eyeshadow-palette-with-mirror",
    title: "18-Shade Matte & Shimmer Beauty Care Eyeshadow Palette With Mirror",
    category: "skin-care",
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
    keywords: ["skin care", "beauty", "cosmetics", "eyeshadow", "makeup palette"],
  },
  {
    id: "skin-07",
    slug: "floral-bloom-eau-de-parfum",
    title: "Botanical Floral Body Mist & Eau De Parfum Glass Bottle 100ml Bulk",
    category: "skin-care",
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
    keywords: ["skin care", "perfume", "body mist", "fragrance", "beauty"],
  },

  // ===================== SUNGLASS (7) =====================
  {
    id: "eye-01",
    slug: "polarized-black-wayfarer-sunglasses",
    title: "UV400 Polarized Matte Black Square Sunglass Unisex Travel Eyewear Bulk",
    category: "sunglass",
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
    keywords: ["sunglass", "sunglasses", "glasses", "chasma", "shades", "eyewear"],
  },
  {
    id: "eye-02",
    slug: "classic-aviator-style-sunglasses",
    title: "Classic Retro Metal Bridge Sunglass Dark Gradient Lens Wholesale Lot",
    category: "sunglass",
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
    keywords: ["sunglass", "aviator", "retro glasses", "chasma", "shades"],
  },
  {
    id: "eye-03",
    slug: "green-and-black-sport-glasses",
    title: "Green & Black Two-Tone Polarized Sport Driving Sunglass Wholesale Pack",
    category: "sunglass",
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
    keywords: ["sunglass", "sport sunglass", "driving glasses", "bike glass"],
  },
  {
    id: "eye-04",
    slug: "fashion-party-tinted-sunglasses",
    title: "Trendy Colored Lens Festival & Party Sunglass Fashion Eyewear Assortment",
    category: "sunglass",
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
    keywords: ["sunglass", "party glasses", "fashion sunglass", "tinted shades"],
  },
  {
    id: "eye-05",
    slug: "vintage-round-uv400-sunglasses",
    title: "Vintage Round Frame UV400 Sunglass Minimalist Unisex Summer Eyewear",
    category: "sunglass",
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
    keywords: ["sunglass", "round sunglass", "summer glasses", "uv400"],
  },
  {
    id: "eye-06",
    slug: "anti-blue-light-computer-glasses",
    title: "Slim Acetate UV400 Streetwear Driving Sunglass Matte Frame Series",
    category: "sunglass",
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
    keywords: ["sunglass", "black sunglass", "matte glasses", "streetwear"],
  },
  {
    id: "eye-07",
    slug: "luxury-metal-temple-shades",
    title: "Executive Metal Temple Sunglass Hard-Case Ready Wholesale Carton",
    category: "sunglass",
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
    keywords: ["sunglass", "luxury sunglass", "metal frame", "polarized"],
  },

  // ===================== WATCH (7) =====================
  {
    id: "watch-01",
    slug: "brown-leather-strap-quartz-watch",
    title: "Classic Brown Leather Strap Quartz Dress Watch Slim Alloy Case Men's Bulk",
    category: "watch",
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
    keywords: ["watch", "wristwatch", "leather watch", "ghori", "mens watch"],
  },
  {
    id: "watch-02",
    slug: "master-collection-steel-watch",
    title: "Luxury Silver Steel Automatic-Style Chronograph Watch Date Window Men's",
    category: "watch",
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
    keywords: ["watch", "steel watch", "chronograph", "silver watch", "ghori"],
  },
  {
    id: "watch-03",
    slug: "cellini-black-dial-dress-watch",
    title: "Men's Black Dial Rose Accent Slim Formal Wristwatch Leather Strap Wholesale",
    category: "watch",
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
    keywords: ["watch", "black watch", "formal watch", "dress watch"],
  },
  {
    id: "watch-04",
    slug: "steel-diver-bezel-sport-watch",
    title: "Men's Stainless Steel Rotating Bezel Diver Style Wristwatch Luminous Hands",
    category: "watch",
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
    keywords: ["watch", "diver watch", "sport watch", "stainless steel watch"],
  },
  {
    id: "watch-05",
    slug: "womens-automatic-steel-watch",
    title: "Women's Minimalist Silver Stainless Steel Bracelet Watch Elegant Daily Wear",
    category: "watch",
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
    keywords: ["watch", "women watch", "ladies watch", "silver watch"],
  },
  {
    id: "watch-06",
    slug: "womens-gold-bracelet-fashion-watch",
    title: "Women's Gold-Tone Luxury Mesh Bracelet Dress Watch Gift Box Wholesale",
    category: "watch",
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
    keywords: ["watch", "gold watch", "ladies watch", "gift watch"],
  },
  {
    id: "watch-07",
    slug: "womens-classic-leather-wristwatch",
    title: "Women's Classic Slim Leather Strap Everyday Quartz Wristwatch Bulk Pack",
    category: "watch",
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
    keywords: ["watch", "women watch", "leather watch", "everyday watch"],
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

// =========================================================================
// Smart fuzzy + typo + Banglish synonym search
// e.g. "t shart", "tshart", "t-shart", "t shirt", "tshirt", "tee", "shart"
// all immediately match T-Shirt products!
// =========================================================================

const CATEGORY_ALIASES: Record<CategorySlug, string[]> = {
  bag: [
    "bag",
    "bags",
    "beg",
    "begs",
    "handbag",
    "handbags",
    "tote",
    "purse",
    "backpack",
    "rucksack",
    "crossbody",
    "schoolbag",
    "laptopbag",
    "ladiesbag",
  ],
  "women-cloth": [
    "women",
    "woman",
    "womens",
    "lady",
    "ladies",
    "cloth",
    "clothes",
    "clothing",
    "wear",
    "dress",
    "dresses",
    "gown",
    "frock",
    "coat",
    "jacket",
    "suit",
    "jama",
    "kapur",
    "kapor",
    "kurti",
    "tops",
  ],
  "t-shirt": [
    "tshirt",
    "tshart",
    "t-shirt",
    "t shirt",
    "t shart",
    "t-shart",
    "teeshirt",
    "tee",
    "tees",
    "shirt",
    "shart",
    "sart",
    "polo",
    "jersey",
    "flannel",
    "plaid",
    "raglan",
    "men",
    "mens",
    "gents",
    "genji",
    "genjee",
  ],
  food: [
    "food",
    "foods",
    "fud",
    "grocery",
    "groceries",
    "honey",
    "modhu",
    "coffee",
    "kofi",
    "oil",
    "tel",
    "rice",
    "chal",
    "protein",
    "juice",
    "milk",
    "dudh",
    "drink",
    "drinks",
    "snack",
    "khabar",
  ],
  "skin-care": [
    "skincare",
    "skin care",
    "skin",
    "care",
    "cream",
    "lotion",
    "wash",
    "bodywash",
    "soap",
    "facewash",
    "serum",
    "moisturizer",
    "beauty",
    "cosmetic",
    "cosmetics",
    "makeup",
    "lipstick",
    "powder",
    "eyeshadow",
    "perfume",
    "parfum",
  ],
  sunglass: [
    "sunglass",
    "sunglasses",
    "sun glass",
    "sun glasses",
    "sanglass",
    "sanglas",
    "sunglas",
    "glass",
    "glasses",
    "eyewear",
    "shades",
    "goggles",
    "chasma",
    "chosma",
  ],
  watch: [
    "watch",
    "watches",
    "woch",
    "watc",
    "ghori",
    "ghory",
    "wristwatch",
    "wrist watch",
    "smartwatch",
    "clock",
    "timepiece",
    "strap",
  ],
};

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactText(input: string): string {
  return normalizeText(input).replace(/\s+/g, "");
}

// Common phonetic typo normalization for fast Banglish/English matching
function canonicalizeToken(token: string): string {
  return token
    .replace(/^shart$/, "shirt")
    .replace(/^tshart$/, "tshirt")
    .replace(/^sart$/, "shirt")
    .replace(/^tsart$/, "tshirt")
    .replace(/^begs?$/, "bag")
    .replace(/^woch(es)?$/, "watch")
    .replace(/^fud$/, "food")
    .replace(/^sanglas+$/, "sunglass")
    .replace(/^sunglas+$/, "sunglass")
    .replace(/^chasma$/, "sunglass")
    .replace(/^chosma$/, "sunglass")
    .replace(/^ghory?i$/, "watch")
    .replace(/^genje+$/, "tshirt")
    .replace(/^genji$/, "tshirt")
    .replace(/^modhu$/, "honey")
    .replace(/^khabar$/, "food")
    .replace(/^dudh$/, "milk")
    .replace(/^kapor$/, "cloth")
    .replace(/^kapur$/, "cloth");
}

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function getMatchedCategories(rawQuery: string): Set<CategorySlug> {
  const norm = normalizeText(rawQuery);
  const compact = compactText(rawQuery);
  const tokens = norm.split(" ").filter(Boolean).map(canonicalizeToken);
  const matched = new Set<CategorySlug>();

  (Object.entries(CATEGORY_ALIASES) as Array<[CategorySlug, string[]]>).forEach(
    ([slug, aliases]) => {
      for (const alias of aliases) {
        const aliasCompact = compactText(alias);
        if (
          compact === aliasCompact ||
          (compact.length >= 3 && aliasCompact.includes(compact)) ||
          (aliasCompact.length >= 3 && compact.includes(aliasCompact)) ||
          tokens.some(
            (t) =>
              t === aliasCompact ||
              (t.length >= 4 && editDistance(t, aliasCompact) <= 1)
          )
        ) {
          matched.add(slug);
          break;
        }
      }
      // Also fuzzy check combined query like "tshart" vs "tshirt"
      if (compact.length >= 4 && editDistance(compact, compactText(slug)) <= 1) {
        matched.add(slug);
      }
    }
  );

  return matched;
}

export function searchProducts(query: string): Product[] {
  const norm = normalizeText(query);
  if (!norm) return PRODUCTS;

  const compact = compactText(query);
  const rawTokens = norm.split(" ").filter(Boolean);
  const canonicalTokens = rawTokens.map(canonicalizeToken);
  const joinedCanonical = canonicalTokens.join("");
  const matchedCategories = getMatchedCategories(query);

  // If the entire query directly names a known category/alias (e.g. "t shart", "t-shirt",
  // "bag", "beg", "women cloth", "skin care", "food", "sunglass", "chasma", "watch", "ghori"),
  // return strictly that category's products first (no noisy unrelated matches).
  const isStrictCategoryQuery =
    matchedCategories.size === 1 &&
    (compact.length <= 16 ||
      Object.values(CATEGORY_ALIASES).some((aliases) =>
        aliases.some((a) => {
          const ac = compactText(a);
          return ac === compact || ac === joinedCanonical;
        })
      ));

  const scored: Array<{ product: Product; score: number }> = [];

  for (const product of PRODUCTS) {
    const titleNorm = normalizeText(product.title);
    const titleCompact = compactText(product.title);
    const catNorm = normalizeText(product.category.replace("-", " "));
    const originNorm = normalizeText(product.supplierOrigin);
    const colorNorm = normalizeText(product.colors.map((c) => c.name).join(" "));
    const keywordNorm = normalizeText((product.keywords ?? []).join(" "));
    const haystack = `${titleNorm} ${catNorm} ${originNorm} ${colorNorm} ${keywordNorm}`;
    const hayTokens = haystack.split(" ").filter(Boolean);
    const titleTokens = titleNorm.split(" ").filter(Boolean);

    let score = 0;

    // Exact phrase match in title / keywords
    if (
      (norm.length >= 3 && titleNorm.includes(norm)) ||
      (compact.length >= 3 && titleCompact.includes(compact))
    ) {
      score += 100;
    }
    if (
      (norm.length >= 3 && keywordNorm.includes(norm)) ||
      (compact.length >= 3 && compactText(keywordNorm).includes(compact))
    ) {
      score += 80;
    }

    // Category alias match
    if (matchedCategories.has(product.category)) {
      score += 70;
    }

    // Word-level & fuzzy match (skip single-letter tokens like "t" to avoid matching everything!)
    for (let i = 0; i < rawTokens.length; i++) {
      const rt = rawTokens[i];
      const ct = canonicalTokens[i];
      if (ct.length < 2) continue;

      const exactTitleWord = titleTokens.some((tt) => tt === rt || tt === ct);
      const prefixTitleWord =
        ct.length >= 3 &&
        titleTokens.some((tt) => tt.startsWith(rt) || tt.startsWith(ct));
      const exactHayWord = hayTokens.some((ht) => ht === rt || ht === ct);

      if (exactTitleWord) {
        score += 35;
      } else if (prefixTitleWord) {
        score += 22;
      } else if (exactHayWord) {
        score += 20;
      } else if (ct.length >= 4) {
        const fuzzyHit = hayTokens.some(
          (ht) => ht.length >= 4 && editDistance(ct, ht) <= 1
        );
        if (fuzzyHit) score += 12;
      }
    }

    if (isStrictCategoryQuery && !matchedCategories.has(product.category)) {
      continue;
    }

    if (score > 0) {
      scored.push({ product, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.product);
}
