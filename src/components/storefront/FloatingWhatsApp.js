"use client";

import WhatsAppButton from "@/components/storefront/WhatsAppButton";

export default function FloatingWhatsApp({ phone, message }) {
  if (!phone) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 w-[min(100%-2rem,18rem)] animate-fade-up md:right-6 md:bottom-6">
      <div className="rounded-2xl border border-line bg-surface/95 p-3 shadow-[var(--shadow-soft)] backdrop-blur">
        <p className="mb-2 text-[11px] tracking-[0.18em] text-gold-strong uppercase">
          Chat on WhatsApp
        </p>
        <WhatsAppButton
          phone={phone}
          message={message}
          label="Message Nyvor"
          className="animate-[pulse-gold_2.8s_ease-in-out_infinite]"
        />
      </div>
    </div>
  );
}
