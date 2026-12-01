import { getPublicEnv } from "@/lib/env";

export default function robots() {
  const site = getPublicEnv().NEXT_PUBLIC_SITE_URL;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/admin"],
    },
    sitemap: `${site}/sitemap.xml`,
  };
}
