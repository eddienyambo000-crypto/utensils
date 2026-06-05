"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart, selectTotal } from "@/lib/cart";
import { formatRWF, whatsappLink } from "@/lib/utils";

export default function CartDrawer() {
  const { lines, isOpen, close, setQty, remove } = useCart();
  const total = useCart(selectTotal);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    if (isOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const waMessage =
    "Hello Oreste 👋 I'd like to order:%0A" +
    lines
      .map((l) => `• ${l.qty}× ${l.name} — ${formatRWF(l.price_rwf * l.qty)}`)
      .join("%0A") +
    `%0A%0ATotal: ${formatRWF(total)}`;

  return (
    <>
      {/* Scrim */}
      <div
        onClick={close}
        className={`fixed inset-0 z-[60] bg-obsidian/70 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-[61] flex h-full w-full max-w-[420px] flex-col bg-obsidian-soft border-l border-white/8 shadow-lux transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-white/8">
          <h2 className="font-display text-lg">Your Cart</h2>
          <button
            onClick={close}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-porcelain-dim hover:text-porcelain transition-colors"
            aria-label="Close cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-ash">Your cart is empty.</p>
            <Link
              href="/shop"
              onClick={close}
              className="rounded-full bg-porcelain px-6 py-3 text-sm font-medium text-obsidian hover:bg-champagne transition-colors duration-300"
            >
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 no-scrollbar">
              {lines.map((l) => (
                <div key={l.productId} className="flex gap-4">
                  <Link
                    href={`/product/${l.slug}`}
                    onClick={close}
                    className="relative h-[88px] w-[72px] shrink-0 overflow-hidden rounded-lg bg-obsidian-elev border border-white/8"
                  >
                    {l.image && (
                      <Image src={l.image} alt={l.name} fill className="object-cover" sizes="72px" />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <p className="text-sm text-porcelain leading-snug">{l.name}</p>
                      <button
                        onClick={() => remove(l.productId)}
                        className="text-ash hover:text-porcelain transition-colors"
                        aria-label={`Remove ${l.name}`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                    <p className="mt-1 font-mono text-xs text-champagne">{formatRWF(l.price_rwf)}</p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-white/12">
                        <button
                          onClick={() => setQty(l.productId, l.qty - 1)}
                          className="grid h-7 w-7 place-items-center text-porcelain-dim hover:text-porcelain"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-xs tabular-nums">{l.qty}</span>
                        <button
                          onClick={() => setQty(l.productId, l.qty + 1)}
                          className="grid h-7 w-7 place-items-center text-porcelain-dim hover:text-porcelain"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/8 px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="label">Subtotal</span>
                <span className="font-display text-xl">{formatRWF(total)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="block w-full rounded-full bg-porcelain py-3.5 text-center text-sm font-semibold text-obsidian hover:bg-champagne transition-colors duration-300"
              >
                Checkout
              </Link>
              <a
                href={whatsappLink(decodeURIComponent(waMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/14 py-3 text-sm text-porcelain-dim hover:border-champagne/60 hover:text-champagne transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.7 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.1.3.7 1.1 1.4 1.7.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.3.1.7-.1 1.4Z" />
                </svg>
                Order on WhatsApp
              </a>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
