import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import { formatRWF, whatsappLink } from "@/lib/utils";
import { BRAND, CATEGORIES } from "@/lib/brand";
import ProductViewer from "@/components/three/ProductViewer";
import AddToCartButton from "@/components/site/AddToCartButton";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.short_desc,
    openGraph: { images: product.images, title: product.name },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 4);
  const categoryName =
    CATEGORIES.find((c) => c.slug === product.category)?.name ??
    product.category;
  const onSale =
    product.compare_at_rwf && product.compare_at_rwf > product.price_rwf;

  return (
    <div className="mx-auto max-w-[1280px] px-5 md:px-8 pt-[110px] pb-[var(--spacing-section)]">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 font-mono text-xs text-ash">
        <Link href="/shop" className="hover:text-champagne transition-colors">Shop</Link>
        <span>/</span>
        <Link href={`/shop?c=${product.category}`} className="hover:text-champagne transition-colors">
          {categoryName}
        </Link>
        <span>/</span>
        <span className="text-porcelain-dim">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Viewer */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductViewer product={product} />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="label mb-3">{categoryName}</p>
          <h1 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.04]">
            {product.name}
          </h1>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl text-steel">
              {formatRWF(product.price_rwf)}
            </span>
            {onSale && (
              <span className="font-mono text-sm text-ash line-through">
                {formatRWF(product.compare_at_rwf!)}
              </span>
            )}
          </div>

          <p className="mt-6 max-w-prose leading-[1.7] text-porcelain-dim/85">
            {product.description}
          </p>

          {/* Stock */}
          <p className="mt-5 flex items-center gap-2 text-sm">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                product.stock > 0 ? "bg-[#1faf54]" : "bg-ash"
              }`}
            />
            <span className="text-porcelain-dim/80">
              {product.stock > 0
                ? product.stock <= 5
                  ? `Only ${product.stock} left in stock`
                  : "In stock"
                : "Currently sold out"}
            </span>
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AddToCartButton product={product} full className="sm:flex-1" />
            <a
              href={whatsappLink(
                `Hello ${BRAND.shortName} 👋 I'm interested in the ${product.name} (${formatRWF(product.price_rwf)}). Is it available?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-6 py-3.5 text-sm text-porcelain transition-colors duration-300 hover:border-champagne/60 hover:text-champagne"
            >
              Ask on WhatsApp
            </a>
          </div>

          {/* Specs */}
          <div className="mt-12">
            <p className="label mb-4">Specifications</p>
            <dl className="divide-y divide-white/8 border-y border-white/8">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3.5">
                  <dt className="text-sm text-ash">{k}</dt>
                  <dd className="text-sm text-porcelain text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Trust line */}
          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              ["Lifetime", "guarantee"],
              ["24h", "Kigali delivery"],
              ["MoMo / card", "secure pay"],
            ].map(([a, b]) => (
              <div key={b} className="glass rounded-xl px-3 py-4">
                <p className="font-display text-base text-porcelain">{a}</p>
                <p className="label !text-[0.52rem] mt-1">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-[var(--spacing-section)]">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              More from {categoryName}
            </h2>
            <Link href={`/shop?c=${product.category}`} className="text-sm text-porcelain-dim hover:text-champagne transition-colors">
              View all
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
