"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/ui/Loader";
import { ErrorBox } from "@/components/admin/fields";
import { adminFetch } from "@/lib/admin-client";

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminEnquiriesPage() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  async function load(nextPage = 1) {
    setError("");
    try {
      const result = await adminFetch(`/api/admin/enquiries?page=${nextPage}&limit=20`);
      setData(result);
      setPage(nextPage);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load(1);
  }, []);

  if (!data && !error) {
    return <Loader label="Loading enquiries" />;
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  return (
    <div>
      <h1 className="font-serif text-4xl">Enquiries</h1>
      <p className="mt-2 text-sm text-muted">
        Each row is one WhatsApp button click. These are not confirmed orders.
      </p>
      <div className="mt-6">
        <ErrorBox error={error} />
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line text-xs tracking-[0.16em] text-muted uppercase">
            <tr>
              <th className="px-4 py-3">Date &amp; time</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Product ID</th>
            </tr>
          </thead>
          <tbody>
            {data?.items?.length ? (
              data.items.map((item) => (
                <tr key={item.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 tabular-nums">{formatDate(item.createdAt)}</td>
                  <td className="px-4 py-3">{item.source || "buy_now"}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">
                    {item.productId || "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-muted">
                  No enquiry clicks recorded yet. They appear here when a visitor taps the WhatsApp button.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {data && (
        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span>
            {data.total} total click{data.total === 1 ? "" : "s"}
          </span>
          {totalPages > 1 && (
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => load(page - 1)}
                className="min-h-9 rounded-full border border-line px-4 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="flex items-center px-2">
                {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => load(page + 1)}
                className="min-h-9 rounded-full border border-line px-4 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
