import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import FloatingWhatsApp from "@/components/storefront/FloatingWhatsApp";
import { getPublicSettings, toPublicSettings } from "@/lib/store";

export default async function SiteShell({ children }) {
  const settings = toPublicSettings(await getPublicSettings());

  return (
    <div className="flex min-h-full flex-col">
      <Header settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <FloatingWhatsApp
        phone={settings.whatsappPhone}
        message={settings.defaultWhatsappMessage}
      />
    </div>
  );
}
