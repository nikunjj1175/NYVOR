import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductBuyBox from "@/components/storefront/ProductBuyBox";
import ProductCard from "@/components/storefront/ProductCard";
import ProductGallery from "@/components/storefront/ProductGallery";
import Loader from "@/components/ui/Loader";
import { getPublicEnv } from "@/lib/env";
import { getPublicProduct, getPublicSettings } from "@/lib/store";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const result = await getPublicProduct(slug);
  if (!result) {
    return { title: "Product" };
  }

  const { product } = result;
  const image = product.images?.[0]?.url;
  return {
    title: product.name,
    description: product.shortDescription || product.description,
    alternates: {
      canonical: `${getPublicEnv().NEXT_PUBLIC_SITE_URL}/product/${product.slug}`,
    },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.shortDescription,
    },
  };
}

async function ProductContent({ params }) {
  const { slug } = await params;
  const [result, settings] = await Promise.all([
    getPublicProduct(slug),
    getPublicSettings(),
  ]);

  if (!result) {
    notFound();
  }

  const { product, related } = result;
  const siteUrl = getPublicEnv().NEXT_PUBLIC_SITE_URL;
  const productUrl = `${siteUrl}/product/${product.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: product.images?.map((item) => item.url).filter(Boolean),
    offers: {
      "@type": "Offer",
      priceCurrency: settings.currency || "INR",
      price: product.sellingPrice,
      availability:
        product.stockStatus === "out_of_stock"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: productUrl,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 pb-36 sm:px-6 md:pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <p className="text-xs tracking-[0.24em] text-gold-strong uppercase">
            {product.gender} · {product.fragranceFamily}
          </p>
          <h1 className="mt-3 font-serif text-4xl">{product.name}</h1>
          {product.isDemo ? (
            <p className="mt-2 text-sm text-gold-strong">Demo product — not a live SKU.</p>
          ) : null}
          <p className="mt-4 text-sm leading-7 text-muted">{product.description}</p>
          <dl className="mt-6 grid gap-3 text-sm">
            <div>
              <dt className="text-muted">Top notes</dt>
              <dd>{product.topNotes || "—"}</dd>
            </div>
            <div>
              <dt className="text-muted">Heart notes</dt>
              <dd>{product.middleNotes || "—"}</dd>
            </div>
            <div>
              <dt className="text-muted">Base notes</dt>
              <dd>{product.baseNotes || "—"}</dd>
            </div>
          </dl>
          <ProductBuyBox
            product={product}
            settings={settings}
            productUrl={productUrl}
          />
        </div>
      </div>
      {related.length ? (
        <section className="mt-16">
          <h2 className="font-serif text-3xl">Related</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((item, index) => (
              <ProductCard
                key={item.id || item.slug}
                product={item}
                currencySymbol={settings.currencySymbol}
                index={index}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <ProductContent params={params} />
    </Suspense>
  );
}
