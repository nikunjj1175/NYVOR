import { Suspense } from "react";
import Link from "next/link";
import HeroBanner from "@/components/storefront/HeroBanner";
import ProductCard from "@/components/storefront/ProductCard";
import WhatsAppButton from "@/components/storefront/WhatsAppButton";
import Loader from "@/components/ui/Loader";
import StoreImage from "@/components/ui/StoreImage";
import { getHomeData } from "@/lib/store";

export const metadata = {
  title: "Home",
  description: "Nyvor unisex perfume storefront. Demo catalogue until the owner supplies products.",
};

function ProductRow({ title, products, currencySymbol }) {
  if (!products?.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="font-serif text-3xl">{title}</h2>
        <Link href="/products" className="text-sm text-gold-strong">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id || product.slug}
            product={product}
            currencySymbol={currencySymbol}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

async function HomeContent() {
  const data = await getHomeData();

  return (
    <>
      <HeroBanner banners={data.banners} settings={data.settings} />
      {data.source === "demo" ? (
        <p className="mx-auto max-w-6xl px-4 pt-6 text-sm text-muted sm:px-6">
          Showing demo content. Add products in admin to replace it.
        </p>
      ) : null}

      {data.categories.length ? (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-serif text-3xl">
            {data.settings.categoriesTitle || "Categories"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {data.categories.map((category) => (
              <Link
                key={category.id || category.slug}
                href={`/products?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-blush"
              >
                <div className="relative aspect-[5/4]">
                  {category.image?.url ? (
                    <StoreImage
                      src={category.image.url}
                      alt={category.name}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-background/35" />
                  <p className="absolute inset-x-4 bottom-4 font-serif text-2xl">
                    {category.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <ProductRow
        title={data.settings.featuredTitle || "Featured"}
        products={data.featured}
        currencySymbol={data.settings.currencySymbol}
      />
      <ProductRow
        title={data.settings.bestSellersTitle || "Best sellers"}
        products={data.bestSellers}
        currencySymbol={data.settings.currencySymbol}
      />
      <ProductRow
        title={data.settings.newestTitle || "New arrivals"}
        products={data.newest}
        currencySymbol={data.settings.currencySymbol}
      />
      <ProductRow
        title={data.settings.offersTitle || "Active offers"}
        products={data.offers}
        currencySymbol={data.settings.currencySymbol}
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-surface p-8 shadow-[var(--shadow-soft)]">
          <p className="text-xs tracking-[0.24em] text-gold-strong uppercase">
            {data.settings.aboutEyebrow || "The house"}
          </p>
          <h2 className="mt-3 font-serif text-3xl">
            {data.settings.homeAboutHeading || "A quieter kind of luxury"}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            {data.settings.aboutContent?.slice(0, 360) || data.settings.tagline}
          </p>
          <Link href="/about" className="mt-6 inline-block text-sm text-gold-strong">
            Read about {data.settings.brandName}
          </Link>
        </div>
        <div className="rounded-[2rem] bg-blush p-8">
          <h2 className="font-serif text-3xl">
            {data.settings.homeWhatsappHeading || "Ask on WhatsApp"}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            {data.settings.homeWhatsappBody ||
              "Availability, sizes and orders are confirmed in chat."}
          </p>
          <div className="mt-6">
            <WhatsAppButton
              phone={data.settings.whatsappPhone}
              message={data.settings.defaultWhatsappMessage}
              label={`Contact ${data.settings.brandName}`}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<Loader />}>
      <HomeContent />
    </Suspense>
  );
}
