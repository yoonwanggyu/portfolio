import { notFound } from "next/navigation";
import { researches } from "@/data/research";
import { getFolderAssets } from "@/lib/assets";
import { ResearchPaperView } from "@/components/ResearchPaperView";

export function generateStaticParams() {
  return researches.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = researches.find((r) => r.slug === slug);
  if (!item) return {};
  return {
    title: `${item.paper.titleKo} | Research`,
    description: item.subtitle,
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = researches.findIndex((r) => r.slug === slug);
  if (idx === -1) notFound();

  const item = researches[idx];
  const assets = getFolderAssets(item.assetFolder);

  const prevItem =
    idx > 0
      ? {
          href: `/research/${researches[idx - 1].slug}`,
          title: researches[idx - 1].title,
        }
      : null;

  const nextItem =
    idx < researches.length - 1
      ? {
          href: `/research/${researches[idx + 1].slug}`,
          title: researches[idx + 1].title,
        }
      : null;

  return (
    <ResearchPaperView
      slug={item.slug}
      paper={item.paper}
      assets={assets}
      prevItem={prevItem}
      nextItem={nextItem}
    />
  );
}
