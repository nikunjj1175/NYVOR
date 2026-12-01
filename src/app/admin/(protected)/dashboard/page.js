"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Loader from "@/components/ui/Loader";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Could not load dashboard");
        }
        setStats(data.stats);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (!stats && !error) {
    return <Loader label="Loading dashboard" />;
  }

  const cards = stats
    ? [
        ["Total products", stats.totalProducts],
        ["Active products", stats.activeProducts],
        ["Inactive products", stats.inactiveProducts],
        ["Out of stock", stats.outOfStock],
        ["Categories", stats.categories],
        ["Active offers", stats.activeOffers],
        ["WhatsApp enquiry clicks", stats.enquiryClicks],
      ]
    : [];

  return (
    <div>
      <h1 className="font-serif text-4xl">Dashboard</h1>
      <p className="mt-2 text-sm text-muted">
        Enquiry clicks are button clicks, not confirmed orders or sales.
      </p>
      {error ? (
        <p className="mt-6 rounded-2xl border border-line bg-blush p-4 text-sm">
          {error}
        </p>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              ["/admin/products", "Manage products"],
              ["/admin/categories", "Manage categories"],
              ["/admin/banners", "Manage banners"],
              ["/admin/settings", "Store settings"],
              ["/admin/enquiries", "View enquiries"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-line px-4 py-2 text-sm hover:border-gold"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map(([label, value], index) => (
              <div
                key={label}
                className="animate-fade-up rounded-2xl border border-line bg-surface p-5"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <p className="text-xs tracking-[0.18em] text-muted uppercase">{label}</p>
                <p className="mt-3 font-serif text-4xl">{value}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
