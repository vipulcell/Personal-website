import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Hero } from "@/components/home/Hero";
import { HomeSearch } from "@/components/catalog/HomeSearch";
import { CategoryList } from "@/components/catalog/CategoryList";
import { ProductTable } from "@/components/catalog/ProductTable";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { AboutBlock, Industries, Quality } from "@/components/content";
import { featuredSlugs, products } from "@/data/catalog";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ description: site.description, path: "/" });

const featured = featuredSlugs
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product) => product !== undefined);

export default function Home() {
  return (
    <>
      <Hero />
      <Section tone="stone"><h2>Find a product</h2><HomeSearch /></Section>
      <Section><h2>Product categories</h2><CategoryList /></Section>
      <Section tone="stone"><AboutBlock withButton summary /></Section>
      <Section>
        <h2>Featured products</h2>
        <ProductTable products={featured} />
        <p className="more"><Link href="/products">See all products →</Link></p>
      </Section>
      <Section tone="stone"><h2>Industries we supply</h2><Industries /></Section>
      <Section><h2>Quality and compliance</h2><Quality /></Section>
      <Section tone="stone">
        <h2>How to order</h2>
        <ol className="cols">
          <li><strong>Enquire</strong><br />Send the product, grade and quantity.</li>
          <li><strong>Quote</strong><br />We reply with price and availability.</li>
          <li><strong>Dispatch</strong><br />Confirm the order and we arrange dispatch.</li>
        </ol>
      </Section>
      <section id="quote" tabIndex={-1}>
        <div className="w split">
          <div>
            <h2>Get a quote</h2>
            <p>Give your name and either a phone number or an email address.</p>
          </div>
          <EnquiryForm variant="q" />
        </div>
      </section>
    </>
  );
}
