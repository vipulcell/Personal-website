import { Section } from "@/components/ui/Section";
import { Industries } from "@/components/content";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/industries");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function Page() {
  return <Section><h1>{page.h1}</h1><Industries /></Section>;
}
