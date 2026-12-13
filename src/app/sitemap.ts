import type { MetadataRoute } from "next";
import { categories, products } from "@/data/catalog";
import { absoluteUrl } from "@/lib/seo";
import { staticPages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...staticPages.filter((p) => !p.noindex).map((p) => p.path),
    ...categories.map((c) => `/products/${c.slug}`),
    ...products.map((p) => `/products/${p.categorySlug}/${p.slug}`),
  ];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
