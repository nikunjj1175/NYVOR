import { formatPrice } from "@/lib/pricing";

export default function Price({ product, symbol = "₹", className = "" }) {
  const pricing = product.pricing || {
    mrp: product.mrp,
    sellingPrice: product.sellingPrice,
    hasDiscount: product.sellingPrice < product.mrp,
    discountPercent: 0,
  };

  return (
    <div className={`flex flex-wrap items-baseline gap-2 ${className}`}>
      <span className="text-base font-medium text-foreground">
        {formatPrice(pricing.sellingPrice, symbol)}
      </span>
      {pricing.hasDiscount ? (
        <>
          <span className="text-sm text-muted line-through">
            {formatPrice(pricing.mrp, symbol)}
          </span>
          {pricing.discountPercent > 0 ? (
            <span className="rounded-full bg-blush px-2 py-0.5 text-[11px] tracking-wide text-gold-strong">
              {pricing.discountPercent}% off
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
