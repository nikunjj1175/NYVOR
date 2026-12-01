import { Cormorant_Garamond, Outfit } from "next/font/google";
import StoreProvider from "@/components/providers/StoreProvider";
import RouteProgress from "@/components/ui/RouteProgress";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
});

export async function generateMetadata() {
  const siteUrl = await getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Nyvor · Unisex Perfume Store",
      template: "%s · Nyvor",
    },
    description:
      "A mobile-first unisex perfume storefront. Browse fragrances and enquire on WhatsApp.",
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Nyvor",
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <StoreProvider>
          <RouteProgress />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
