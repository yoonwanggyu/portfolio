import { notFound } from "next/navigation";
import { experiences } from "@/data/experience";
import { getFolderAssets } from "@/lib/assets";
import { PortfolioDetailView } from "@/components/PortfolioDetailView";

export function generateStaticParams() {
  return experiences
    .filter((item) => !item.detailHref)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = experiences.find((e) => e.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} | Experience`,
    description: item.subtitle,
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = experiences.findIndex((e) => e.slug === slug);
  if (idx === -1) notFound();

  const item = experiences[idx];
  const assets = getFolderAssets(item.assetFolder);

  return (
    <PortfolioDetailView
      item={item}
      assets={assets}
      prevItem={
        idx > 0
          ? {
              href:
                experiences[idx - 1].detailHref ??
                `/experience/${experiences[idx - 1].slug}`,
              title: experiences[idx - 1].title,
            }
          : null
      }
      nextItem={
        idx < experiences.length - 1
          ? {
              href:
                experiences[idx + 1].detailHref ??
                `/experience/${experiences[idx + 1].slug}`,
              title: experiences[idx + 1].title,
            }
          : null
      }
    />
  );
}
