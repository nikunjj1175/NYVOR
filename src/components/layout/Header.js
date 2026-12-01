"use client";

import Link from "next/link";
import NyvorLogo from "@/components/brand/NyvorLogo";
import { useUiState } from "@/hooks/useUiState";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ settings }) {
  const { isMobileNavOpen, toggleMobileNav, closeMobileNav } = useUiState();
  const whatsapp = buildWhatsAppUrl({
    phone: settings?.whatsappPhone,
    message: settings?.defaultWhatsappMessage,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-4 sm:px-6">
        <NyvorLogo onClick={closeMobileNav} settings={settings} />

        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold px-4 py-2 text-gold-strong hover:bg-blush"
            >
              WhatsApp
            </a>
          ) : null}
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line text-sm md:hidden"
          aria-expanded={isMobileNavOpen}
          aria-controls="mobile-nav"
          onClick={toggleMobileNav}
        >
          {isMobileNavOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isMobileNavOpen ? (
        <nav id="mobile-nav" className="animate-fade-up border-t border-line px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block min-h-11 py-2 text-muted hover:text-foreground"
                  onClick={closeMobileNav}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
