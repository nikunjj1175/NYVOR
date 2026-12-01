"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function CatalogueFilters({ categories }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") || "");

  function update(next) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    params.delete("page");
    router.push(`/products?${params.toString()}`);
  }

  return (
    <form
      className="grid gap-3 rounded-2xl border border-line bg-surface p-4 md:grid-cols-5"
      onSubmit={(event) => {
        event.preventDefault();
        update({ q });
      }}
    >
      <label className="md:col-span-2">
        <span className="sr-only">Search</span>
        <input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Search perfume name"
          className="min-h-11 w-full rounded-xl border border-line px-3"
        />
      </label>
      <select
        defaultValue={searchParams.get("category") || ""}
        onChange={(event) => update({ category: event.target.value })}
        className="min-h-11 rounded-xl border border-line px-3"
        aria-label="Category"
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.id || category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
      <select
        defaultValue={searchParams.get("availability") || ""}
        onChange={(event) => update({ availability: event.target.value })}
        className="min-h-11 rounded-xl border border-line px-3"
        aria-label="Availability"
      >
        <option value="">Any availability</option>
        <option value="in_stock">In stock</option>
        <option value="limited">Limited</option>
        <option value="out_of_stock">Out of stock</option>
      </select>
      <select
        defaultValue={searchParams.get("sort") || "newest"}
        onChange={(event) => update({ sort: event.target.value })}
        className="min-h-11 rounded-xl border border-line px-3"
        aria-label="Sort"
      >
        <option value="newest">Newest</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </select>
    </form>
  );
}
