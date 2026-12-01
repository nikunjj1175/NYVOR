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
import { slugify } from "@/lib/slug";
import Loader from "@/components/ui/Loader";

const blank = {
  name: "",
  slug: "",
  description: "",
  image: emptyImage(),
  isActive: true,
};

export default function AdminCategoriesPage() {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const data = await adminFetch("/api/admin/categories");
    setItems(data.items);
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      slug: item.slug,
      description: item.description || "",
      image: item.image || emptyImage(),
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
        name: form.name,
        description: form.description,
        isActive: form.isActive,
      };
      const slug = slugify(form.slug || form.name);
      if (slug) body.slug = slug;
      body.image = form.image?.url ? form.image : null;

      if (editingId) {
        await adminFetch(`/api/admin/categories/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(body),
        });
        setOk("Category updated. It now shows on Home and Shop filters.");
      } else {
        await adminFetch("/api/admin/categories", {
          method: "POST",
          body: JSON.stringify(body),
        });
        setOk("Category created.");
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
    if (!window.confirm("Delete this category?")) return;
    try {
      await adminFetch(`/api/admin/categories/${id}`, { method: "DELETE" });
      if (editingId === id) {
        setEditingId("");
        setForm(blank);
      }
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!items && !error) {
    return <Loader label="Loading categories" />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div>
        <h1 className="font-serif text-4xl">Categories</h1>
        <p className="mt-2 text-sm text-muted">
          Category name, image and description appear on the homepage tiles and Shop filters.
        </p>
        <div className="mt-6 space-y-3">
          <ErrorBox error={error} />
          {items?.length ? (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-muted">
                    {item.slug} · {item.isActive ? "Active" : "Hidden"}
                  </p>
                </div>
                <div>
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
              No categories yet.
            </p>
          )}
        </div>
      </div>
      <form onSubmit={onSubmit} className="h-fit space-y-4 rounded-[2rem] border border-line bg-surface p-6">
        <h2 className="font-serif text-2xl">{editingId ? "Edit category" : "New category"}</h2>
        <SuccessBox message={ok} />
        <Field label="Name">
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Slug">
          <input
            value={form.slug}
            onChange={(event) => setForm({ ...form, slug: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Description">
          <textarea
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            className={textareaClass}
          />
        </Field>
        <ImagePicker
          label="Category image"
          value={form.image}
          onChange={(image) => setForm({ ...form, image })}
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
