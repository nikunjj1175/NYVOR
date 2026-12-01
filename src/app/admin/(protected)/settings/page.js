"use client";

import { useEffect, useState } from "react";
import ImagePicker from "@/components/admin/ImagePicker";
import {
  ErrorBox,
  Field,
  SuccessBox,
  inputClass,
  primaryBtnClass,
  textareaClass,
} from "@/components/admin/fields";
import { adminFetch } from "@/lib/admin-client";
import Loader from "@/components/ui/Loader";

const groups = [
  {
    title: "Brand",
    keys: [
      ["brandName", "Brand name", "text"],
      ["tagline", "Tagline", "text"],
      ["logoTagline", "Logo subtitle", "text"],
    ],
  },
  {
    title: "WhatsApp & contact",
    keys: [
      ["whatsappPhone", "WhatsApp number with country code", "text"],
      ["defaultWhatsappMessage", "Default WhatsApp message", "textarea"],
      ["contactEmail", "Contact email", "email"],
      ["contactPhone", "Contact phone", "text"],
    ],
  },
  {
    title: "Social",
    keys: [
      ["instagramUrl", "Instagram URL", "url"],
      ["facebookUrl", "Facebook URL", "url"],
    ],
  },
  {
    title: "Currency",
    keys: [
      ["currency", "Currency code", "text"],
      ["currencySymbol", "Currency symbol", "text"],
    ],
  },
  {
    title: "SEO",
    keys: [
      ["seoTitle", "SEO title", "text"],
      ["seoDescription", "SEO description", "textarea"],
    ],
  },
  {
    title: "Homepage copy",
    keys: [
      ["homeEyebrow", "Hero eyebrow", "text"],
      ["categoriesTitle", "Categories heading", "text"],
      ["featuredTitle", "Featured heading", "text"],
      ["bestSellersTitle", "Best sellers heading", "text"],
      ["newestTitle", "New arrivals heading", "text"],
      ["offersTitle", "Offers heading", "text"],
      ["homeAboutHeading", "About card heading", "text"],
      ["homeWhatsappHeading", "WhatsApp card heading", "text"],
      ["homeWhatsappBody", "WhatsApp card text", "textarea"],
    ],
  },
  {
    title: "Shop, about & contact pages",
    keys: [
      ["shopHeading", "Shop heading", "text"],
      ["shopIntro", "Shop intro", "textarea"],
      ["aboutEyebrow", "About eyebrow", "text"],
      ["aboutContent", "About page content", "textarea"],
      ["contactHeading", "Contact heading", "text"],
      ["contactIntro", "Contact intro", "textarea"],
      ["footerNote", "Footer note", "textarea"],
    ],
  },
  {
    title: "Policies",
    keys: [
      ["privacyPolicy", "Privacy policy", "textarea"],
      ["shippingPolicy", "Shipping policy", "textarea"],
      ["returnPolicy", "Return policy", "textarea"],
    ],
  },
];

export default function AdminSettingsPage() {
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    adminFetch("/api/admin/settings")
      .then((data) => setForm(data.settings))
      .catch((err) => setError(err.message));
  }, []);

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setOk("");
    try {
      const data = await adminFetch("/api/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      setForm(data.settings);
      setOk("Settings saved. Refresh the storefront to see copy, logo and contact details.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!form && !error) {
    return <Loader label="Loading settings" />;
  }

  if (!form) {
    return <ErrorBox error={error} />;
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-10">
      <div>
        <h1 className="font-serif text-4xl">Store settings</h1>
        <p className="mt-2 text-sm text-muted">
          Every field here is used on the public site: header, footer, contact, policies and SEO.
        </p>
      </div>
      <ErrorBox error={error} />
      <SuccessBox message={ok} />

      <ImagePicker
        label="Logo"
        value={{ url: form.logoUrl || "", alt: form.brandName, publicId: "" }}
        onChange={(image) => setForm({ ...form, logoUrl: image.url || "" })}
      />
      <ImagePicker
        label="SEO / share image"
        value={{ url: form.seoImage || "", alt: form.seoTitle || "", publicId: "" }}
        onChange={(image) => setForm({ ...form, seoImage: image.url || "" })}
      />

      {groups.map((group) => (
        <section key={group.title} className="space-y-4 rounded-[2rem] border border-line bg-surface p-6">
          <h2 className="font-serif text-2xl">{group.title}</h2>
          {group.keys.map(([key, label, type]) => (
            <Field key={key} label={label}>
              {type === "textarea" ? (
                <textarea
                  value={form[key] || ""}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  className={textareaClass}
                />
              ) : (
                <input
                  type={type === "email" || type === "url" ? "text" : type}
                  value={form[key] || ""}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  className={inputClass}
                />
              )}
            </Field>
          ))}
        </section>
      ))}

      <button type="submit" disabled={busy} className={primaryBtnClass}>
        {busy ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
