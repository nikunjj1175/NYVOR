import Link from "next/link";
import Price from "@/components/storefront/Price";
import StoreImage from "@/components/ui/StoreImage";

export default function ProductCard({ product, currencySymbol = "₹", index = 0 }) {
  const image =
    product.images?.find((item) => item.isPrimary) || product.images?.[0];
  const delay = Math.min(index, 5);

  return (
    <article
      className={`group animate-fade-up overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow-soft)] delay-${delay}`}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-blush">
          {image?.url ? (
            <StoreImage
              src={image.url}
              alt={image.alt || product.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center text-gold">Nyvor</div>
          )}
          {product.isDemo ? (
            <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2 py-1 text-[10px] tracking-[0.16em] text-gold-strong uppercase">
              Demo
            </span>
          ) : null}
          {product.stockStatus === "out_of_stock" ? (
            <span className="absolute top-3 right-3 rounded-full bg-foreground/80 px-2 py-1 text-[10px] tracking-wide text-white uppercase">
              Out of stock
            </span>
          ) : null}
        </div>
        <div className="space-y-2 p-4">
          <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
            {product.fragranceFamily || product.gender}
          </p>
          <h3 className="font-serif text-xl text-foreground">{product.name}</h3>
          <Price product={product} symbol={currencySymbol} />
        </div>
      </Link>
    </article>
  );
}
