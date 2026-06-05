"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { CATEGORIES, type CategorySlug } from "@/lib/brand";
import ProductCard from "@/components/site/ProductCard";

const FILTERS = [{ slug: "all", name: "All" }, ...CATEGORIES] as const;

export default function ShopGrid({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initial = (params.get("c") as CategorySlug | "all") ?? "all";
  const [active, setActive] = useState<string>(initial);

  useEffect(() => {
    setActive(params.get("c") ?? "all");
  }, [params]);

  const filtered = useMemo(
    () =>
      active === "all"
        ? products
        : products.filter((p) => p.category === active),
    [active, products],
  );

  function select(slug: string) {
    setActive(slug);
    const q = slug === "all" ? "" : `?c=${slug}`;
    router.replace(`${pathname}${q}`, { scroll: false });
  }

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f.slug}
            onClick={() => select(f.slug)}
            className={`rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 ${
              active === f.slug
                ? "border-champagne/60 bg-champagne/10 text-champagne"
                : "border-white/12 text-porcelain-dim/80 hover:border-white/30 hover:text-porcelain"
            }`}
          >
            {f.name}
          </button>
        ))}
        <span className="ml-auto self-center font-mono text-xs text-ash">
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-ash">Nothing here yet — check back soon.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
