import { Section } from "@/components/ui/Section";
import { Quality } from "@/components/content";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/quality");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function Page() {
  return (
    <Section>
      <h1>{page.h1}</h1>
      <p>Licence numbers and document details will appear here once verified.</p>
      <Quality />
    </Section>
  );
}
