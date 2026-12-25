# SkySourceBD

One Stop Global Sourcing Solution In Bangladesh — a modern, responsive B2B wholesale e-commerce platform inspired by SkyBuyBD where Bangladeshi resellers and small business owners can source products from China in bulk.

## Tech Stack
- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** with custom deep teal (`#0E6B7E`) and bright orange (`#F58220`) design tokens
- **Lucide Icons** + **Poppins** font (`next/font/google`)
- Persistent front-end state via React Context + `localStorage`

## Key Features
- Sticky header with live autocomplete search, Image Search modal, Cart, Wishlist, and Account badges
- Fixed left category sidebar (mobile slide-in drawer) across 10 exact categories: Bags, Jewelry, Shoes, Beauty, Mens Wear, Women Wear, Eyewear, Baby Items, Watches, Gadgets
- Auto-sliding coverflow hero carousel and horizontal category carousels
- 70 wholesale products with BDT (`৳`) pricing, MOQ, per-unit weight (KG), color variants, and specs
- Working category filters & sorting drawer (`Default`, `Price Low to High`, `Price High to Low`, Min/Max Price, MOQ)
- Product Detail Page with MOQ-clamped quantity stepper, `By Air` / `By Sea` toggle, live price & 70% advance payment calculation
- Full Cart, Checkout (bKash / Nagad / Bank Transfer), Order Confirmation, Split-Screen OTP Login (`+880`, demo OTP `1234`), Wishlist, User Dashboard, Policy pages, Custom Shipping Charge estimator, and custom 404 page

## Running Locally
```bash
npm install
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000).

## Customizing the Brand
Edit `src/lib/brand.ts` to update the brand name, tagline, Dhaka office contact info, shipping rates per KG, and advance payment percentage.
