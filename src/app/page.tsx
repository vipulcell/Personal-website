import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({ description: site.description, path: "/" });

export default function Home() {
  return (
    <main>
      <h1>Raw materials, reliably supplied.</h1>
    </main>
  );
}
