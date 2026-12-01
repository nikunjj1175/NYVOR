"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StoreImage from "@/components/ui/StoreImage";

export default function HeroBanner({ banners = [], settings }) {
  const items = banners.filter(Boolean);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length < 2) return undefined;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [items.length]);

  const banner = items[index];
  const eyebrow = settings?.homeEyebrow || settings?.brandName || "Nyvor";

  if (!banner) {
    return (
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16">
        <div className="animate-fade-up rounded-[2rem] bg-blush px-6 py-16 sm:px-12">
          <p className="text-xs tracking-[0.28em] text-gold-strong uppercase">{eyebrow}</p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">
            {settings?.tagline || "Fragrance, worn lightly"}
          </h1>
        </div>
      </section>
    );
  }

  const image = banner.desktopImage || banner.mobileImage;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="relative overflow-hidden rounded-[2rem] bg-blush shadow-[var(--shadow-soft)]">
        <div className="absolute inset-0">
          {image?.url ? (
            <StoreImage
              src={image.url}
              alt={image.alt || banner.heading}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          ) : null}
          <div className="absolute inset-0 bg-linear-to-r from-background/90 via-background/70 to-background/20" />
        </div>
        <div className="relative max-w-xl px-6 py-16 sm:px-12 sm:py-24">
          <p className="animate-fade-up text-xs tracking-[0.28em] text-gold-strong uppercase">
            {eyebrow}
          </p>
          <h1 className="animate-fade-up delay-1 mt-4 font-serif text-4xl leading-tight text-foreground sm:text-6xl">
            {banner.heading}
          </h1>
          {banner.subtitle ? (
            <p className="animate-fade-up delay-2 mt-5 text-base leading-7 text-muted">
              {banner.subtitle}
            </p>
          ) : null}
          {banner.ctaHref ? (
            <Link
              href={banner.ctaHref}
              className="animate-fade-up delay-3 mt-8 inline-flex min-h-12 items-center rounded-full bg-gold-strong px-6 text-sm tracking-[0.16em] text-white uppercase"
            >
              {banner.ctaLabel || "Shop"}
            </Link>
          ) : null}
          {items.length > 1 ? (
            <div className="mt-8 flex gap-2">
              {items.map((item, i) => (
                <button
                  key={item.id || item.heading}
                  type="button"
                  aria-label={`Show banner ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-6 rounded-full ${i === index ? "bg-gold-strong" : "bg-line"}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
