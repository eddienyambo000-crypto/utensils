import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/brand";
import Reveal from "@/components/site/Reveal";

export default function Categories() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-[var(--spacing-section)]">
      <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label mb-3">01 — The collection</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05]">
            Four families.
            <br />
            <span className="text-ash">One standard.</span>
          </h2>
        </div>
        <Link
          href="/shop"
          className="group inline-flex items-center gap-2 text-sm text-porcelain-dim hover:text-champagne transition-colors"
        >
          View all products
          <svg className="transition-transform group-hover:translate-x-1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 90}>
            <Link
              href={`/shop?c=${c.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] border border-white/8 bg-obsidian-elev shadow-lux"
            >
              <Image
                src={`/products/${c.slug}.svg`}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="label !text-[0.6rem] mb-2 transition-colors group-hover:text-champagne">
                  {c.tagline}
                </p>
                <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                <p className="mt-1 max-w-[26ch] text-xs leading-relaxed text-ash opacity-0 translate-y-2 transition-[opacity,transform] duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {c.blurb}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
