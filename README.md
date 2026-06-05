# ORESTE UTENSIL — Premium 3D E-Commerce

A cinematic 3D brand world fused with a real online store for **Oreste Utensil**
— premium cookware, cutlery, tableware and kitchen tools in Kigali, Rwanda.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 ·
React Three Fiber + Drei + Postprocessing · Lenis · Zustand · Supabase ·
Flutterwave (MoMo + card).

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

The site runs **immediately with a seed catalog** — Supabase and Flutterwave are
optional until you're ready. No env vars needed to see the full experience.

### Screenshots

```bash
node screenshot.mjs http://localhost:3000 label          # viewport
node screenshot.mjs http://localhost:3000 label --full   # full page
```

---

## Going live (Phase 1 → production)

### 1. Supabase (product DB, admin, media)
1. Create a project at supabase.com.
2. Run `supabase/schema.sql` in the SQL editor (creates `products`, `orders`,
   RLS policies, and the `product-media` storage bucket).
3. Create an admin user: Authentication → Users → Add user (email + password).
4. Fill `.env.local` (see `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
5. Reload `/admin`, sign in, click **Seed sample catalog** (or add products).

Once `products` has rows, the whole site reads from Supabase automatically.

### 2. Flutterwave (payments — MoMo + card, RWF)
1. Get keys from the Flutterwave dashboard (test first, then live).
2. Add to `.env.local`: `FLW_SECRET_KEY`, `NEXT_PUBLIC_FLW_PUBLIC_KEY`,
   `FLW_SECRET_HASH`.
3. Set the webhook URL to `https://YOURDOMAIN/api/webhooks/flutterwave` and the
   secret hash to match `FLW_SECRET_HASH`.

**Until Flutterwave keys are set, checkout gracefully falls back to WhatsApp
ordering** — the store is never blocked from taking orders.

### 3. Deploy (Vercel)
- Import the repo, add the same env vars, deploy. Connect Oreste's domain.

---

## Architecture

```
app/
  page.tsx              Home (3D hero + sections)
  shop/                 Catalog with category filter
  product/[slug]/       Detail + interactive 3D viewer
  checkout/             Form → Flutterwave or WhatsApp
  checkout/success/     Confirmation
  about/  contact/      Brand + contact
  admin/                Supabase-auth dashboard (product/order CRUD)
  api/checkout/         Server re-prices cart, starts payment
  api/webhooks/flutterwave/   Verifies + marks orders paid

components/
  three/    HeroScene, ProductViewer, Utensils (geometry models)
  site/     Header, Footer, CartDrawer, ProductCard, Reveal, …
  home/     Hero, Marquee, Categories, Featured, CraftStory, CTA
  admin/    ProductEditor

lib/
  brand.ts  types.ts  utils.ts  cart.ts (Zustand)
  products.ts (data layer: Supabase ↔ seed)  seed.ts
  supabase.ts  flutterwave.ts  orders.ts
```

### Key design decisions
- **Seed-first data layer** (`lib/products.ts`): site looks finished before any
  backend exists; flipping to Supabase is invisible to the UI.
- **Server-authoritative pricing** (`lib/orders.ts#repriceCart`): the client can
  never dictate prices at checkout.
- **3D from geometry, not GLB** (`components/three/Utensils.tsx`): recognizable
  chrome utensils with zero asset dependencies. Real `.glb` uploads (via admin)
  override the placeholder model on the product viewer.
- **Resilient 3D** (`HeroCanvas`, `ProductViewer`): WebGL/reduced-motion
  fallbacks so it never breaks on low-power devices.

## Brand
Obsidian `#0A0A0B` · Porcelain `#FAFAF7` · Brushed steel · Champagne `#C9A86A`.
Fraunces (display) · Inter (body) · JetBrains Mono (labels).
