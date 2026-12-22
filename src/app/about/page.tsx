import { Section } from "@/components/ui/Section";
import { AboutBlock } from "@/components/content";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage, mapQuery } from "@/lib/site";

const page = getStaticPage("/about");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path });

export default function Page() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=17&output=embed`;

  return (
    <Section>
      <h1>{page.h1}</h1>
      <AboutBlock showLocateLink={false} />
      <div className="locate-us">
        <h2>Locate Us</h2>
        <iframe
          src={mapEmbedUrl}
          title="Vipul Chems location on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </Section>
  );
}
