import { Section } from "@/components/ui/Section";
import { AboutBlock } from "@/components/content";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/about");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function Page() {
  return <Section><h1>{page.h1}</h1><AboutBlock /></Section>;
}
