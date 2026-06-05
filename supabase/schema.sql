-- ============================================================
-- ORESTE UTENSIL — Supabase schema
-- Run in the Supabase SQL editor. Then seed via /admin or the
-- seed script. Public can READ products; only authenticated
-- admins can WRITE. Orders are insert-only from the app.
-- ============================================================

-- ---------- products ----------
create table if not exists public.products (
  id            text primary key,
  slug          text unique not null,
  name          text not null,
  category      text not null check (category in ('cookware','cutlery','tableware','tools')),
  price_rwf     integer not null check (price_rwf >= 0),
  compare_at_rwf integer,
  short_desc    text not null default '',
  description   text not null default '',
  specs         jsonb not null default '{}'::jsonb,
  images        text[] not null default '{}',
  glb_url       text,
  material      text,
  stock         integer not null default 0,
  featured      boolean not null default false,
  created_at    timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_featured_idx on public.products (featured);

-- ---------- orders ----------
create table if not exists public.orders (
  id          uuid primary key default gen_random_uuid(),
  customer    jsonb not null,
  items       jsonb not null,
  total_rwf   integer not null,
  status      text not null default 'pending'
              check (status in ('pending','paid','fulfilled','cancelled')),
  channel     text not null default 'flutterwave'
              check (channel in ('flutterwave','whatsapp')),
  flw_ref     text,
  created_at  timestamptz not null default now()
);

create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- ---------- Row Level Security ----------
alter table public.products enable row level security;
alter table public.orders   enable row level security;

-- Products: anyone can read; only authenticated users can write.
drop policy if exists "products read" on public.products;
create policy "products read" on public.products
  for select using (true);

drop policy if exists "products write" on public.products;
create policy "products write" on public.products
  for all to authenticated using (true) with check (true);

-- Orders: the app inserts via the service role (server route), which
-- bypasses RLS. Authenticated admins can read all orders.
drop policy if exists "orders read" on public.orders;
create policy "orders read" on public.orders
  for select to authenticated using (true);

drop policy if exists "orders update" on public.orders;
create policy "orders update" on public.orders
  for update to authenticated using (true) with check (true);

-- ---------- storage bucket for product media ----------
-- Create a public bucket named 'product-media' in the dashboard, or:
insert into storage.buckets (id, name, public)
values ('product-media', 'product-media', true)
on conflict (id) do nothing;

drop policy if exists "product-media public read" on storage.objects;
create policy "product-media public read" on storage.objects
  for select using (bucket_id = 'product-media');

drop policy if exists "product-media admin write" on storage.objects;
create policy "product-media admin write" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-media');
