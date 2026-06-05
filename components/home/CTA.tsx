import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { whatsappLink } from "@/lib/utils";

export default function CTA() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 pb-[var(--spacing-section)]">
      <div className="grain relative overflow-hidden rounded-[2rem] border border-white/10 bg-obsidian-soft px-7 py-20 text-center md:px-16 md:py-28 shadow-lux">
        {/* champagne glow */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(201,168,106,0.16),transparent_70%)]" />
        <div className="relative z-[2]">
          <p className="label mb-5">Ready when you are</p>
          <h2 className="font-display mx-auto max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.2rem)] font-semibold leading-[1.02]">
            Bring the art of the table home.
          </h2>
          <p className="mx-auto mt-6 max-w-md leading-[1.7] text-porcelain-dim/80">
            Browse the collection, or message us — we&apos;ll help you build the
            kitchen you&apos;ll keep for life.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="rounded-full bg-porcelain px-8 py-4 text-sm font-semibold text-obsidian transition-colors duration-300 hover:bg-champagne"
            >
              Shop the collection
            </Link>
            <a
              href={whatsappLink(`Hello ${BRAND.shortName} 👋 I'd like some help choosing.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-8 py-4 text-sm text-porcelain transition-colors duration-300 hover:border-champagne/60 hover:text-champagne"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
