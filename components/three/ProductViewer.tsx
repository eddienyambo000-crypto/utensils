"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";

const ProductViewer3D = dynamic(() => import("./ProductViewer3D"), {
  ssr: false,
});

export default function ProductViewer({ product }: { product: Product }) {
  const [tab, setTab] = useState<"3d" | "photo">("3d");
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  // Default to photo if no WebGL.
  useEffect(() => {
    if (webgl === false) setTab("photo");
  }, [webgl]);

  return (
    <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] border border-white/8 bg-obsidian-elev shadow-lux">
      {tab === "3d" && webgl !== false ? (
        <>
          <ProductViewer3D glbUrl={product.glb_url} category={product.category} />
          <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-obsidian/70 px-4 py-1.5 font-mono text-[0.65rem] tracking-wide text-porcelain-dim backdrop-blur">
            drag to rotate · scroll to zoom
          </span>
        </>
      ) : (
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      )}

      {/* View toggle */}
      {webgl !== false && (
        <div className="absolute right-4 top-4 flex gap-1 rounded-full border border-white/12 bg-obsidian/60 p-1 backdrop-blur">
          {(["3d", "photo"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-wide transition-colors ${
                tab === t ? "bg-porcelain text-obsidian" : "text-porcelain-dim hover:text-porcelain"
              }`}
            >
              {t === "3d" ? "3D" : "Photo"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
