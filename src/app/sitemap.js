import { getPublicEnv } from "@/lib/env";
import { listPublicProducts } from "@/lib/store";

export default async function sitemap() {
  const site = getPublicEnv().NEXT_PUBLIC_SITE_URL;
  const { items } = await listPublicProducts({ limit: 48, sort: "newest" });
  const staticRoutes = [
    "",
    "/products",
    "/about",
    "/contact",
    "/privacy-policy",
    "/shipping-policy",
    "/return-policy",
  ].map((path) => ({
    url: `${site}${path}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...items.map((product) => ({
      url: `${site}/product/${product.slug}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : new Date(),
    })),
  ];
}
