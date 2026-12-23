export type ProductCategory =
  | "SHAWLS"
  | "FOOTWEAR"
  | "OUTERWEAR"
  | "FRAGRANCES & ACCESSORIES";

export type CategoryFilter = "ALL" | ProductCategory;

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  urduTitle: string;
  category: ProductCategory;
  pricePkr: number;
  compareAtPkr?: number;
  color: string;
  colorHex: string;
  sizes: string[];
  /** Primary studio image followed by secondary hover-crossfade image and optional gallery frames */
  images: [string, string, ...string[]];
  description: string;
  fabricCare: string[];
  badge?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  urduTitle: string;
  category: ProductCategory;
  selectedSize: string;
  pricePkr: number;
  image: string;
  color: string;
  quantity: number;
}

export interface DeliveryDetails {
  customerName: string;
  mobile: string;
  city: string;
  streetAddress: string;
}

export type PriceRangeFilter = "ALL" | "UNDER_10K" | "10K_TO_20K" | "ABOVE_20K";
export type SortOption = "FEATURED" | "PRICE_ASC" | "PRICE_DESC";
