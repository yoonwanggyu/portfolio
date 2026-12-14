import Link from "next/link";
import { ArrowUpRight, Calendar, Github, ImageIcon, Percent, Users } from "lucide-react";
import { PortfolioItem } from "@/data/types";
import { SpotlightCard } from "./SpotlightCard";

interface PortfolioCardProps {
  item: PortfolioItem;
  thumbnail: string | null;
}

export function PortfolioCard({ item, thumbnail }: PortfolioCardProps) {
  const detailHref = `/${item.category}/${item.slug}`;

  return (
    <SpotlightCard className="group rounded-2xl border border-zinc-200/90 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/90 dark:bg-zinc-900/45 dark:hover:border-zinc-700">
      <article className="grid grid-cols-1 md:grid-cols-12">
        {/* 왼쪽 썸네일 영역 */}
        <Link
          href={detailHref}
          className="relative block aspect-[16/10] overflow-hidden border-b border-zinc-100 bg-zinc-50 md:col-span-5 md:aspect-auto md:min-h-[250px] md:border-r md:border-b-0 dark:border-zinc-800/80 dark:bg-zinc-900"
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={`${item.title} 썸네일`}
              className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-50 to-amber-50/40 p-6 text-center dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800/80">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-400 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500">
                <ImageIcon className="h-5 w-5" />
              </div>
              <p className="font-mono-code text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {item.number} · {item.title}
              </p>
              <p className="mt-1.5 rounded-md bg-white/80 px-2.5 py-1 font-mono-code text-[11px] text-zinc-400 dark:bg-zinc-950/60 dark:text-zinc-500">
                public/assets/{item.assetFolder}/썸네일.png
              </p>
            </div>
          )}

          {/* 번호 & 뱃지 오버레이 */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="rounded-md bg-zinc-950/85 px-2 py-0.5 font-mono-code text-[11px] font-semibold text-white backdrop-blur-xs dark:bg-zinc-100/90 dark:text-zinc-900">
              {item.number}
            </span>
            {item.badge && (
              <span className="rounded-md bg-amber-400/95 px-2 py-0.5 text-[11px] font-semibold text-zinc-950 shadow-xs">
                {item.badge}
              </span>
            )}
          </div>
        </Link>

        {/* 오른쪽 개요 & 메타 정보 영역 */}
        <div className="flex flex-col justify-between p-6 md:col-span-7">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {item.organization}
            </p>
            <Link href={detailHref} className="mt-1 block">
              <h3 className="text-xl font-bold tracking-tight text-zinc-900 transition group-hover:text-amber-600 dark:text-zinc-100 dark:group-hover:text-amber-400">
                {item.title}
              </h3>
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.subtitle}
            </p>

            {/* 개요 3종 (참여기간 / 제작인원 / 기여도) */}
            <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3 text-xs dark:border-zinc-800/80 dark:bg-zinc-950/50">
              <div>
                <dt className="flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                  <Calendar className="h-3 w-3" />
                  참여기간
                </dt>
                <dd className="mt-0.5 font-medium text-zinc-800 dark:text-zinc-200">
                  {item.period}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                  <Users className="h-3 w-3" />
                  제작인원
                </dt>
                <dd className="mt-0.5 font-medium text-zinc-800 dark:text-zinc-200">
                  {item.team}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                  <Percent className="h-3 w-3" />
                  기여도
                </dt>
                <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.contribution}
                </dd>
              </div>
            </dl>

            {/* 사용 개발 스택 */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200/80 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 하단 버튼 영역 (Details + GitHub) */}
          <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
            <Link
              href={detailHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
