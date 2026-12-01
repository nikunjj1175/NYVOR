"use client";

import { useMemo, useState } from "react";
import Price from "@/components/storefront/Price";
import WhatsAppButton from "@/components/storefront/WhatsAppButton";
import { computeSellingPrice, getDisplayPricing } from "@/lib/pricing";

export default function ProductBuyBox({ product, settings, productUrl }) {
  const [size, setSize] = useState(product.sizes?.[0]?.label || "");
  const selected = product.sizes?.find((item) => item.label === size);
  const priced = useMemo(() => {
    const mrp = selected?.mrp ?? product.mrp;
    const sellingPrice = computeSellingPrice({
      mrp,
      discountType: product.discountType,
      discountValue: product.discountValue,
    });
    return {
      ...product,
      mrp,
      sellingPrice,
      pricing: getDisplayPricing({
        mrp,
        sellingPrice,
        discountType: product.discountType,
        discountValue: product.discountValue,
      }),
    };
  }, [product, selected]);

  return (
    <div>
      <Price
        product={priced}
        symbol={settings.currencySymbol}
        className="mt-4 text-lg"
      />
      {product.sizes?.length ? (
        <fieldset className="mt-6">
          <legend className="text-xs tracking-[0.18em] text-muted uppercase">
            Size
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setSize(option.label)}
                className={`min-h-11 rounded-full border px-4 text-sm ${
                  size === option.label
                    ? "border-gold bg-blush text-gold-strong"
                    : "border-line text-muted"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}
      <p className="mt-4 text-sm text-muted">
        {product.stockStatus === "in_stock"
          ? "In stock"
          : product.stockStatus === "limited"
            ? "Limited availability"
            : "Currently unavailable"}
      </p>
      <div className="mt-6">
        <WhatsAppButton
          phone={settings.whatsappPhone}
          product={priced}
          size={size}
          productUrl={productUrl}
          currencySymbol={settings.currencySymbol}
        />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-background/95 p-3 backdrop-blur md:hidden">
        <WhatsAppButton
          phone={settings.whatsappPhone}
          product={priced}
          size={size}
          productUrl={productUrl}
          currencySymbol={settings.currencySymbol}
        />
      </div>
    </div>
  );
}
