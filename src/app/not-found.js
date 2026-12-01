import Link from "next/link";
import NyvorLogo from "@/components/brand/NyvorLogo";

export default function NotFound() {
  return (
    <div className="grid min-h-full place-items-center px-4 py-24">
      <div className="text-center">
        <NyvorLogo href="/" className="justify-center" />
        <h1 className="mt-8 font-serif text-4xl">Page not found</h1>
        <p className="mt-3 text-muted">This path is not in the Nyvor storefront.</p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-gold-strong px-5 text-sm text-white"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
