"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  ImageIcon,
  Percent,
  Play,
  Trophy,
  Users,
} from "lucide-react";
import { PortfolioItem } from "@/data/types";

export interface StackingCardEntry {
  item: PortfolioItem;
  thumbnail: string | null;
  hasVideo?: boolean;
  awardCertificate?: { name: string; src: string } | null;
}

interface StackingProjectCardsProps {
  entries: StackingCardEntry[];
}

/**
 * cydstumpel.nl의 Work 섹션처럼 스크롤을 내릴 때
 * 프로젝트 카드가 파일 폴더처럼 차곡차곡 겹쳐 올라오는 Sticky Stacking 구현
 */
export function StackingProjectCards({ entries }: StackingProjectCardsProps) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scales, setScales] = useState<number[]>(() => entries.map(() => 1));
  const [dimLevels, setDimLevels] = useState<number[]>(() => entries.map(() => 0));

  useEffect(() => {
    let rafId = 0;

    const updateStack = () => {
      const nextScales = entries.map(() => 1);
      const nextDims = entries.map(() => 0);

      for (let i = 0; i < entries.length - 1; i++) {
        const currentEl = cardRefs.current[i];
        const nextEl = cardRefs.current[i + 1];
        if (!currentEl || !nextEl) continue;

        const currRect = currentEl.getBoundingClientRect();
        const nextRect = nextEl.getBoundingClientRect();

        // 다음 카드가 현재 카드 위로 얼마나 올라왔는지 (0 ~ 1)
        const overlapStart = currRect.bottom;
        const overlapEnd = currRect.top + 56;
        const rawProgress =
          (overlapStart - nextRect.top) / Math.max(1, overlapStart - overlapEnd);
        const progress = Math.min(1, Math.max(0, rawProgress));

        // 뒤에 남는 카드일수록 살짝 줄어들며 깊이감 형성
        nextScales[i] = Number((1 - progress * 0.045).toFixed(4));
        nextDims[i] = Number((progress * 0.14).toFixed(4));
      }

      setScales(nextScales);
      setDimLevels(nextDims);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStack);
    };

    updateStack();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries]);

  return (
    <div className="relative flex flex-col gap-10 pb-8">
      {entries.map(({ item, thumbnail, hasVideo, awardCertificate }, idx) => {
        const detailHref = `/${item.category}/${item.slug}`;
        const stickyTop = 92 + idx * 34; // 파일 탭처럼 상단이 계단식으로 보이게 쌓임

        return (
          <div
            key={item.slug}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{
              top: `${stickyTop}px`,
              zIndex: idx + 1,
            }}
            className="sticky"
          >
            <article
              style={{
                transform: `scale(${scales[idx] ?? 1})`,
                transformOrigin: "center top",
              }}
              className={`group relative overflow-hidden rounded-[24px] transition-[transform,box-shadow] duration-150 ease-out ${
                item.awardRibbon
                  ? "border-[1.5px] border-[#e7c46a] bg-[#FBFAF4] shadow-[0_24px_54px_-28px_rgba(140,100,10,0.45)] hover:shadow-[0_28px_60px_-24px_rgba(140,100,10,0.55)] dark:border-[#b58f32]/80 dark:bg-[#1b1914]"
                  : "border border-[#e0dfd6] bg-white shadow-[0_20px_50px_-28px_rgba(31,45,58,0.26)] hover:border-[#4682A9]/60 hover:shadow-[0_28px_60px_-24px_rgba(31,45,58,0.34)] dark:border-[#262a32] dark:bg-[#171a1f] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
              }`}
            >
              {/* 뒤로 접힐 때 자연스럽게 어두워지는 깊이감 오버레이 */}
              <div
                aria-hidden="true"
                style={{ opacity: dimLevels[idx] ?? 0 }}
                className="pointer-events-none absolute inset-0 z-20 bg-[#15171a] transition-opacity duration-150"
              />

              {/* 파일 폴더 상단 탭 바 (겹쳐졌을 때도 제목·번호가 깔끔히 노출!) */}
              <div
                className={`flex items-center justify-between gap-3 border-b px-5 py-3 sm:px-7 ${
                  item.awardRibbon
                    ? "border-[#eedca6] bg-[#fdf7e2] dark:border-[#3b3118] dark:bg-[#221e15]"
                    : "border-[#e8e7df] bg-[#faf9f4] dark:border-[#262a32] dark:bg-[#1c2028]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-6 items-center rounded-md bg-[#1F2D3A] px-2 font-mono-code text-[13px] font-bold text-white dark:bg-[#4682A9]">
                    {item.number}
                  </span>
                  <span className="truncate text-[16px] font-bold text-[#1F2D3A] dark:text-[#eceee9]">
                    {item.title}
                  </span>
                  {item.awardRibbon ? (
                    <span className="hidden items-center gap-1 rounded-full bg-gradient-to-br from-[#fff1c2] to-[#f5d98a] px-2.5 py-0.5 text-[13px] font-extrabold text-[#7a5200] sm:inline-flex">
                      <Trophy className="h-3.5 w-3.5" />
                      {item.badge}
                    </span>
                  ) : (
                    item.badge && (
                      <span className="hidden rounded-full bg-[#e3eff6] px-2.5 py-0.5 text-[13px] font-semibold text-[#2d6285] sm:inline-block dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
                        {item.badge}
                      </span>
                    )
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-3.5">
                  <span className="hidden font-mono-code text-[14px] text-[#6E7A84] md:inline dark:text-[#9aa0a8]">
                    {item.period}
                  </span>
                  <Link
                    href={detailHref}
                    className="group/details inline-flex items-center gap-1.5 rounded-full bg-[#4682A9] px-5 py-2 text-[14.5px] font-extrabold text-white shadow-[0_6px_16px_-6px_rgba(70,130,169,0.65)] ring-1 ring-[#35688a]/20 transition hover:-translate-y-0.5 hover:bg-[#35688a] hover:shadow-[0_10px_20px_-6px_rgba(70,130,169,0.75)] dark:bg-[#4682A9] dark:ring-[#749BC2]/30 dark:hover:bg-[#3a7094]"
                  >
                    Details
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover/details:translate-x-0.5 group-hover/details:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* 카드 본문: 왼쪽 썸네일 + 오른쪽 개요(참여기간/제작인원/기여도/개발 스택) */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* 썸네일 */}
                <Link
                  href={detailHref}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-[#ecece4] bg-[#f1f0e8] md:col-span-5 md:aspect-auto md:min-h-[290px] md:border-r md:border-b-0 dark:border-[#262a32] dark:bg-[#12151a]"
                >
                  {thumbnail ? (
                    <img
                      src={thumbnail}
                      alt={`${item.title} 썸네일`}
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <ImageIcon className="mb-2 h-6 w-6 text-zinc-400" />
                      <p className="font-mono-code text-xs text-zinc-400">
                        public/assets/{item.assetFolder}/썸네일.png
                      </p>
                    </div>
                  )}
                  {hasVideo && (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#111318]/85 px-3 py-1.5 text-[12.5px] font-bold text-white shadow-md backdrop-blur-sm ring-1 ring-white/20">
                      <Play className="h-3.5 w-3.5 fill-current text-[#91C8E4]" />
                      시연 영상 포함
                    </span>
                  )}
                </Link>

                {/* 개요 & 스택 */}
                <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
                  <div>
                    <p className="text-[14px] font-semibold text-[#4682A9] dark:text-[#8aa4ff]">
                      {item.organization}
                    </p>
                    <Link href={detailHref} className="mt-1 block">
                      <h3 className="text-[26px] font-extrabold tracking-tight text-[#1F2D3A] transition group-hover:text-[#4682A9] dark:text-white dark:group-hover:text-[#8aa4ff]">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="mt-2.5 text-[16.5px] leading-relaxed text-[#4b5863] dark:text-[#b2b7be]">
                      {item.subtitle}
                    </p>

                    {/* 참여기간 / 제작인원 / 기여도 */}
                    <dl className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl border border-[#ecece4] bg-[#f8f7f2] p-3.5 text-[14px] dark:border-[#262a32] dark:bg-[#12151a]">
                      <div>
                        <dt className="flex items-center gap-1 text-[13px] text-[#7c8790]">
                          <Calendar className="h-3.5 w-3.5" />
                          참여기간
                        </dt>
                        <dd className="mt-1 font-semibold text-[#1F2D3A] dark:text-[#eceee9]">
                          {item.period}
                        </dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-[13px] text-[#7c8790]">
                          <Users className="h-3.5 w-3.5" />
                          제작인원
                        </dt>
                        <dd className="mt-1 font-semibold text-[#1F2D3A] dark:text-[#eceee9]">
                          {item.team}
                        </dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-[13px] text-[#7c8790]">
                          <Percent className="h-3.5 w-3.5" />
                          기여도
                        </dt>
                        <dd className="mt-1 font-bold text-[#4682A9] dark:text-[#8aa4ff]">
                          {item.contribution}
                        </dd>
                      </div>
                    </dl>

                    {/* 사용 개발 스택 */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#e6e5dd] bg-[#f9f8f4] px-3 py-1 text-[13.5px] font-medium text-[#34414C] dark:border-[#282d36] dark:bg-[#12151a] dark:text-[#d0d4da]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 하단 액션 바 (좌측: 실제 운영 링크 / 상장 증명 배너 · 우측: GitHub) */}
                  {(() => {
                    const liveLinks = [
                      ...(item.liveUrl
                        ? [
                            {
                              url: item.liveUrl,
                              label: item.liveLabel ?? "실제 운영 링크",
                            },
                          ]
                        : []),
                      ...(item.extraLiveLinks ?? []),
                    ];
                    if (
                      liveLinks.length === 0 &&
                      !awardCertificate &&
                      !item.githubUrl
                    ) {
                      return null;
                    }
                    return (
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ecece4] pt-4 dark:border-[#262a32]">
                        {(liveLinks.length > 0 || awardCertificate) && (
                          <div className="flex flex-wrap items-center gap-2.5">
                            {liveLinks.map((live) => (
                              <a
                                key={live.url}
                                href={live.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#c8dfec] bg-[#eef6fb] px-3.5 py-1.5 text-[13.5px] font-bold text-[#2d6285] transition hover:border-[#4682A9] hover:bg-[#e1eff8] dark:border-[#283c52] dark:bg-[#162230] dark:text-[#91C8E4] dark:hover:border-[#749BC2]"
                              >
                                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                                {live.label}
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ))}
                            {awardCertificate && (
                              <a
                                href={awardCertificate.src}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#e2be5f] bg-gradient-to-r from-[#fff6d6] to-[#fce7a6] px-3.5 py-1.5 text-[13.5px] font-bold text-[#7a5200] shadow-xs transition hover:-translate-y-0.5 hover:border-[#cfa235] hover:from-[#ffefc0] hover:to-[#f8dc88] dark:border-[#9e7c28] dark:bg-none dark:bg-[#2b2413] dark:text-[#f5d98a] dark:hover:border-[#d4aa3c] dark:hover:bg-[#362d17]"
                              >
                                <Trophy className="h-3.5 w-3.5 shrink-0" />
                                상장 확인하기
                                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                              </a>
                            )}
                          </div>
                        )}

                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/gh ml-auto inline-flex items-center gap-2 rounded-full bg-[#1F2D3A] px-4.5 py-2 text-[14px] font-bold text-white shadow-[0_6px_16px_-8px_rgba(31,45,58,0.55)] transition hover:-translate-y-0.5 hover:bg-[#4682A9] dark:bg-[#eceee9] dark:text-[#0f1114] dark:hover:bg-[#8aa4ff]"
                          >
                            <Github className="h-4 w-4" />
                            GitHub
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
