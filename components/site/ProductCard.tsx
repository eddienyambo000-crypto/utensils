"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/lib/types";
import { formatRWF } from "@/lib/utils";
import { useCart } from "@/lib/cart";

export default function ProductCard({ product }: { product: Product }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const add = useCart((s) => s.add);

  // Subtle 3D tilt toward the cursor.
  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-4px)`;
  }
  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  const onSale =
    product.compare_at_rwf && product.compare_at_rwf > product.price_rwf;

  return (
    <Link
      ref={ref}
      href={`/product/${product.slug}`}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="group block [transition:transform_0.4s_cubic-bezier(0.22,1,0.36,1)] will-change-transform"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-white/8 bg-obsidian-elev shadow-lux">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        {onSale && (
          <span className="absolute left-3 top-3 rounded-full bg-champagne px-3 py-1 text-[0.65rem] font-semibold tracking-wide text-obsidian">
            SALE
          </span>
        )}
        {product.stock <= 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-obsidian/80 px-3 py-1 text-[0.65rem] tracking-wide text-porcelain border border-white/12">
            SOLD OUT
          </span>
        )}

        {/* Quick add */}
        <button
          onClick={(e) => {
            e.preventDefault();
            if (product.stock > 0) add(product);
          }}
          disabled={product.stock <= 0}
          className="absolute bottom-3 left-3 right-3 translate-y-3 rounded-full bg-porcelain/95 py-2.5 text-xs font-semibold text-obsidian opacity-0 backdrop-blur transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-champagne disabled:opacity-0"
          aria-label={`Quick add ${product.name}`}
        >
          Quick add
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="label !text-[0.6rem] mb-1">{product.material ?? product.category}</p>
          <h3 className="font-display text-[1.05rem] leading-tight text-porcelain group-hover:text-champagne transition-colors duration-300">
            {product.name}
          </h3>
        </div>
        <div className="text-right">
          <p className="font-mono text-sm text-porcelain">{formatRWF(product.price_rwf)}</p>
          {onSale && (
            <p className="font-mono text-[0.7rem] text-ash line-through">
              {formatRWF(product.compare_at_rwf!)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
