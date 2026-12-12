import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCategory, getProduct, products } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string; product: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ category: p.categorySlug, product: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product } = await params;
  const p = getProduct(category, product);
  if (!p) return {};
  return buildMetadata({
    title: p.cas ? `${p.name} (CAS ${p.cas})` : p.name,
    description: `${p.description} Request a quote from Vipul Chems, Chennai.`,
    path: `/products/${category}/${product}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { category, product } = await params;
  const p = getProduct(category, product);
  const c = getCategory(category);
  if (!p || !c) notFound();
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Products", path: "/products" },
          { name: c.name, path: `/products/${c.slug}` },
          { name: p.name, path: `/products/${c.slug}/${p.slug}` },
        ])}
      />
      <h1>{p.name}</h1>
      {p.cas ? <p className="font-mono">CAS {p.cas}</p> : null}
    </main>
  );
}
