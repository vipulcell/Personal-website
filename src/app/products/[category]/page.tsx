import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { categories, getCategory, products } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return buildMetadata({
    title: c.name,
    description: `${c.description} Supplied by Vipul Chems, Chennai.`,
    path: `/products/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const items = products.filter((p) => p.categorySlug === c.slug);
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Products", path: "/products" },
          { name: c.name, path: `/products/${c.slug}` },
        ])}
      />
      <h1>{c.name}</h1>
      <ul>
        {items.map((p) => (
          <li key={p.slug}>{p.name}</li>
        ))}
      </ul>
    </main>
  );
}
