import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getFolderAssets } from "@/lib/assets";
import { PortfolioDetailView } from "@/components/PortfolioDetailView";

export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = projects.find((p) => p.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} | Projects`,
    description: item.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const item = projects[idx];
  const assets = getFolderAssets(item.assetFolder);

  return (
    <PortfolioDetailView
      item={item}
      assets={assets}
      prevItem={
        idx > 0
          ? {
              href: `/projects/${projects[idx - 1].slug}`,
              title: projects[idx - 1].title,
            }
          : null
      }
      nextItem={
        idx < projects.length - 1
          ? {
              href: `/projects/${projects[idx + 1].slug}`,
              title: projects[idx + 1].title,
            }
          : null
      }
    />
  );
}
