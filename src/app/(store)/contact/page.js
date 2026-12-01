import { Suspense } from "react";
import Loader from "@/components/ui/Loader";
import WhatsAppButton from "@/components/storefront/WhatsAppButton";
import { getPublicSettings } from "@/lib/store";

export const metadata = {
  title: "Contact",
  description: "Contact Nyvor on WhatsApp or by the details in store settings.",
};

async function ContactContent() {
  const settings = await getPublicSettings();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs tracking-[0.24em] text-gold-strong uppercase">Contact</p>
      <h1 className="mt-3 font-serif text-4xl">
        {settings.contactHeading || `Talk to ${settings.brandName}`}
      </h1>
      <p className="mt-4 text-sm leading-7 text-muted">
        {settings.contactIntro ||
          "Use WhatsApp for product questions. Contact details appear here once they are added in admin settings."}
      </p>
      <dl className="mt-8 space-y-3 text-sm">
        <div>
          <dt className="text-muted">Email</dt>
          <dd>{settings.contactEmail || "Not supplied yet"}</dd>
        </div>
        <div>
          <dt className="text-muted">Phone</dt>
          <dd>{settings.contactPhone || "Not supplied yet"}</dd>
        </div>
      </dl>
      <div className="mt-8 max-w-sm">
        <WhatsAppButton
          phone={settings.whatsappPhone}
          message={settings.defaultWhatsappMessage}
          label={`WhatsApp ${settings.brandName}`}
        />
      </div>
    </article>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<Loader />}>
      <ContactContent />
    </Suspense>
  );
}
