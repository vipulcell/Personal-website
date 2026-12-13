import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/warehouse");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function Page() {
  return (
    <Section>
      <h1>{page.h1}</h1>
      <p>Storage and handling details to be added.</p>
      <div className="cols">
        <div className="photo">Photo: godown</div>
        <div className="photo">Photo: drum storage</div>
        <div className="photo">Photo: dispatch</div>
      </div>
    </Section>
  );
}
