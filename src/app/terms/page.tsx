import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/terms");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path, noindex: page.noindex });

export default function Page() {
  return (
    <Section>
      <h1>{page.h1}</h1>
      <p>Placeholder. The final terms text is to be added after review.</p>
    </Section>
  );
}
