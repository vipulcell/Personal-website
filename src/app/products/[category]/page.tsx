import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductTable } from "@/components/catalog/ProductTable";
import { catalogueNote, categories, findProducts, getCategory } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const found = getCategory(category);
  if (!found) return {};
  return buildMetadata({
    title: found.name,
    description: `${found.description} Supplied by Vipul Chems, Chennai.`,
    path: `/products/${found.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const found = getCategory(category);
  if (!found) notFound();
  return (
    <Section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Products", path: "/products" },
          { name: found.name, path: `/products/${found.slug}` },
        ])}
      />
      <Breadcrumbs trail={[{ name: "Products", href: "/products" }, { name: found.name }]} />
      <h1>{found.name}</h1>
      <p>{catalogueNote}</p>
      <ProductTable products={findProducts("", found.slug)} />
    </Section>
  );
}
