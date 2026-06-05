"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart, selectTotal } from "@/lib/cart";
import { formatRWF, whatsappLink } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-white/12 bg-obsidian-elev px-4 py-3 text-sm text-porcelain placeholder:text-ash-dim focus:border-champagne/60 focus:outline-none transition-colors";

export default function CheckoutPage() {
  const { lines, setQty, clear } = useCart();
  const total = useCart(selectTotal);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    note: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update(k: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  }

  function waOrder() {
    const msg =
      `Hello Oreste 👋 I'd like to place an order:\n\n` +
      lines
        .map((l) => `• ${l.qty}× ${l.name} — ${formatRWF(l.price_rwf * l.qty)}`)
        .join("\n") +
      `\n\nTotal: ${formatRWF(total)}\n\n` +
      `Name: ${form.name || "—"}\nPhone: ${form.phone || "—"}\n` +
      `Address: ${form.address || "—"}` +
      (form.note ? `\nNote: ${form.note}` : "");
    window.open(whatsappLink(msg), "_blank");
  }

  async function payOnline() {
    setError(null);
    if (!form.name || !form.phone || !form.address) {
      setError("Please fill in your name, phone and delivery address.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items: lines.map((l) => ({ productId: l.productId, qty: l.qty })),
        }),
      });
      const data = await res.json();
      if (data.status === "redirect" && data.link) {
        window.location.href = data.link;
        return;
      }
      if (data.status === "fallback") {
        // Online payment not configured yet → use WhatsApp.
        waOrder();
        return;
      }
      setError(data.error ?? "Something went wrong. Try WhatsApp ordering.");
    } catch {
      setError("Network error. Please try WhatsApp ordering.");
    } finally {
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-center justify-center px-5 pt-[120px] text-center">
        <p className="label mb-3">Checkout</p>
        <h1 className="font-display text-3xl font-semibold">Your cart is empty</h1>
        <Link
          href="/shop"
          className="mt-8 rounded-full bg-porcelain px-7 py-3.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors"
        >
          Browse the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8 pt-[110px] pb-[var(--spacing-section)]">
      <header className="mb-12">
        <p className="label mb-3">Checkout</p>
        <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1]">
          Almost yours.
        </h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Form */}
        <div>
          <h2 className="font-display text-xl mb-6">Delivery details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={field} placeholder="Full name *" value={form.name} onChange={update("name")} />
            <input className={field} placeholder="Phone (MoMo) *" value={form.phone} onChange={update("phone")} inputMode="tel" />
            <input className={`${field} sm:col-span-2`} placeholder="Email (optional)" value={form.email} onChange={update("email")} inputMode="email" />
            <input className={`${field} sm:col-span-2`} placeholder="Delivery address — area, street, landmark *" value={form.address} onChange={update("address")} />
            <textarea className={`${field} sm:col-span-2 min-h-[90px] resize-y`} placeholder="Order note (optional)" value={form.note} onChange={update("note")} />
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={payOnline}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-full bg-porcelain py-4 text-sm font-semibold text-obsidian transition-colors hover:bg-champagne disabled:opacity-60"
            >
              {loading ? "Starting payment…" : `Pay ${formatRWF(total)} · MoMo / Card`}
            </button>
            <button
              onClick={waOrder}
              className="flex items-center justify-center gap-2 rounded-full border border-white/14 py-3.5 text-sm text-porcelain transition-colors hover:border-champagne/60 hover:text-champagne"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.7 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.1.3.7 1.1 1.4 1.7.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.3.1.7-.1 1.4Z" />
              </svg>
              Order on WhatsApp instead
            </button>
            <p className="mt-1 text-center font-mono text-[0.68rem] text-ash">
              Secure payment via Flutterwave · MTN & Airtel MoMo, Visa, Mastercard
            </p>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass rounded-[var(--radius-card)] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl">Order summary</h2>
              <button onClick={clear} className="text-xs text-ash hover:text-porcelain transition-colors">
                Clear
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {lines.map((l) => (
                <div key={l.productId} className="flex gap-4">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-white/8 bg-obsidian-elev">
                    {l.image && <Image src={l.image} alt={l.name} fill className="object-cover" sizes="56px" />}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-sm text-porcelain">{l.name}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-white/12 text-xs">
                        <button onClick={() => setQty(l.productId, l.qty - 1)} className="h-6 w-6">−</button>
                        <span className="w-6 text-center tabular-nums">{l.qty}</span>
                        <button onClick={() => setQty(l.productId, l.qty + 1)} className="h-6 w-6">+</button>
                      </div>
                      <span className="font-mono text-xs text-champagne">{formatRWF(l.price_rwf * l.qty)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="hairline my-6" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-ash">
                <span>Subtotal</span>
                <span>{formatRWF(total)}</span>
              </div>
              <div className="flex justify-between text-ash">
                <span>Delivery</span>
                <span>Calculated on confirmation</span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-5">
              <span className="font-display text-lg">Total</span>
              <span className="font-display text-2xl text-steel">{formatRWF(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
