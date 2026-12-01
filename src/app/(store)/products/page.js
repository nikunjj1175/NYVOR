import { Suspense } from "react";
import Link from "next/link";
import CatalogueFilters from "@/components/storefront/CatalogueFilters";
import ProductCard from "@/components/storefront/ProductCard";
import { ProductGridSkeleton } from "@/components/ui/Loader";
import { listPublicCategories, listPublicProducts, getPublicSettings } from "@/lib/store";
import { productQuerySchema } from "@/lib/validations";

export const metadata = {
  title: "Shop",
  description: "Browse Nyvor unisex perfumes. Search, filter and sort the catalogue.",
};

async function Catalogue({ searchParams }) {
  const raw = await searchParams;
  const parsed = productQuerySchema.safeParse(raw);
  const query = parsed.success ? parsed.data : { page: 1, limit: 12, sort: "newest" };
  const [{ items, total, page, limit, source }, categories, settings] = await Promise.all([
    listPublicProducts(query),
    listPublicCategories(),
    getPublicSettings(),
  ]);
  const pages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-xs tracking-[0.24em] text-gold-strong uppercase">Catalogue</p>
      <h1 className="mt-3 font-serif text-4xl">
        {settings.shopHeading || "Shop perfumes"}
      </h1>
      <p className="mt-3 text-sm text-muted">
        {settings.shopIntro ||
          (source === "demo"
            ? "Demo products are shown until the live catalogue is added."
            : `${total} product${total === 1 ? "" : "s"}`)}
      </p>
      <div className="mt-8">
        <CatalogueFilters categories={categories.items} />
      </div>
      <div className="mt-8">
        {items.length ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((product, index) => (
              <ProductCard
                key={product.id || product.slug}
                product={product}
                currencySymbol={settings.currencySymbol}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-line bg-surface p-10 text-muted">
            No products match these filters.
          </p>
        )}
      </div>
      {pages > 1 ? (
        <div className="mt-10 flex justify-center gap-3">
          {Array.from({ length: pages }).map((_, index) => {
            const next = String(index + 1);
            const params = new URLSearchParams(
              Object.fromEntries(
                Object.entries(query)
                  .filter(([, value]) => value !== "" && value != null)
                  .map(([key, value]) => [key, String(value)]),
              ),
            );
            params.set("page", next);
            return (
              <Link
                key={next}
                href={`/products?${params.toString()}`}
                className={`min-h-11 min-w-11 rounded-full border px-3 py-2 text-center text-sm ${
                  page === index + 1 ? "border-gold bg-blush" : "border-line"
                }`}
              >
                {next}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export default function ProductsPage({ searchParams }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10"><ProductGridSkeleton /></div>}>
      <Catalogue searchParams={searchParams} />
    </Suspense>
  );
}
