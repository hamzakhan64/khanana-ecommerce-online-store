import { CategoryFilter, Product } from "@/types/product";

export const CATEGORIES: CategoryFilter[] = [
  "ALL",
  "SHAWLS",
  "FOOTWEAR",
  "OUTERWEAR",
  "FRAGRANCES & ACCESSORIES",
];

/**
 * Typed catalog seed data for Khanana | خانانہ.
 * Structured as an isolated repository boundary so PostgreSQL / Drizzle / Prisma
 * can replace these selectors later without refactoring UI components.
 */
export const PRODUCTS: Product[] = [
  {
    id: "khn-shawl-maroon",
    slug: "royal-maroon-heritage-wool-shawl",
    sku: "KHN-SHW-001",
    name: "Royal Maroon Heritage Wool Shawl",
    urduTitle: "شاہی عنابی اونی شال",
    category: "SHAWLS",
    pricePkr: 14500,
    compareAtPkr: 16500,
    color: "Royal Maroon",
    colorHex: "#5A1A24",
    sizes: ["Standard 2.5m"],
    images: [
      "/images/WhatsApp Image 2026-12-05 at 12.48.06 PM.jpeg",
      "/images/WhatsApp Image 2026-12-05 at 12.48.06 PM (1).jpeg",
    ],
    badge: "SIGNATURE HERITAGE",
    description:
      "Hand-loomed from pure northern mountain wool in a deep royal maroon weave. Finished with a subtle woven border and hand-knotted fringe in a generous 2.5-meter winter drape.",
    fabricCare: [
      "100% Pure Combed Mountain Wool",
      "Dimensions: 2.5m × 1.25m (Standard Full Length)",
      "Woven border & hand-knotted fringe",
      "Dry clean only; store folded in breathable cotton",
    ],
  },
  {
    id: "khn-shawl-brown",
    slug: "chocolate-brown-original-wool-shawl",
    sku: "KHN-SHW-002",
    name: "Chocolate Brown Original Wool Shawl",
    urduTitle: "چاکلیٹ براؤن اصلی اونی شال",
    category: "SHAWLS",
    pricePkr: 13800,
    color: "Chocolate Brown",
    colorHex: "#432B1D",
    sizes: ["Standard 2.5m"],
    images: [
      "/images/WhatsApp Image 2026-12-05 at 12.48.03 PM (3).jpeg",
      "/images/WhatsApp Image 2026-12-05 at 12.48.04 PM.jpeg",
    ],
    badge: "BESTSELLER",
    description:
      "Our foundational earth-toned wool shawl woven with dense matte twill structure for wind resistance without excess bulk. Designed to pair effortlessly with kameez shalwar and winter layers.",
    fabricCare: [
      "100% Original Swat-Loomed Wool",
      "Dimensions: 2.5m × 1.25m (Standard Full Length)",
      "Geometric motif border weave",
      "Dry clean recommended; steam press on low wool setting",
    ],
  },
  {
    id: "khn-shawl-ivory",
    slug: "ivory-cream-classic-wool-shawl",
    sku: "KHN-SHW-003",
    name: "Ivory Cream Classic Wool Shawl",
    urduTitle: "آئیوری کریم کلاسک اونی شال",
    category: "SHAWLS",
    pricePkr: 15200,
    color: "Ivory Cream",
    colorHex: "#E8E0CE",
    sizes: ["Standard 2.5m"],
    images: [
      "/images/WhatsApp Image 2026-12-05 at 12.48.04 PM (1).jpeg",
      "/images/WhatsApp Image 2026-12-05 at 12.48.04 PM (2).jpeg",
    ],
    badge: "CEREMONIAL EDIT",
    description:
      "Natural ivory pure wool elevated by signature heritage border detailing and hand-knotted fringe ends. Crafted for winter gatherings, nikkah ceremonies, and refined evening wear.",
    fabricCare: [
      "100% Fine Natural Ivory Wool",
      "Dimensions: 2.5m × 1.25m (Standard Full Length)",
      "Heritage multi-thread woven pallu & fringe",
      "Specialist dry clean only",
    ],
  },
  {
    id: "khn-chappal-tan",
    slug: "handcrafted-tan-suede-peshawari-chappal",
    sku: "KHN-FTW-004",
    name: "Handcrafted Tan Suede Peshawari Chappal",
    urduTitle: "ہاتھ سے بنی ٹین سویڈ پشاوری چپل",
    category: "FOOTWEAR",
    pricePkr: 8900,
    compareAtPkr: 9800,
    color: "Tan Suede",
    colorHex: "#9C6B3B",
    sizes: ["40", "41", "42", "43", "44"],
    images: [
      "/images/isolated/chappal-tan-1.jpg",
      "/images/isolated/chappal-tan-2.jpg",
      "/images/isolated/chappal-tan-3.jpg",
      "/images/WhatsApp Image 2026-12-05 at 12.48.07 PM.jpeg",
    ],
    badge: "ARTISAN CRAFT",
    description:
      "Lasted by Peshawar cobblers in supple brushed tan calf suede with brass hardware, cushioned leather footbed, and durable stitched sole for all-day comfort.",
    fabricCare: [
      "Full-grain brushed calf suede upper",
      "Cushioned vegetable-tanned leather footbed",
      "Double-stitched traction outsole",
      "Brush dry with soft suede bristle; avoid water soaking",
    ],
  },
  {
    id: "khn-loafer-charcoal",
    slug: "charcoal-suede-loafers",
    sku: "KHN-FTW-005",
    name: "Charcoal Suede Loafers",
    urduTitle: "چارکول سویڈ لوفرز",
    category: "FOOTWEAR",
    pricePkr: 11500,
    color: "Charcoal",
    colorHex: "#2A2B2E",
    sizes: ["40", "41", "42", "43", "44"],
    images: [
      "/images/isolated/loafer-charcoal-1.jpg",
      "/images/isolated/loafer-charcoal-2.jpg",
    ],
    description:
      "Streamlined architectural slip-on loafers from our Khanana showroom collection. Crafted with deep charcoal suede uppers, cushioned heel counters, and flexible stitched soles.",
    fabricCare: [
      "Supple charcoal suede finish",
      "Cushioned calfskin insole",
      "Flexible stitched sole",
      "Use cedar shoe trees between wears",
    ],
  },
  {
    id: "khn-blazer-burgundy",
    slug: "burgundy-pinstripe-double-breasted-blazer",
    sku: "KHN-OUT-006",
    name: "Burgundy Pinstripe Double-Breasted Blazer",
    urduTitle: "برگنڈی پن اسٹرائپ ڈبل بریسٹڈ بلیزر",
    category: "OUTERWEAR",
    pricePkr: 24500,
    compareAtPkr: 27000,
    color: "Burgundy",
    colorHex: "#4E1E26",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/images/isolated/blazer-burgundy-1.jpg",
      "/images/isolated/blazer-burgundy-2.jpg",
    ],
    badge: "LIMITED ATELIER",
    description:
      "Tailored six-on-two double-breasted silhouette cut from rich burgundy pinstripe wool-blend suiting. Features peak lapels, metallic-accent buttons, and structured winter shoulders.",
    fabricCare: [
      "70% Fine Wool / 30% Viscose Twill",
      "Structured half-canvas chest construction",
      "Peak lapels & dual back vents",
      "Dry clean only; hang on wide wooden shoulder hanger",
    ],
  },
  {
    id: "khn-hoodie-black",
    slug: "midnight-black-heavyweight-hoodie",
    sku: "KHN-OUT-007",
    name: "Midnight Black Heavyweight Hoodie",
    urduTitle: "مڈنائٹ بلیک ہیوی ویٹ ہڈی",
    category: "OUTERWEAR",
    pricePkr: 6400,
    color: "Midnight Black",
    colorHex: "#141414",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/images/isolated/hoodie-black-1.jpg",
      "/images/isolated/hoodie-black-2.jpg",
    ],
    description:
      "Engineered from 460 GSM combed Pakistani loopback cotton fleece in matte midnight black. Cut with dropped shoulders, structured double-lined hood, and dense ribbed cuffs.",
    fabricCare: [
      "460 GSM 100% Combed Heavyweight Cotton Fleece",
      "Double-lined self-fabric hood",
      "Pre-shrunk enzyme wash",
      "Cold gentle machine wash inside-out; dry flat",
    ],
  },
  {
    id: "khn-oud-box",
    slug: "royal-oud-attar-gift-box",
    sku: "KHN-FRG-008",
    name: "Royal Oud & Attar Gift Box",
    urduTitle: "شاہی عود اور عطر گفٹ باکس",
    category: "FRAGRANCES & ACCESSORIES",
    pricePkr: 7800,
    compareAtPkr: 8800,
    color: "Obsidian Gold",
    colorHex: "#1C1915",
    sizes: ["6-Piece Set"],
    images: [
      "/images/isolated/oud-box-1.jpg",
      "/images/isolated/oud-box-2.jpg",
    ],
    badge: "GIFT EDITION",
    description:
      "An heirloom six-piece concentrated attar and aged oud collection housed in a rigid black-and-gold presentation box straight from our Khanana fragrance atelier.",
    fabricCare: [
      "6 × 12ml Concentrated Extrait & Attar Flacons",
      "100% Alcohol-free oil-based formulation",
      "Notes: Aged Oud, Saffron, Amber, Damask Rose, Musk, Cedar",
      "Store in cool dark place away from direct sunlight",
    ],
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAvailableColors(): { color: string; colorHex: string }[] {
  const seen = new Map<string, string>();
  for (const product of PRODUCTS) {
    if (!seen.has(product.color)) {
      seen.set(product.color, product.colorHex);
    }
  }
  return Array.from(seen.entries()).map(([color, colorHex]) => ({
    color,
    colorHex,
  }));
}
