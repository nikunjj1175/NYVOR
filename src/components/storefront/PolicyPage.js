import { Suspense } from "react";
import Loader from "@/components/ui/Loader";
import { getPublicSettings } from "@/lib/store";

async function PolicyBody({ field, title }) {
  const settings = await getPublicSettings();
  const text = settings[field] || "This policy has not been supplied by the store owner yet.";

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-serif text-4xl">{title}</h1>
      <div className="mt-8 space-y-4 text-sm leading-7 text-muted">
        {text.split("\n").filter(Boolean).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

export default function PolicyPage({ title, field }) {
  return (
    <Suspense fallback={<Loader />}>
      <PolicyBody title={title} field={field} />
    </Suspense>
  );
}
