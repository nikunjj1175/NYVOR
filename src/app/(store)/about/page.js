import { Suspense } from "react";
import Loader from "@/components/ui/Loader";
import { getPublicSettings } from "@/lib/store";

export const metadata = {
  title: "About",
  description: "About Nyvor, a placeholder unisex perfume house.",
};

async function AboutContent() {
  const settings = await getPublicSettings();
  const paragraphs = (settings.aboutContent || "").split("\n").filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs tracking-[0.24em] text-gold-strong uppercase">
        {settings.aboutEyebrow || "The house"}
      </p>
      <h1 className="mt-3 font-serif text-4xl">{settings.brandName}</h1>
      <p className="mt-4 text-lg text-muted">{settings.tagline}</p>
      <div className="mt-8 space-y-4 text-sm leading-7 text-muted">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<Loader />}>
      <AboutContent />
    </Suspense>
  );
}
