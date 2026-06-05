import type { CategorySlug } from "./brand";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price_rwf: number;
  compare_at_rwf: number | null; // optional "was" price for sale display
  short_desc: string;
  description: string;
  specs: Record<string, string>;
  images: string[]; // URLs (Supabase storage or remote)
  glb_url: string | null; // 3D model for the product viewer
  material: string | null;
  stock: number;
  featured: boolean;
  created_at?: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  price_rwf: number;
  image: string;
  qty: number;
}

export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled";

export interface OrderCustomer {
  name: string;
  phone: string;
  email?: string;
  address: string;
  note?: string;
}

export interface Order {
  id: string;
  customer: OrderCustomer;
  items: CartLine[];
  total_rwf: number;
  status: OrderStatus;
  channel: "flutterwave" | "whatsapp";
  flw_ref: string | null;
  created_at: string;
}
