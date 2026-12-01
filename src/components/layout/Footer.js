import Link from "next/link";
import NyvorLogo from "@/components/brand/NyvorLogo";

export default function Footer({ settings }) {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:justify-between">
        <div>
          <NyvorLogo href="/" settings={settings} />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            {settings?.footerNote || settings?.tagline || "Unisex fragrance, made to linger."}
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            {settings?.instagramUrl ? (
              <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-gold-strong">
                Instagram
              </a>
            ) : null}
            {settings?.facebookUrl ? (
              <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="text-gold-strong">
                Facebook
              </a>
            ) : null}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm">
          <div className="flex flex-col gap-2">
            <Link href="/about" className="text-muted hover:text-foreground">
              About
            </Link>
            <Link href="/contact" className="text-muted hover:text-foreground">
              Contact
            </Link>
            <Link href="/products" className="text-muted hover:text-foreground">
              Shop
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="/privacy-policy" className="text-muted hover:text-foreground">
              Privacy
            </Link>
            <Link href="/shipping-policy" className="text-muted hover:text-foreground">
              Shipping
            </Link>
            <Link href="/return-policy" className="text-muted hover:text-foreground">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
