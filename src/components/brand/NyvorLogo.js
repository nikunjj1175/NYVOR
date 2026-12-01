import Link from "next/link";
import { cn } from "@/utils/cn";

export default function NyvorLogo({
  href = "/",
  className,
  wordmark = true,
  onClick,
  settings,
}) {
  const brand = settings?.brandName || "Nyvor";
  const tagline = settings?.logoTagline || "Unisex perfume";
  const logoUrl = settings?.logoUrl;

  const mark = (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="" className="h-9 w-9 rounded-2xl object-contain" />
      ) : (
        <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
          <rect x="1" y="1" width="46" height="46" rx="14" fill="#fffdf9" stroke="#b8894a" />
          <path
            d="M24 8c1.2 0 2.2.8 2.5 2l.7 3.2h2.6c1.4 0 2.2 1.6 1.4 2.8L24 38 16.8 16c-.8-1.2 0-2.8 1.4-2.8h2.6l.7-3.2C21.8 8.8 22.8 8 24 8Z"
            fill="#b8894a"
          />
          <path
            d="M24 14c.4 3 2.2 5.4 4.6 6.4-1.7 4.6-4.6 8.2-4.6 12.6 0-4.4-2.9-8-4.6-12.6C22 19.4 23.6 17 24 14Z"
            fill="#f6f1e8"
            className="origin-top animate-[drop_2.4s_ease-in-out_infinite]"
          />
        </svg>
      )}
      {wordmark ? (
        <span className="leading-none">
          <span className="block font-serif text-xl tracking-[0.28em] text-gold-strong uppercase">
            {brand}
          </span>
          <span className="mt-1 block text-[10px] tracking-[0.22em] text-muted uppercase">
            {tagline}
          </span>
        </span>
      ) : null}
    </span>
  );

  if (!href) {
    return mark;
  }

  return (
    <Link href={href} className="inline-flex" onClick={onClick} aria-label={`${brand} home`}>
      {mark}
    </Link>
  );
}
