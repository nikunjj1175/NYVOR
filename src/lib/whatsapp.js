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
  const lines = ["Hello! I am interested in this perfume.", ""];

  if (productName) lines.push(`Product: ${productName}`);
  if (size) lines.push(`Size: ${size}`);
  if (price != null) lines.push(`Price: ${currencySymbol}${price}`);
  if (productUrl) lines.push(`Product link: ${productUrl}`);

  lines.push("", "Please share more details and availability.");

  return lines.join("\n");
}
