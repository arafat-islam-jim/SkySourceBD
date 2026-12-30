export const BRAND = {
  name: "SkySource BD",
  shortName: "SkySource",
  tagline: "One Stop Global Sourcing Solution In Bangladesh",
  footerHeading: "Explore Our Brands... Think to the Sky.",
  description:
    "Your trusted B2B wholesale product sourcing partner in Bangladesh. We connect resellers, retailers, and small business owners directly with verified factories in China — complete with transparent pricing, customs clearance, and door-to-door air & sea delivery.",
  copyrightYear: 2025,
  contact: {
    address: "House 24, Road 11, Sector 4, Uttara, Dhaka-1230, Bangladesh",
    email: "support@skysourcebd.com",
    phone: "+880 1700-123456",
    hours: "Sat – Thu, 9:30 AM – 8:00 PM (BST)",
    mapUrl: "https://maps.google.com/?q=Uttara+Sector+4+Dhaka+Bangladesh",
  },
  social: {
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
  },
  shipping: {
    airRatePerKg: 780, // BDT per KG (China to BD by Air, 7-12 days)
    seaRatePerKg: 240, // BDT per KG (China to BD by Sea, 35-50 days)
    airEta: "7–12 Business Days",
    seaEta: "35–50 Business Days",
  },
  delivery: {
    insideDhaka: 70,
    outsideDhaka: 120,
  },
  advancePaymentPercent: 70,
} as const;
