import "server-only";
import { getSupabaseAdmin } from "./supabase";
import { getAllProducts } from "./products";
import type { CartLine, Order, OrderCustomer } from "./types";

/**
 * Re-price the cart from authoritative product data so the client can never
 * dictate prices. Returns validated lines + the server-computed total.
 */
export async function repriceCart(
  rawLines: { productId: string; qty: number }[],
): Promise<{ lines: CartLine[]; total: number } | null> {
  if (!Array.isArray(rawLines) || rawLines.length === 0) return null;
  const products = await getAllProducts();
  const byId = new Map(products.map((p) => [p.id, p]));

  const lines: CartLine[] = [];
  for (const raw of rawLines) {
    const p = byId.get(raw.productId);
    const qty = Math.max(1, Math.min(99, Math.floor(raw.qty)));
    if (!p || p.stock <= 0) continue;
    lines.push({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      price_rwf: p.price_rwf,
      image: p.images[0] ?? "",
      qty,
    });
  }
  if (lines.length === 0) return null;
  const total = lines.reduce((n, l) => n + l.price_rwf * l.qty, 0);
  return { lines, total };
}

/** Persist a pending order (server-side, service role). Returns id or null. */
export async function createOrder(args: {
  customer: OrderCustomer;
  lines: CartLine[];
  total: number;
  channel: Order["channel"];
  flwRef?: string | null;
}): Promise<string | null> {
  const sb = getSupabaseAdmin();
  if (!sb) return null;
  const { data, error } = await sb
    .from("orders")
    .insert({
      customer: args.customer,
      items: args.lines,
      total_rwf: args.total,
      status: "pending",
      channel: args.channel,
      flw_ref: args.flwRef ?? null,
    })
    .select("id")
    .single();
  if (error || !data) return null;
  return data.id as string;
}

export async function markOrderPaidByRef(flwRef: string): Promise<boolean> {
  const sb = getSupabaseAdmin();
  if (!sb) return false;
  const { error } = await sb
    .from("orders")
    .update({ status: "paid" })
    .eq("flw_ref", flwRef);
  return !error;
}
