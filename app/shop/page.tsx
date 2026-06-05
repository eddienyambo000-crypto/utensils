import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProducts } from "@/lib/products";
import ShopGrid from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse the full Oreste Utensil collection — cookware, cutlery, tableware and kitchen tools, delivered across Kigali.",
};

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8 pt-[120px] pb-[var(--spacing-section)]">
      <header className="mb-12">
        <p className="label mb-3">The collection</p>
        <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1]">
          Every piece, <span className="text-ash">one place.</span>
        </h1>
        <p className="mt-5 max-w-xl leading-[1.7] text-porcelain-dim/80">
          Built to outlast trends. Filter by family, tap any piece to explore it
          in detail, and check out with MoMo or card.
        </p>
      </header>

      <Suspense fallback={<div className="py-20 text-center text-ash">Loading…</div>}>
        <ShopGrid products={products} />
      </Suspense>
    </div>
  );
}
