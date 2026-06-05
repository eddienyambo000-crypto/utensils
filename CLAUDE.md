# CLAUDE.md — ORESTE UTENSIL

Premium 3D e-commerce site for Oreste Utensil (cookware/cutlery/tableware/tools),
Kigali, Rwanda. Client project built by Eddie.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 (CSS `@theme`, no
`tailwind.config.js`) · React Three Fiber v9 + Drei + Postprocessing · Lenis ·
Zustand · Supabase · Flutterwave.

## Run
- `npm run dev` → http://localhost:3000 (already running? don't start a 2nd).
- Screenshots: `node screenshot.mjs http://localhost:3000 <label> [--full]`
  (borrows Puppeteer from the sibling `ai7 web project`).
- For live 3D scenes, do NOT screenshot-loop — write the code and ask Eddie.
  Headless SwiftShader can't render env reflections, so chrome looks dark there.

## Conventions
- **Design tokens** live in `app/globals.css` (`@theme`): obsidian/porcelain/
  steel/champagne. Use brand classes (`.font-display`, `.label`, `.glass`,
  `.text-steel`, `.shadow-lux`). Never default Tailwind blue/indigo.
- **Data** always flows through `lib/products.ts` (Supabase ↔ seed fallback).
  Never fetch products directly in a component.
- **Prices** are re-validated server-side in `lib/orders.ts` — never trust the
  client cart total.
- Animate only `transform`/`opacity`, spring easing. No `transition-all`.
- 3D components are client-only and dynamically imported with `ssr:false`,
  always with a non-WebGL fallback.

## Status: Phase 1 MVP complete
Home (3D hero), shop, product (3D viewer), cart, checkout (Flutterwave +
WhatsApp fallback), about, contact, admin (Supabase auth + CRUD). Runs on seed
data with no env vars. See `README.md` for go-live (Supabase + Flutterwave).

## Pending / Phase 2
Real product photos + `.glb` models, GSAP cinematic scroll journey, SEO/sitemap,
analytics, real Oreste contact details (currently placeholders in `lib/brand.ts`).

## Don't
- Push to GitHub until Eddie says so.
- Hardcode contact info anywhere but `lib/brand.ts`.
