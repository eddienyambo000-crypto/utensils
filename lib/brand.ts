/**
 * ORESTE UTENSIL — central brand constants.
 * Single source of truth for name, contact, links, and commerce config.
 */

export const BRAND = {
  name: "ORESTE UTENSIL",
  shortName: "Oreste",
  tagline: "The Art of the Table",
  description:
    "Oreste Utensil crafts premium cookware, cutlery, tableware and kitchen tools for the modern Rwandan home. Engineered to last, designed to be seen.",
  url: "https://oresteutensil.com",

  // Contact — update with Oreste's real details at kickoff
  email: "hello@oresteutensil.com",
  phoneDisplay: "+250 788 000 000",
  whatsapp: "250788000000", // digits only, for wa.me links
  location: "Kigali, Rwanda",
  instagram: "https://instagram.com/oresteutensil",

  currency: "RWF",
  currencyLocale: "en-RW",
} as const;

export const CATEGORIES = [
  {
    slug: "cookware",
    name: "Cookware",
    tagline: "Pots, pans & casseroles",
    blurb: "Tri-ply stainless and cast bodies that hold heat and hold up.",
  },
  {
    slug: "cutlery",
    name: "Cutlery",
    tagline: "Knives, forks & flatware",
    blurb: "Forged, balanced, mirror-polished — the jewelry of the table.",
  },
  {
    slug: "tableware",
    name: "Tableware",
    tagline: "Plates, bowls & serving",
    blurb: "Serveware that turns a meal into an occasion.",
  },
  {
    slug: "tools",
    name: "Kitchen Tools",
    tagline: "Everyday essentials",
    blurb: "Spatulas, ladles, boards — the quiet workhorses.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
