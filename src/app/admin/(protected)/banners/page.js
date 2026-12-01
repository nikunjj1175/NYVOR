"use client";

import { useEffect, useState } from "react";
import ImagePicker from "@/components/admin/ImagePicker";
import {
  ErrorBox,
  Field,
  SuccessBox,
  Toggle,
  ghostBtnClass,
  inputClass,
  primaryBtnClass,
  textareaClass,
} from "@/components/admin/fields";
import { adminFetch, emptyImage } from "@/lib/admin-client";
import Loader from "@/components/ui/Loader";

const blank = {
  heading: "",
  subtitle: "",
  ctaLabel: "Shop",
  ctaHref: "/products",
  desktopImage: emptyImage(),
  mobileImage: emptyImage(),
  sortOrder: 0,
  isActive: true,
};

export default function AdminBannersPage() {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const data = await adminFetch("/api/admin/banners");
    setItems(data.items);
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      heading: item.heading,
      subtitle: item.subtitle || "",
      ctaLabel: item.ctaLabel || "",
      ctaHref: item.ctaHref || "",
      desktopImage: item.desktopImage || emptyImage(),
      mobileImage: item.mobileImage || emptyImage(),
      sortOrder: item.sortOrder || 0,
      isActive: item.isActive,
    });
    setOk("");
  }

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setOk("");
    try {
      const body = {
        heading: form.heading,
        subtitle: form.subtitle,
        ctaLabel: form.ctaLabel,
        ctaHref: form.ctaHref,
        desktopImage: form.desktopImage,
        sortOrder: Number(form.sortOrder || 0),
        isActive: form.isActive,
      };
      if (form.mobileImage?.url) body.mobileImage = form.mobileImage;

      if (editingId) {
        await adminFetch(`/api/admin/banners/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(body),
        });
        setOk("Banner updated. Check the homepage hero.");
      } else {
        await adminFetch("/api/admin/banners", {
          method: "POST",
          body: JSON.stringify(body),
        });
        setOk("Banner created.");
      }
      setForm(blank);
      setEditingId("");
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this banner?")) return;
    try {
      await adminFetch(`/api/admin/banners/${id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!items && !error) {
    return <Loader label="Loading banners" />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_26rem]">
      <div>
        <h1 className="font-serif text-4xl">Banners</h1>
        <p className="mt-2 text-sm text-muted">
          Heading, subtitle, button and images show in the homepage hero. Sort order is lowest first.
        </p>
        <div className="mt-6 space-y-3">
          <ErrorBox error={error} />
          {items?.length ? (
            items.map((item) => (
              <div key={item.id} className="rounded-2xl border border-line bg-surface p-4">
                <p className="font-serif text-xl">{item.heading}</p>
                <p className="mt-1 text-xs text-muted">
                  Order {item.sortOrder} · {item.isActive ? "Active" : "Hidden"}
                </p>
                <div className="mt-3">
                  <button type="button" className={ghostBtnClass} onClick={() => startEdit(item)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="ml-2 text-sm text-muted"
                    onClick={() => remove(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="rounded-2xl border border-line p-6 text-sm text-muted">
              No banners yet. The homepage uses a simple fallback until you add one.
            </p>
          )}
        </div>
      </div>
      <form onSubmit={onSubmit} className="h-fit space-y-4 rounded-[2rem] border border-line bg-surface p-6">
        <h2 className="font-serif text-2xl">{editingId ? "Edit banner" : "New banner"}</h2>
        <SuccessBox message={ok} />
        <Field label="Heading">
          <input
            required
            value={form.heading}
            onChange={(event) => setForm({ ...form, heading: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Subtitle">
          <textarea
            value={form.subtitle}
            onChange={(event) => setForm({ ...form, subtitle: event.target.value })}
            className={textareaClass}
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Button label">
            <input
              value={form.ctaLabel}
              onChange={(event) => setForm({ ...form, ctaLabel: event.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Button link">
            <input
              value={form.ctaHref}
              onChange={(event) => setForm({ ...form, ctaHref: event.target.value })}
              className={inputClass}
            />
          </Field>
        </div>
        <Field label="Sort order">
          <input
            type="number"
            min="0"
            value={form.sortOrder}
            onChange={(event) => setForm({ ...form, sortOrder: event.target.value })}
            className={inputClass}
          />
        </Field>
        <ImagePicker
          label="Desktop image"
          required
          value={form.desktopImage}
          onChange={(desktopImage) => setForm({ ...form, desktopImage })}
        />
        <ImagePicker
          label="Mobile image (optional)"
          value={form.mobileImage}
          onChange={(mobileImage) => setForm({ ...form, mobileImage })}
        />
        <Toggle
          label="Active"
          checked={form.isActive}
          onChange={(isActive) => setForm({ ...form, isActive })}
        />
        <div className="flex gap-3">
          <button type="submit" disabled={busy} className={primaryBtnClass}>
            {busy ? "Saving…" : "Save"}
          </button>
          {editingId ? (
            <button
              type="button"
              className={ghostBtnClass}
              onClick={() => {
                setEditingId("");
                setForm(blank);
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
