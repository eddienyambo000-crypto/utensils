"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/lib/cart";

function SuccessInner() {
  const params = useSearchParams();
  const status = params.get("status");
  const clear = useCart((s) => s.clear);
  const ok = status === "successful" || status === "completed" || !status;

  useEffect(() => {
    if (ok) clear();
  }, [ok, clear]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[680px] flex-col items-center justify-center px-5 pt-[120px] text-center">
      <div
        className={`grid h-16 w-16 place-items-center rounded-full ${
          ok ? "bg-[#1faf54]/15 text-[#1faf54]" : "bg-red-500/15 text-red-400"
        }`}
      >
        {ok ? (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        )}
      </div>

      <h1 className="font-display mt-8 text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.05]">
        {ok ? "Thank you. Order received." : "Payment didn't complete"}
      </h1>
      <p className="mt-5 max-w-md leading-[1.7] text-porcelain-dim/80">
        {ok
          ? "We've got your order and we'll reach out shortly to confirm delivery across Kigali. Welcome to the table."
          : "No charge was made. You can try again, or place your order on WhatsApp and we'll sort it out personally."}
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link href="/shop" className="rounded-full bg-porcelain px-7 py-3.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors">
          Continue shopping
        </Link>
        <Link href="/" className="rounded-full border border-white/15 px-7 py-3.5 text-sm text-porcelain hover:border-champagne/60 hover:text-champagne transition-colors">
          Back home
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="pt-[160px] text-center text-ash">Loading…</div>}>
      <SuccessInner />
    </Suspense>
  );
}
