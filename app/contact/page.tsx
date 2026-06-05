"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { whatsappLink } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-white/12 bg-obsidian-elev px-4 py-3 text-sm text-porcelain placeholder:text-ash-dim focus:border-champagne/60 focus:outline-none transition-colors";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", message: "" });

  function send(e: React.FormEvent) {
    e.preventDefault();
    const msg = `Hello ${BRAND.shortName} 👋\n\nFrom: ${form.name || "—"}\n\n${form.message}`;
    window.open(whatsappLink(msg), "_blank");
  }

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8 pt-[110px] pb-[var(--spacing-section)]">
      <header className="mb-14">
        <p className="label mb-3">Contact</p>
        <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1]">
          Let&apos;s talk <span className="text-ash">tables.</span>
        </h1>
        <p className="mt-5 max-w-xl leading-[1.7] text-porcelain-dim/80">
          Questions, bulk orders, gifting, or help choosing — reach us however
          suits you. We usually reply within the hour.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* Channels */}
        <div className="space-y-4">
          {[
            {
              label: "WhatsApp",
              value: BRAND.phoneDisplay,
              href: whatsappLink(`Hello ${BRAND.shortName} 👋`),
              hint: "Fastest — chat with us now",
            },
            { label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}`, hint: "For detailed or bulk enquiries" },
            { label: "Call", value: BRAND.phoneDisplay, href: `tel:${BRAND.whatsapp}`, hint: "Mon–Sat, 8am–7pm" },
            { label: "Visit", value: BRAND.location, href: "#", hint: "By appointment" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 glass rounded-[var(--radius-card)] p-6 transition-colors duration-500 hover:border-champagne/30"
            >
              <div>
                <p className="label !text-[0.58rem] mb-2 transition-colors group-hover:text-champagne">{c.label}</p>
                <p className="font-display text-lg text-porcelain">{c.value}</p>
                <p className="mt-1 text-xs text-ash">{c.hint}</p>
              </div>
              <svg className="text-ash transition-transform group-hover:translate-x-1 group-hover:text-champagne" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={send} className="glass rounded-[var(--radius-card)] p-7">
          <h2 className="font-display text-xl mb-6">Send a message</h2>
          <div className="space-y-4">
            <input
              className={field}
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <textarea
              className={`${field} min-h-[160px] resize-y`}
              placeholder="How can we help?"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              required
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-porcelain py-3.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors"
            >
              Send via WhatsApp
            </button>
            <p className="text-center font-mono text-[0.68rem] text-ash">
              Opens WhatsApp with your message ready to send.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
