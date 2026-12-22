import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductExplorer } from "@/components/catalog/ProductExplorer";
import { catalogueNote } from "@/data/catalog";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/products");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function Page() {
  return (
    <Section>
      <Breadcrumbs trail={[{ name: "Products" }]} />
      <h1>{page.h1}</h1>
      <p>{catalogueNote}</p>
      <ProductExplorer />
    </Section>
  );
}
