import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/site/Reveal";
import { whatsappLink } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Craft",
  description:
    "The Oreste Utensil philosophy — materials, balance and finish chosen to last a lifetime. The art of the table, made in Kigali.",
};

const VALUES = [
  {
    n: "01",
    t: "Chosen, not assembled",
    d: "We don't carry everything. Every piece is selected against a single test — would we keep it for ten years? If not, it doesn't make the shelf.",
  },
  {
    n: "02",
    t: "Materials that age well",
    d: "18/10 stainless, tri-ply bodies, seasoned cast iron, end-grain hardwood. Materials picked for how they perform on day one and on day three thousand.",
  },
  {
    n: "03",
    t: "Built for real kitchens",
    d: "Designed for the heat, the rush and the daily wash of an actual home — not a showroom. Beautiful, but never precious.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-[110px]">
      {/* Hero */}
      <section className="grain relative mx-auto max-w-[1280px] px-5 md:px-8 pb-20">
        <p className="label mb-5 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-champagne/70" /> Our craft
        </p>
        <h1 className="font-display max-w-[16ch] text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.98]">
          <span className="text-steel">Good food deserves</span>{" "}
          <span className="text-champagne-grad">good tools.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-[1.1rem] leading-[1.7] text-porcelain-dim/85">
          Oreste Utensil began with a simple frustration: the tools in most
          kitchens are either beautiful and useless, or useful and ugly. We set
          out to carry only the things that are both — the cookware, cutlery and
          tableware that turn an ordinary meal into something you remember.
        </p>
      </section>

      {/* Values */}
      <section className="border-y border-white/8 bg-obsidian-soft py-[var(--spacing-section)]">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.n} delay={i * 100}>
              <div className="group h-full glass rounded-[var(--radius-card)] p-8 transition-colors duration-500 hover:border-champagne/30">
                <span className="font-mono text-sm text-champagne">{v.n}</span>
                <h3 className="font-display mt-5 text-2xl font-semibold">{v.t}</h3>
                <p className="mt-3 leading-[1.7] text-porcelain-dim/75">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-[var(--spacing-section)]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-center">
          <div>
            <p className="label mb-3">The promise</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05]">
              If it doesn&apos;t last,
              <br />
              <span className="text-ash">it isn&apos;t ours.</span>
            </h2>
            <p className="mt-6 max-w-md leading-[1.7] text-porcelain-dim/80">
              Every Oreste piece is backed by a lifetime guarantee against
              manufacturing defects. We deliver across Kigali within 24 hours,
              and you can pay the way you already do — Mobile Money or card.
            </p>
            <Link
              href="/shop"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-porcelain px-7 py-4 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors"
            >
              Explore the collection
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Lifetime", "Guarantee"],
              ["24h", "Kigali delivery"],
              ["18/10", "Stainless grade"],
              ["MoMo", "& card accepted"],
            ].map(([a, b]) => (
              <div key={b} className="glass rounded-[var(--radius-card)] p-7 text-center">
                <p className="font-display text-3xl font-semibold text-steel">{a}</p>
                <p className="label !text-[0.55rem] mt-2">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-[1280px] px-5 md:px-8 pb-[var(--spacing-section)]">
        <div className="grain relative overflow-hidden rounded-[2rem] border border-white/10 bg-obsidian-soft px-7 py-16 text-center md:py-20 shadow-lux">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(201,168,106,0.14),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display mx-auto max-w-[18ch] text-[clamp(1.8rem,4.5vw,3rem)] font-semibold leading-[1.05]">
              Questions before you buy? Just ask.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappLink(`Hello ${BRAND.shortName} 👋 I have a question about your utensils.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-porcelain px-7 py-3.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors"
              >
                Chat on WhatsApp
              </a>
              <Link href="/contact" className="rounded-full border border-white/15 px-7 py-3.5 text-sm text-porcelain hover:border-champagne/60 hover:text-champagne transition-colors">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
