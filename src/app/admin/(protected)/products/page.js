"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Loader from "@/components/ui/Loader";
import { ErrorBox, ghostBtnClass, primaryBtnClass } from "@/components/admin/fields";
import { adminFetch } from "@/lib/admin-client";

export default function AdminProductsPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const data = await adminFetch("/api/admin/products");
      setItems(data.items);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await adminFetch(`/api/admin/products/${id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!items && !error) {
    return <Loader label="Loading products" />;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl">Products</h1>
          <p className="mt-2 text-sm text-muted">
            These products appear on Home, Shop, and product pages.
          </p>
        </div>
        <Link href="/admin/products/new" className={primaryBtnClass}>
          Add product
        </Link>
      </div>
      <div className="mt-6">
        <ErrorBox error={error} />
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line text-xs tracking-[0.16em] text-muted uppercase">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {items?.length ? (
              items.map((item) => (
                <tr key={item.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-4">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted">{item.slug}</p>
                  </td>
                  <td className="px-4 py-4">₹{item.sellingPrice}</td>
                  <td className="px-4 py-4">{item.stockStatus}</td>
                  <td className="px-4 py-4">
                    {item.isActive ? "Active" : "Hidden"}
                    {item.isFeatured ? " · Featured" : ""}
                    {item.isBestSeller ? " · Best seller" : ""}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Link href={`/admin/products/${item.id}`} className={ghostBtnClass}>
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="ml-2 text-sm text-muted"
                      onClick={() => remove(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-muted">
                  No products yet. Add the first perfume to replace demo content.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
