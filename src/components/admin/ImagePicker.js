"use client";

import { useState } from "react";
import { emptyImage, uploadAdminImage } from "@/lib/admin-client";
import { Field, inputClass } from "@/components/admin/fields";

export default function ImagePicker({
  label = "Image",
  value,
  onChange,
  required = false,
}) {
  const image = value || emptyImage();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function patch(next) {
    onChange({ ...image, ...next });
  }

  async function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadAdminImage(file);
      onChange({ ...image, ...uploaded });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <p className="text-sm">{label}</p>
      {image.url ? (
        <div className="mt-3 overflow-hidden rounded-xl bg-blush">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.url} alt={image.alt || label} className="h-40 w-full object-cover" />
        </div>
      ) : null}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label="Image URL">
          <input
            value={image.url || ""}
            required={required}
            onChange={(event) => patch({ url: event.target.value })}
            placeholder="https://..."
            className={inputClass}
          />
        </Field>
        <Field label="Alt text">
          <input
            value={image.alt || ""}
            onChange={(event) => patch({ alt: event.target.value })}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 text-sm">
          {busy ? "Uploading…" : "Upload file"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            onChange={onFile}
            disabled={busy}
          />
        </label>
        {image.url ? (
          <button
            type="button"
            className="text-sm text-muted"
            onClick={() => onChange(emptyImage())}
          >
            Remove
          </button>
        ) : null}
      </div>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
