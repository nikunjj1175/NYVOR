"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ImagePicker from "@/components/admin/ImagePicker";
import {
  ErrorBox,
  Field,
  Toggle,
  ghostBtnClass,
  inputClass,
  primaryBtnClass,
  textareaClass,
} from "@/components/admin/fields";
import { adminFetch, emptyImage } from "@/lib/admin-client";
import { slugify } from "@/lib/slug";

const emptyProduct = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  categoryId: "",
  gender: "unisex",
  fragranceFamily: "",
  topNotes: "",
  middleNotes: "",
  baseNotes: "",
  sizes: [{ label: "50 ml", mrp: "", sku: "" }],
  images: [emptyImage()],
  mrp: "",
  discountType: "none",
  discountValue: 0,
  isFeatured: false,
  isBestSeller: false,
  isActive: true,
  stockStatus: "in_stock",
};

function toForm(product) {
  if (!product) return emptyProduct;
  return {
    ...emptyProduct,
    ...product,
    sizes: product.sizes?.length ? product.sizes : emptyProduct.sizes,
    images: product.images?.length ? product.images : [emptyImage()],
  };
}

function payloadFromForm(form) {
  const images = (form.images || [])
    .filter((item) => item.url)
    .map((item, index) => ({
      url: item.url,
      publicId: item.publicId || "",
      alt: item.alt || form.name,
      isPrimary: index === 0 || Boolean(item.isPrimary),
      sortOrder: index,
    }));

  const data = {
    name: form.name,
    shortDescription: form.shortDescription,
    description: form.description,
    categoryId: form.categoryId,
    gender: form.gender,
    fragranceFamily: form.fragranceFamily,
    topNotes: form.topNotes,
    middleNotes: form.middleNotes,
    baseNotes: form.baseNotes,
    sizes: (form.sizes || [])
      .filter((item) => item.label)
      .map((item) => ({
        label: item.label,
        mrp: Number(item.mrp || 0),
        sku: item.sku || "",
      })),
    images,
    mrp: Number(form.mrp || 0),
    discountType: form.discountType,
    discountValue: Number(form.discountValue || 0),
    isFeatured: Boolean(form.isFeatured),
    isBestSeller: Boolean(form.isBestSeller),
    isActive: Boolean(form.isActive),
    stockStatus: form.stockStatus,
  };

  const slug = slugify(form.slug || form.name);
  if (slug) data.slug = slug;
  return data;
}

export default function ProductForm({ productId }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyProduct);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const cats = await adminFetch("/api/admin/categories");
        if (!cancelled) setCategories(cats.items || []);
        if (productId) {
          const data = await adminFetch(`/api/admin/products/${productId}`);
          if (!cancelled) setForm(toForm(data.item));
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  function patch(next) {
    setForm((current) => ({ ...current, ...next }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = payloadFromForm(form);
      if (productId) {
        await adminFetch(`/api/admin/products/${productId}`, {
          method: "PATCH",
          body: JSON.stringify(body),
        });
      } else {
        await adminFetch("/api/admin/products", {
          method: "POST",
          body: JSON.stringify(body),
        });
      }
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-muted">Loading form…</p>;
  }

  if (!categories.length) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <p className="text-sm">Create a category first, then add products.</p>
        <a href="/admin/categories" className={`${ghostBtnClass} mt-4`}>
          Open categories
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <ErrorBox error={error} />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Product name">
          <input
            required
            value={form.name}
            onChange={(event) => patch({ name: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Slug" hint="Leave blank to generate from the name.">
          <input
            value={form.slug}
            onChange={(event) => patch({ slug: event.target.value })}
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Short description">
        <input
          value={form.shortDescription}
          onChange={(event) => patch({ shortDescription: event.target.value })}
          className={inputClass}
        />
      </Field>
      <Field label="Full description">
        <textarea
          value={form.description}
          onChange={(event) => patch({ description: event.target.value })}
          className={textareaClass}
        />
      </Field>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Category">
          <select
            required
            value={form.categoryId}
            onChange={(event) => patch({ categoryId: event.target.value })}
            className={inputClass}
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Gender">
          <select
            value={form.gender}
            onChange={(event) => patch({ gender: event.target.value })}
            className={inputClass}
          >
            <option value="unisex">Unisex</option>
            <option value="women">Women</option>
            <option value="men">Men</option>
          </select>
        </Field>
        <Field label="Fragrance family">
          <input
            value={form.fragranceFamily}
            onChange={(event) => patch({ fragranceFamily: event.target.value })}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Top notes">
          <input
            value={form.topNotes}
            onChange={(event) => patch({ topNotes: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Heart notes">
          <input
            value={form.middleNotes}
            onChange={(event) => patch({ middleNotes: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Base notes">
          <input
            value={form.baseNotes}
            onChange={(event) => patch({ baseNotes: event.target.value })}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="MRP">
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={form.mrp}
            onChange={(event) => patch({ mrp: event.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Discount type">
          <select
            value={form.discountType}
            onChange={(event) => patch({ discountType: event.target.value })}
            className={inputClass}
          >
            <option value="none">None</option>
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed amount</option>
          </select>
        </Field>
        <Field label="Discount value">
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.discountValue}
            onChange={(event) => patch({ discountValue: event.target.value })}
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Stock status">
        <select
          value={form.stockStatus}
          onChange={(event) => patch({ stockStatus: event.target.value })}
          className={inputClass}
        >
          <option value="in_stock">In stock</option>
          <option value="limited">Limited</option>
          <option value="out_of_stock">Out of stock</option>
        </select>
      </Field>
      <div className="flex flex-wrap gap-6">
        <Toggle
          label="Active on store"
          checked={form.isActive}
          onChange={(isActive) => patch({ isActive })}
        />
        <Toggle
          label="Featured"
          checked={form.isFeatured}
          onChange={(isFeatured) => patch({ isFeatured })}
        />
        <Toggle
          label="Best seller"
          checked={form.isBestSeller}
          onChange={(isBestSeller) => patch({ isBestSeller })}
        />
      </div>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-serif text-2xl">Sizes</h2>
          <button
            type="button"
            className={ghostBtnClass}
            onClick={() =>
              patch({
                sizes: [...form.sizes, { label: "", mrp: "", sku: "" }],
              })
            }
          >
            Add size
          </button>
        </div>
        <div className="space-y-3">
          {form.sizes.map((size, index) => (
            <div key={index} className="grid gap-3 rounded-2xl border border-line p-4 md:grid-cols-4">
              <input
                placeholder="Label e.g. 50 ml"
                value={size.label}
                onChange={(event) => {
                  const sizes = [...form.sizes];
                  sizes[index] = { ...size, label: event.target.value };
                  patch({ sizes });
                }}
                className={inputClass}
              />
              <input
                type="number"
                min="0"
                placeholder="Size MRP"
                value={size.mrp}
                onChange={(event) => {
                  const sizes = [...form.sizes];
                  sizes[index] = { ...size, mrp: event.target.value };
                  patch({ sizes });
                }}
                className={inputClass}
              />
              <input
                placeholder="SKU"
                value={size.sku || ""}
                onChange={(event) => {
                  const sizes = [...form.sizes];
                  sizes[index] = { ...size, sku: event.target.value };
                  patch({ sizes });
                }}
                className={inputClass}
              />
              <button
                type="button"
                className="text-sm text-muted"
                onClick={() =>
                  patch({ sizes: form.sizes.filter((_, i) => i !== index) })
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-serif text-2xl">Images</h2>
          <button
            type="button"
            className={ghostBtnClass}
            onClick={() => patch({ images: [...form.images, emptyImage()] })}
          >
            Add image
          </button>
        </div>
        <div className="space-y-4">
          {form.images.map((image, index) => (
            <div key={index}>
              <ImagePicker
                label={index === 0 ? "Primary image" : `Image ${index + 1}`}
                value={image}
                onChange={(next) => {
                  const images = [...form.images];
                  images[index] = next;
                  patch({ images });
                }}
              />
              {form.images.length > 1 ? (
                <button
                  type="button"
                  className="mt-2 text-sm text-muted"
                  onClick={() =>
                    patch({ images: form.images.filter((_, i) => i !== index) })
                  }
                >
                  Remove image
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <button type="submit" disabled={busy} className={primaryBtnClass}>
        {busy ? "Saving…" : productId ? "Update product" : "Create product"}
      </button>
    </form>
  );
}
