"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export default function AddToCartButton({
  product,
  qty = 1,
  full = false,
  className = "",
}: {
  product: Product;
  qty?: number;
  full?: boolean;
  className?: string;
}) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock <= 0;

  function handle() {
    if (soldOut) return;
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <button
      onClick={handle}
      disabled={soldOut}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
        soldOut
          ? "border border-white/12 text-ash"
          : "bg-porcelain text-obsidian hover:bg-champagne"
      } ${full ? "w-full" : ""} ${className}`}
      aria-live="polite"
    >
      {soldOut ? "Sold out" : added ? "Added ✓" : "Add to cart"}
    </button>
  );
}
