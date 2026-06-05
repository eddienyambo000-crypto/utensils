import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";

export default async function Featured() {
  const products = await getFeaturedProducts(4);

  return (
    <section className="border-y border-white/8 bg-obsidian-soft py-[var(--spacing-section)]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label mb-3">02 — Signatures</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05]">
              The pieces people
              <br />
              <span className="text-ash">come back for.</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-sm text-porcelain-dim hover:text-champagne transition-colors"
          >
            Shop everything
            <svg className="transition-transform group-hover:translate-x-1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
