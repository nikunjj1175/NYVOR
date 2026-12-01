export function normalizeWhatsAppNumber(value) {
  if (!value) {
    return "";
  }

  const digits = String(value).replace(/\D/g, "");
  return digits;
}

export function isValidWhatsAppNumber(value) {
  const digits = normalizeWhatsAppNumber(value);
  return digits.length >= 10 && digits.length <= 15;
}

export function buildWhatsAppUrl({ phone, message }) {
  const digits = normalizeWhatsAppNumber(phone);

  if (!isValidWhatsAppNumber(digits)) {
    return null;
  }

  const text = encodeURIComponent(message || "");
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildProductEnquiryMessage({
  productName,
  size,
  price,
  productUrl,
  currencySymbol = "₹",
}) {
  const sizeLine = size ? `Size: ${size}\n` : "";

  return `Hello! I am interested in this perfume.

Product: ${productName}
${sizeLine}Price: ${currencySymbol}${price}
Product link: ${productUrl}

Please share more details and availability.`;
}
