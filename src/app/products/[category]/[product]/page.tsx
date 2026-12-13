import { Fragment } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquireButton } from "@/components/contact/EnquireButton";
import { getCategory, getProduct, products } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string; product: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ category: product.categorySlug, product: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product } = await params;
  const found = getProduct(category, product);
  if (!found) return {};
  return buildMetadata({
    title: `${found.name} (CAS ${found.cas})`,
    description: `${found.description} Request a quote from Vipul Chems, Chennai.`,
    path: `/products/${category}/${product}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { category, product } = await params;
  const found = getProduct(category, product);
  const categoryData = getCategory(category);
  if (!found || !categoryData) notFound();
  return (
    <Section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Products", path: "/products" },
          { name: categoryData.name, path: `/products/${categoryData.slug}` },
          { name: found.name, path: `/products/${categoryData.slug}/${found.slug}` },
        ])}
      />
      <Breadcrumbs
        trail={[
          { name: "Products", href: "/products" },
          { name: categoryData.name, href: `/products/${categoryData.slug}` },
          { name: found.name },
        ]}
      />
      <div className="split">
        <div>
          <h1>{found.name}</h1>
          <p>{found.description}</p>
          <EnquireButton product={found.name} label="Enquire" className="btn" />
        </div>
        <table>
          <tbody>
            <tr><th scope="row">CAS number</th><td className="mono">{found.cas}</td></tr>
            <tr><th scope="row">Category</th><td>{categoryData.name}</td></tr>
            <tr>
              <th scope="row">Grades (sample)</th>
              <td className="mono">
                {found.grades.map((grade, index) => (
                  <Fragment key={grade}>{index > 0 ? <br /> : null}{grade}</Fragment>
                ))}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Section>
  );
}
