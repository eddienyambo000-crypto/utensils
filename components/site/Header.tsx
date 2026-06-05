"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart, selectCount } from "@/lib/cart";
import Logo from "./Logo";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?c=cookware", label: "Cookware" },
  { href: "/shop?c=cutlery", label: "Cutlery" },
  { href: "/about", label: "Craft" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const count = useCart(selectCount);
  const openCart = useCart((s) => s.open);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "glass border-b border-white/5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 h-[72px] flex items-center justify-between gap-6">
        <Logo />

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative text-[0.82rem] tracking-wide text-porcelain-dim/80 hover:text-porcelain transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-champagne after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-[0.8rem] text-porcelain hover:border-champagne/60 hover:text-champagne transition-colors duration-300"
            aria-label="Open cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {mounted && count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-champagne px-1 text-[0.65rem] font-semibold text-obsidian">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-white/12 text-porcelain"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden glass border-t border-white/5">
          <nav className="mx-auto max-w-[1280px] px-5 py-4 flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-porcelain-dim border-b border-white/5 last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
