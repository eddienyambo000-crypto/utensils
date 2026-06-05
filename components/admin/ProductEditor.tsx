"use client";

import { useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Product } from "@/lib/types";
import { CATEGORIES } from "@/lib/brand";

const field =
  "w-full rounded-lg border border-white/12 bg-obsidian px-3 py-2.5 text-sm text-porcelain placeholder:text-ash-dim focus:border-champagne/60 focus:outline-none transition-colors";

const blank: Product = {
  id: "",
  slug: "",
  name: "",
  category: "cookware",
  price_rwf: 0,
  compare_at_rwf: null,
  short_desc: "",
  description: "",
  specs: {},
  images: [],
  glb_url: null,
  material: "",
  stock: 0,
  featured: false,
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProductEditor({
  sb,
  initial,
  onClose,
  onSaved,
}: {
  sb: SupabaseClient;
  initial: Product | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [p, setP] = useState<Product>(initial ?? blank);
  const [specsText, setSpecsText] = useState(
    Object.entries(p.specs)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n"),
  );
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  function set<K extends keyof Product>(k: K, v: Product[K]) {
    setP((prev) => ({ ...prev, [k]: v }));
  }

  async function uploadFile(file: File, kind: "image" | "glb") {
    const path = `${kind}/${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const { error } = await sb.storage
      .from("product-media")
      .upload(path, file, { upsert: true });
    if (error) {
      setErr(`Upload failed: ${error.message}`);
      return;
    }
    const { data } = sb.storage.from("product-media").getPublicUrl(path);
    if (kind === "image") set("images", [...p.images, data.publicUrl]);
    else set("glb_url", data.publicUrl);
  }

  async function save() {
    setErr(null);
    if (!p.name.trim()) return setErr("Name is required.");
    setSaving(true);

    const specs: Record<string, string> = {};
    specsText.split("\n").forEach((line) => {
      const idx = line.indexOf(":");
      if (idx > 0) specs[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    });

    const row = {
      ...p,
      id: p.id || slugify(p.name) + "-" + Math.random().toString(36).slice(2, 6),
      slug: p.slug || slugify(p.name),
      specs,
      images: p.images.length ? p.images : [`/products/${p.category}.svg`],
      price_rwf: Number(p.price_rwf) || 0,
      compare_at_rwf: p.compare_at_rwf ? Number(p.compare_at_rwf) : null,
      stock: Number(p.stock) || 0,
    };

    const { error } = await sb.from("products").upsert(row);
    setSaving(false);
    if (error) return setErr(error.message);
    onSaved();
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-obsidian/80 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-2xl rounded-2xl border border-white/10 bg-obsidian-soft p-7 shadow-lux">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl">{initial ? "Edit" : "New"} product</h3>
          <button onClick={onClose} className="text-ash hover:text-porcelain">✕</button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2 text-xs text-ash">
            Name
            <input className={field} value={p.name} onChange={(e) => set("name", e.target.value)} />
          </label>
          <label className="text-xs text-ash">
            Slug (optional)
            <input className={field} value={p.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto from name" />
          </label>
          <label className="text-xs text-ash">
            Category
            <select className={field} value={p.category} onChange={(e) => set("category", e.target.value as Product["category"])}>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="text-xs text-ash">
            Price (RWF)
            <input type="number" className={field} value={p.price_rwf} onChange={(e) => set("price_rwf", Number(e.target.value))} />
          </label>
          <label className="text-xs text-ash">
            Compare-at (optional)
            <input type="number" className={field} value={p.compare_at_rwf ?? ""} onChange={(e) => set("compare_at_rwf", e.target.value ? Number(e.target.value) : null)} />
          </label>
          <label className="text-xs text-ash">
            Stock
            <input type="number" className={field} value={p.stock} onChange={(e) => set("stock", Number(e.target.value))} />
          </label>
          <label className="text-xs text-ash">
            Material
            <input className={field} value={p.material ?? ""} onChange={(e) => set("material", e.target.value)} />
          </label>
          <label className="sm:col-span-2 text-xs text-ash">
            Short description
            <input className={field} value={p.short_desc} onChange={(e) => set("short_desc", e.target.value)} />
          </label>
          <label className="sm:col-span-2 text-xs text-ash">
            Full description
            <textarea className={`${field} min-h-[90px]`} value={p.description} onChange={(e) => set("description", e.target.value)} />
          </label>
          <label className="sm:col-span-2 text-xs text-ash">
            Specs (one per line, &quot;Key: Value&quot;)
            <textarea className={`${field} min-h-[90px] font-mono`} value={specsText} onChange={(e) => setSpecsText(e.target.value)} />
          </label>

          {/* media */}
          <div className="sm:col-span-2">
            <p className="text-xs text-ash mb-2">Images</p>
            <div className="flex flex-wrap gap-2">
              {p.images.map((src) => (
                <div key={src} className="flex items-center gap-1 rounded-full border border-white/12 px-3 py-1 text-xs">
                  <span className="max-w-[160px] truncate">{src.split("/").pop()}</span>
                  <button onClick={() => set("images", p.images.filter((i) => i !== src))} className="text-ash hover:text-porcelain">✕</button>
                </div>
              ))}
            </div>
            <input type="file" accept="image/*" className="mt-2 text-xs text-ash" onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0], "image")} />
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-ash mb-2">3D model (.glb) {p.glb_url && "— uploaded ✓"}</p>
            <input type="file" accept=".glb,.gltf" className="text-xs text-ash" onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0], "glb")} />
          </div>

          <label className="sm:col-span-2 flex items-center gap-2 text-sm text-porcelain">
            <input type="checkbox" checked={p.featured} onChange={(e) => set("featured", e.target.checked)} />
            Featured on homepage
          </label>
        </div>

        {err && <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">{err}</p>}

        <div className="mt-6 flex gap-3">
          <button onClick={save} disabled={saving} className="rounded-full bg-porcelain px-6 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors disabled:opacity-60">
            {saving ? "Saving…" : "Save product"}
          </button>
          <button onClick={onClose} className="rounded-full border border-white/14 px-6 py-2.5 text-sm text-porcelain hover:border-white/30 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
