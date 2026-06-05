import Link from "next/link";
import { BRAND, CATEGORIES } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/8 bg-obsidian-soft">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="font-display text-2xl font-semibold">ORESTE</span>
            <p className="label !text-[0.6rem] !tracking-[0.42em] mt-1">UTENSIL</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ash">
              {BRAND.description}
            </p>
          </div>

          <div>
            <p className="label mb-4">Shop</p>
            <ul className="space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/shop?c=${c.slug}`}
                    className="text-sm text-porcelain-dim/80 hover:text-champagne transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4">Company</p>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "Our Craft" },
                { href: "/shop", label: "All Products" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-porcelain-dim/80 hover:text-champagne transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4">Reach us</p>
            <ul className="space-y-2.5 text-sm text-porcelain-dim/80">
              <li>
                <a href={`mailto:${BRAND.email}`} className="hover:text-champagne transition-colors">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a href={`tel:${BRAND.whatsapp}`} className="hover:text-champagne transition-colors">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>{BRAND.location}</li>
              <li>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-champagne transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ash-dim">
            © {new Date().getFullYear()} {BRAND.name}. The art of the table.
          </p>
          <p className="text-xs text-ash-dim">Crafted in Kigali, Rwanda · Pay with MoMo or card</p>
        </div>
      </div>
    </footer>
  );
}
