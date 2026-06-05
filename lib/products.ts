import "server-only";
import type { Product } from "./types";
import { SEED_PRODUCTS } from "./seed";
import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { CategorySlug } from "./brand";

/**
 * Product data layer. Uses Supabase when configured, otherwise the local seed
 * catalog. Every page imports from here, so flipping to the DB is a no-op for
 * the UI once env vars are set and the `products` table is seeded.
 */

async function fromSupabase(): Promise<Product[] | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("products")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (error || !data) return null;
  return data as Product[];
}

export async function getAllProducts(): Promise<Product[]> {
  if (isSupabaseConfigured) {
    const rows = await fromSupabase();
    if (rows && rows.length) return rows;
  }
  return SEED_PRODUCTS;
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const all = await getAllProducts();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getProductsByCategory(
  category: CategorySlug,
): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.category === category);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug);
}

export async function getRelatedProducts(
  product: Product,
  limit = 3,
): Promise<Product[]> {
  const all = await getAllProducts();
  return all
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
