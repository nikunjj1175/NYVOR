export function roundMoney(value) {
  return Math.round(Number(value) * 100) / 100;
}

export function computeSellingPrice({
  mrp,
  discountType = "none",
  discountValue = 0,
}) {
  const original = roundMoney(Math.max(0, Number(mrp) || 0));
  const discount = Number(discountValue) || 0;

  if (discountType === "percentage") {
    const clamped = Math.min(100, Math.max(0, discount));
    return roundMoney(Math.max(0, original - (original * clamped) / 100));
  }

  if (discountType === "fixed") {
    return roundMoney(Math.max(0, original - Math.max(0, discount)));
  }

  return original;
}

export function getDisplayPricing(product) {
  const mrp = roundMoney(product.mrp);
  const sellingPrice = computeSellingPrice(product);
  const hasDiscount = sellingPrice < mrp;
  const discountPercent = hasDiscount
    ? Math.round(((mrp - sellingPrice) / mrp) * 100)
    : 0;

  return {
    mrp,
    sellingPrice,
    hasDiscount,
    discountPercent,
  };
}

export function formatPrice(value, symbol = "₹") {
  return `${symbol}${roundMoney(value).toLocaleString("en-IN")}`;
}
