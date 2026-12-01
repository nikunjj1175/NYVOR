import { getSiteUrl } from "@/lib/env";

export default async function robots() {
  const site = await getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/admin"],
    },
    sitemap: `${site}/sitemap.xml`,
  };
}
