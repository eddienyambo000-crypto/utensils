"use client";

import { useCallbackRef } from "@/components/admin/useCallbackRef";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import type { Order, Product } from "@/lib/types";
import { formatRWF } from "@/lib/utils";
import { SEED_PRODUCTS } from "@/lib/seed";
import ProductEditor from "@/components/admin/ProductEditor";

const sb = getSupabase();

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!sb) {
      setReady(true);
      return;
    }
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!isSupabaseConfigured || !sb) {
    return (
      <Shell>
        <div className="glass rounded-2xl p-8 text-center">
          <h1 className="font-display text-2xl">Admin not yet connected</h1>
          <p className="mt-3 text-sm text-porcelain-dim/80">
            Add your Supabase keys to <code className="text-champagne">.env.local</code>,
            run <code className="text-champagne">supabase/schema.sql</code>, then reload
            to manage products and orders.
          </p>
        </div>
      </Shell>
    );
  }

  if (!ready) return <Shell><p className="text-ash">Loading…</p></Shell>;
  if (!session) return <Shell><Login /></Shell>;
  return <Shell><Dashboard /></Shell>;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1100px] px-5 md:px-8 pt-[110px] pb-24">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="label mb-2">Oreste · Admin</p>
          <h1 className="font-display text-3xl font-semibold">Studio</h1>
        </div>
        {sb && (
          <button onClick={() => sb.auth.signOut()} className="text-sm text-ash hover:text-porcelain transition-colors">
            Sign out
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!sb) return;
    setBusy(true);
    setErr(null);
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setErr(error.message);
  }

  const f = "w-full rounded-lg border border-white/12 bg-obsidian px-3 py-2.5 text-sm focus:border-champagne/60 focus:outline-none";
  return (
    <form onSubmit={submit} className="mx-auto max-w-sm glass rounded-2xl p-8">
      <h2 className="font-display text-xl mb-6">Sign in</h2>
      <div className="space-y-3">
        <input className={f} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        <input className={f} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        {err && <p className="text-sm text-red-300">{err}</p>}
        <button disabled={busy} className="w-full rounded-full bg-porcelain py-3 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </div>
    </form>
  );
}

function Dashboard() {
  const [tab, setTab] = useState<"products" | "orders">("products");
  return (
    <>
      <div className="mb-6 inline-flex gap-1 rounded-full border border-white/12 p-1">
        {(["products", "orders"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-sm capitalize transition-colors ${tab === t ? "bg-porcelain text-obsidian" : "text-porcelain-dim hover:text-porcelain"}`}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === "products" ? <Products /> : <Orders />}
    </>
  );
}

function Products() {
  const [rows, setRows] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);

  const load = useCallbackRef(async () => {
    if (!sb) return;
    const { data } = await sb.from("products").select("*").order("created_at", { ascending: false });
    setRows((data as Product[]) ?? []);
  });

  useEffect(() => { load(); }, [load]);

  async function del(id: string) {
    if (!sb || !confirm("Delete this product?")) return;
    await sb.from("products").delete().eq("id", id);
    load();
  }

  return (
    <div>
      <div className="mb-5 flex justify-end gap-3">
        {rows.length === 0 && (
          <button
            onClick={async () => {
              if (!sb) return;
              await sb.from("products").upsert(SEED_PRODUCTS);
              load();
            }}
            className="rounded-full border border-white/14 px-5 py-2.5 text-sm text-porcelain-dim hover:text-porcelain transition-colors"
          >
            Seed sample catalog
          </button>
        )}
        <button
          onClick={() => { setEditing(null); setOpen(true); }}
          className="rounded-full bg-champagne px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne-bright transition-colors"
        >
          + New product
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="py-16 text-center text-ash">No products yet. Add your first piece.</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/8">
          {rows.map((p) => (
            <div key={p.id} className="flex items-center gap-4 border-b border-white/8 px-4 py-3 last:border-0">
              <div className="flex-1">
                <p className="text-sm text-porcelain">{p.name}</p>
                <p className="font-mono text-xs text-ash">{p.category} · stock {p.stock} {p.featured && "· ★"}</p>
              </div>
              <span className="font-mono text-sm text-champagne">{formatRWF(p.price_rwf)}</span>
              <button onClick={() => { setEditing(p); setOpen(true); }} className="text-xs text-porcelain-dim hover:text-porcelain">Edit</button>
              <button onClick={() => del(p.id)} className="text-xs text-ash hover:text-red-300">Delete</button>
            </div>
          ))}
        </div>
      )}

      {open && sb && (
        <ProductEditor
          sb={sb}
          initial={editing}
          onClose={() => setOpen(false)}
          onSaved={() => { setOpen(false); load(); }}
        />
      )}
    </div>
  );
}

function Orders() {
  const [rows, setRows] = useState<Order[]>([]);

  const load = useCallbackRef(async () => {
    if (!sb) return;
    const { data } = await sb.from("orders").select("*").order("created_at", { ascending: false });
    setRows((data as Order[]) ?? []);
  });
  useEffect(() => { load(); }, [load]);

  async function setStatus(id: string, status: Order["status"]) {
    if (!sb) return;
    await sb.from("orders").update({ status }).eq("id", id);
    load();
  }

  if (rows.length === 0) return <p className="py-16 text-center text-ash">No orders yet.</p>;

  return (
    <div className="space-y-3">
      {rows.map((o) => (
        <div key={o.id} className="glass rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-porcelain">{o.customer.name} · {o.customer.phone}</p>
              <p className="text-xs text-ash">{o.customer.address}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-lg text-steel">{formatRWF(o.total_rwf)}</span>
              <select
                value={o.status}
                onChange={(e) => setStatus(o.id, e.target.value as Order["status"])}
                className="rounded-lg border border-white/12 bg-obsidian px-2 py-1.5 text-xs"
              >
                {["pending", "paid", "fulfilled", "cancelled"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-white/8 pt-3">
            {o.items.map((i) => (
              <span key={i.productId} className="rounded-full border border-white/10 px-3 py-1 text-xs text-porcelain-dim">
                {i.qty}× {i.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
