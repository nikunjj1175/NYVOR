"use client";

import { useState } from "react";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export default function WhatsAppButton({
  phone,
  message,
  product,
  size,
  productUrl,
  currencySymbol = "₹",
  label = "Buy Now on WhatsApp",
  className = "",
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function openWhatsApp() {
    setError("");

    // productUrl comes from the server. If it's missing for any reason,
    // use the current browser URL — this is always correct on the client.
    const resolvedProductUrl = productUrl || window.location.href;

    const text =
      message ||
      buildProductEnquiryMessage({
        productName: product?.name,
        size,
        price: product?.pricing?.sellingPrice ?? product?.sellingPrice,
        productUrl: resolvedProductUrl,
        currencySymbol,
      });
    const url = buildWhatsAppUrl({ phone, message: text });

    if (!url) {
      setError(
        "WhatsApp is not configured yet. Add a number in admin settings or WHATSAPP_PHONE_NUMBER.",
      );
      return;
    }

    setBusy(true);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product?.id || "",
          source: product ? "buy_now" : "contact",
        }),
      });
    } catch {
      // Click tracking is optional; still open WhatsApp.
    }

    window.open(url, "_blank", "noopener,noreferrer");
    setBusy(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={openWhatsApp}
        disabled={busy}
        className={`inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold-strong px-6 text-sm tracking-[0.16em] text-white uppercase transition hover:bg-gold disabled:opacity-60 ${className}`}
      >
        {busy ? "Opening WhatsApp…" : label}
      </button>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
      <p className="mt-2 text-xs leading-5 text-muted">
        WhatsApp opens with a pre-filled message. You still press Send.
      </p>
    </div>
  );
}
