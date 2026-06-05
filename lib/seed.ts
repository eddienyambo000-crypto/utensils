import type { Product } from "./types";

/**
 * Seed catalog — used when Supabase is not yet configured, and as the source
 * for the DB seed script. Products reference branded studio SVGs in
 * /public/products so nothing ever renders as a broken image.
 */

const img = (cat: string) => `/products/${cat}.svg`;

export const SEED_PRODUCTS: Product[] = [
  // ---------- Cookware ----------
  {
    id: "ck-001",
    slug: "atelier-tri-ply-saucepan",
    name: "Atelier Tri-Ply Saucepan",
    category: "cookware",
    price_rwf: 86000,
    compare_at_rwf: 98000,
    short_desc: "18/10 tri-ply steel, 2.4L, stay-cool handle.",
    description:
      "A workhorse with a soul. Three bonded layers — steel, aluminium, steel — spread heat edge to edge so sauces never scorch. Mirror-polished exterior, satin interior, ergonomically balanced handle.",
    specs: {
      Capacity: "2.4 L",
      Material: "18/10 tri-ply stainless",
      Base: "Induction-ready",
      Care: "Dishwasher safe",
    },
    images: [img("cookware")],
    glb_url: null,
    material: "Tri-ply stainless steel",
    stock: 14,
    featured: true,
  },
  {
    id: "ck-002",
    slug: "noir-cast-skillet-26",
    name: "Noir Cast Skillet 26",
    category: "cookware",
    price_rwf: 64000,
    compare_at_rwf: null,
    short_desc: "Pre-seasoned cast iron, 26cm, oven to table.",
    description:
      "Cast in a single pour, pre-seasoned and ready. Holds a sear like nothing else and walks straight from flame to oven to table. Gets better with every meal.",
    specs: {
      Diameter: "26 cm",
      Material: "Seasoned cast iron",
      Oven: "Up to 260°C",
      Care: "Hand wash, re-oil",
    },
    images: [img("cookware")],
    glb_url: null,
    material: "Cast iron",
    stock: 9,
    featured: false,
  },
  {
    id: "ck-003",
    slug: "atelier-stockpot-6l",
    name: "Atelier Stockpot 6L",
    category: "cookware",
    price_rwf: 112000,
    compare_at_rwf: null,
    short_desc: "Tall tri-ply stockpot with vented glass lid.",
    description:
      "Built for the long simmer. Six litres of capacity, a tight vented lid, and a base that distributes heat so broths and stews develop evenly for hours.",
    specs: {
      Capacity: "6 L",
      Material: "18/10 tri-ply stainless",
      Lid: "Vented tempered glass",
      Base: "Induction-ready",
    },
    images: [img("cookware")],
    glb_url: null,
    material: "Tri-ply stainless steel",
    stock: 7,
    featured: false,
  },

  // ---------- Cutlery ----------
  {
    id: "ct-001",
    slug: "lumen-chef-knife-20",
    name: "Lumen Chef's Knife 20cm",
    category: "cutlery",
    price_rwf: 78000,
    compare_at_rwf: null,
    short_desc: "Forged high-carbon steel, full tang, 20cm.",
    description:
      "One knife to do almost everything. Forged from a single billet of high-carbon steel, hand-honed to a 15° edge, full-tang balance that disappears in the hand.",
    specs: {
      Blade: "20 cm forged high-carbon",
      Hardness: "58 HRC",
      Tang: "Full tang, triple-riveted",
      Edge: "15° hand-honed",
    },
    images: [img("cutlery")],
    glb_url: null,
    material: "High-carbon steel",
    stock: 22,
    featured: true,
  },
  {
    id: "ct-002",
    slug: "lumen-flatware-set-24",
    name: "Lumen Flatware Set — 24pc",
    category: "cutlery",
    price_rwf: 134000,
    compare_at_rwf: 152000,
    short_desc: "Mirror-polished 18/10 service for six.",
    description:
      "A complete service for six in mirror-polished 18/10 steel. Weighted just right, with a satin spine that catches the light. The jewelry of the table.",
    specs: {
      Pieces: "24 (service for 6)",
      Material: "18/10 stainless",
      Finish: "Mirror & satin",
      Care: "Dishwasher safe",
    },
    images: [img("cutlery")],
    glb_url: null,
    material: "18/10 stainless steel",
    stock: 11,
    featured: true,
  },
  {
    id: "ct-003",
    slug: "lumen-steak-knives-4",
    name: "Lumen Steak Knives — Set of 4",
    category: "cutlery",
    price_rwf: 58000,
    compare_at_rwf: null,
    short_desc: "Micro-serrated, full-tang, gift-boxed.",
    description:
      "Four precision steak knives with a micro-serrated edge that bites clean and never needs sharpening. Presented in a linen-lined box.",
    specs: {
      Pieces: "4",
      Blade: "12 cm micro-serrated",
      Tang: "Full tang",
      Box: "Linen-lined gift box",
    },
    images: [img("cutlery")],
    glb_url: null,
    material: "High-carbon steel",
    stock: 16,
    featured: false,
  },

  // ---------- Tableware ----------
  {
    id: "tw-001",
    slug: "terra-dinner-set-16",
    name: "Terra Dinner Set — 16pc",
    category: "tableware",
    price_rwf: 96000,
    compare_at_rwf: null,
    short_desc: "Stoneware service for four, matte glaze.",
    description:
      "Hand-finished stoneware with a soft matte glaze that warms any table. Four plates, four sides, four bowls, four mugs — chip-resistant and made to be used daily.",
    specs: {
      Pieces: "16 (service for 4)",
      Material: "Stoneware",
      Glaze: "Matte, lead-free",
      Care: "Dishwasher & microwave safe",
    },
    images: [img("tableware")],
    glb_url: null,
    material: "Stoneware",
    stock: 8,
    featured: true,
  },
  {
    id: "tw-002",
    slug: "terra-serving-platter",
    name: "Terra Serving Platter",
    category: "tableware",
    price_rwf: 38000,
    compare_at_rwf: null,
    short_desc: "Oval stoneware platter, 38cm.",
    description:
      "An oval centrepiece for the food that deserves an entrance. Generous, balanced, and just as at home holding fruit as a roast.",
    specs: {
      Length: "38 cm",
      Material: "Stoneware",
      Glaze: "Matte, lead-free",
      Care: "Dishwasher safe",
    },
    images: [img("tableware")],
    glb_url: null,
    material: "Stoneware",
    stock: 13,
    featured: false,
  },
  {
    id: "tw-003",
    slug: "halo-glass-set-6",
    name: "Halo Glass Set — 6pc",
    category: "tableware",
    price_rwf: 42000,
    compare_at_rwf: 48000,
    short_desc: "Lead-free crystal tumblers, set of six.",
    description:
      "Thin-walled, brilliantly clear lead-free crystal that feels weightless and rings true. Stacks neatly, survives daily life.",
    specs: {
      Pieces: "6",
      Capacity: "350 ml each",
      Material: "Lead-free crystal",
      Care: "Dishwasher safe",
    },
    images: [img("tableware")],
    glb_url: null,
    material: "Lead-free crystal",
    stock: 19,
    featured: false,
  },

  // ---------- Kitchen Tools ----------
  {
    id: "tl-001",
    slug: "core-utensil-set-6",
    name: "Core Utensil Set — 6pc",
    category: "tools",
    price_rwf: 46000,
    compare_at_rwf: null,
    short_desc: "Stainless tools with a standing block.",
    description:
      "The six you actually reach for — slotted turner, ladle, spoon, skimmer, masher, whisk — in solid stainless, held upright in a weighted block.",
    specs: {
      Pieces: "6 + block",
      Material: "Stainless steel",
      Handle: "Hollow, balanced",
      Care: "Dishwasher safe",
    },
    images: [img("tools")],
    glb_url: null,
    material: "Stainless steel",
    stock: 17,
    featured: true,
  },
  {
    id: "tl-002",
    slug: "edge-end-grain-board",
    name: "Edge End-Grain Board",
    category: "tools",
    price_rwf: 52000,
    compare_at_rwf: null,
    short_desc: "Acacia end-grain, juice groove, 45cm.",
    description:
      "End-grain acacia that's gentle on your edges and tough on everything else. A carved juice groove catches the overflow; rubber feet keep it planted.",
    specs: {
      Size: "45 × 30 × 4 cm",
      Material: "Acacia end-grain",
      Feature: "Juice groove + feet",
      Care: "Hand wash, oil monthly",
    },
    images: [img("tools")],
    glb_url: null,
    material: "Acacia wood",
    stock: 12,
    featured: false,
  },
  {
    id: "tl-003",
    slug: "balance-kitchen-scale",
    name: "Balance Kitchen Scale",
    category: "tools",
    price_rwf: 29000,
    compare_at_rwf: null,
    short_desc: "Steel-top digital scale, 5kg, 1g steps.",
    description:
      "A brushed-steel slab that reads to the gram and wipes clean in a second. Tare, switch units, and bake like you mean it.",
    specs: {
      Capacity: "5 kg",
      Precision: "1 g",
      Surface: "Brushed stainless",
      Power: "USB-C rechargeable",
    },
    images: [img("tools")],
    glb_url: null,
    material: "Stainless steel",
    stock: 21,
    featured: false,
  },
];

export function seedBySlug(slug: string): Product | undefined {
  return SEED_PRODUCTS.find((p) => p.slug === slug);
}
