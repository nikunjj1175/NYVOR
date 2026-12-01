"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import NyvorLogo from "@/components/brand/NyvorLogo";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/banners", label: "Banners" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminNav({ email }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="border-b border-line bg-surface md:min-h-full md:w-64 md:border-r md:border-b-0">
      <div className="flex items-center justify-between px-5 py-5 md:block">
        <NyvorLogo href="/" />
        <p className="mt-3 hidden text-xs text-muted md:block">{email}</p>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-3 pb-3 md:flex-col md:px-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`min-h-11 rounded-xl px-3 py-2 text-sm whitespace-nowrap ${
              pathname.startsWith(link.href)
                ? "bg-blush text-gold-strong"
                : "text-muted hover:text-foreground"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={logout}
          className="min-h-11 rounded-xl px-3 text-left text-sm text-muted"
        >
          Log out
        </button>
      </nav>
    </aside>
  );
}
