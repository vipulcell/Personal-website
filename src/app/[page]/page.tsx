import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { staticPages, getStaticPage } from "@/lib/site";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return staticPages.map((page) => ({ page: page.path.slice(1) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const found = staticPages.find((item) => item.path === `/${page}`);
  if (!found) return {};
  return buildMetadata({
    title: found.title,
    description: found.description,
    path: found.path,
  });
}

export default async function StaticPage({ params }: Props) {
  const { page } = await params;
  const found = staticPages.find((item) => item.path === `/${page}`);
  if (!found) notFound();
  const content = getStaticPage(found.path);
  return (
    <main>
      <h1>{content.h1}</h1>
      <p>{content.description}</p>
    </main>
  );
}
