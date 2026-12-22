import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Cpu,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Percent,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import { PortfolioItem } from "@/data/types";
import { FolderAssets } from "@/lib/assets";
import { ThemeToggle } from "./ThemeToggle";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { ScrollReveal } from "./ScrollReveal";
import { TroubleshootingVisual } from "./TroubleshootingVisuals";
import { PipelineGraph } from "./PipelineGraph";
import { DetailSidebarToc, DetailTocItem } from "./DetailSidebarToc";
import { HighlightText } from "./HighlightText";
import { DemoVideoPlayer } from "./DemoVideoPlayer";

interface PortfolioDetailViewProps {
  item: PortfolioItem;
  assets: FolderAssets;
  prevItem?: { href: string; title: string } | null;
  nextItem?: { href: string; title: string } | null;
}

const CATEGORY_LABEL: Record<PortfolioItem["category"], string> = {
  experience: "Experience",
  projects: "Project",
  research: "Research",
};

const BACK_ANCHOR: Record<PortfolioItem["category"], string> = {
  experience: "/#experience",
  projects: "/#projects",
  research: "/#research",
};

interface StepMeta {
  id: string;
  key:
    | "summary"
    | "background"
    | "role"
    | "troubleshooting"
    | "pipeline"
    | "features"
    | "performance"
    | "effect";
  label: string;
  num: string;
}

function SectionHeading({
  num,
  title,
  subtitle,
}: {
  num: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline gap-2.5 border-b border-[#e2e1d9] pb-3 dark:border-[#262a32]">
      <span className="inline-flex h-7 min-w-8 items-center justify-center rounded-md bg-[#4682A9] px-2 font-mono-code text-[13px] font-bold text-white dark:bg-[#749BC2] dark:text-[#0f1114]">
        {num}
      </span>
      <h2 className="text-xl font-extrabold tracking-tight text-[#1F2D3A] sm:text-2xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <span className="text-[14px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          {subtitle}
        </span>
      )}
    </div>
  );
}

export function PortfolioDetailView({
  item,
  assets,
  prevItem,
  nextItem,
}: PortfolioDetailViewProps) {
  const metrics = item.metrics ?? [];
  const coreValues = item.coreValues ?? [];
  const backgroundBullets = item.backgroundBullets ?? [];
  const asIsToBe = item.asIsToBe ?? [];
  const roleDetails = item.roleDetails ?? [];
  const deepDives = item.deepDives ?? [];
  const pipelineSteps = item.pipelineSteps ?? [];
  const featureShowcases = item.featureShowcases ?? [];
  const performanceMetrics = item.performanceMetrics ?? [];
  const subTasks = item.subTasks ?? [];

  const liveLinks = [
    ...(item.liveUrl
      ? [{ url: item.liveUrl, label: item.liveLabel ?? "실제 운영 링크" }]
      : []),
    ...(item.extraLiveLinks ?? []),
  ];

  // featureShowcases 및 deepDives에서 이미 보여 준 이미지는 하단 '참고 이미지'에서 중복 제외 (macOS NFD/NFC 정규화 매칭)
  const findAssetImage = (imageName: string) => {
    const target = imageName.normalize("NFC");
    return assets.images.find((img) => img.name.normalize("NFC") === target);
  };
  const usedImageNames = new Set([
    ...featureShowcases.map((f) => f.imageName.normalize("NFC")),
    ...deepDives
      .filter((d): d is typeof d & { imageName: string } => Boolean(d.imageName))
      .map((d) => d.imageName.normalize("NFC")),
  ]);
  const remainingGalleryImages = assets.images.filter(
    (img) => !usedImageNames.has(img.name.normalize("NFC"))
  );

  // 표시할 섹션에 따라 01, 02, ... 번호를 자동으로 이어 붙임 (성과 측정 비어 있으면 자연스럽게 패스)
  const rawSteps: Array<{ key: StepMeta["key"]; id: string; label: string; show: boolean }> = [
    {
      key: "summary",
      id: "sec-summary",
      label: "핵심 요약",
      show: Boolean(item.oneLineSummary || coreValues.length > 0),
    },
    {
      key: "background",
      id: "sec-background",
      label: "배경",
      show: backgroundBullets.length > 0 || asIsToBe.length > 0,
    },
    {
      key: "role",
      id: "sec-role",
      label: "나의 역할",
      show: roleDetails.length > 0,
    },
    {
      key: "troubleshooting",
      id: "sec-troubleshooting",
      label: "세부 구현 및 트러블슈팅",
      show: deepDives.length > 0,
    },
    {
      key: "pipeline",
      id: "sec-pipeline",
      label: "파이프라인",
      show: pipelineSteps.length > 0,
    },
    {
      key: "features",
      id: "sec-features",
      label: item.featureShowcasesTitle ?? "주요 기능 상세",
      show: featureShowcases.length > 0,
    },
    {
      key: "performance",
      id: "sec-performance",
      label: "성과 측정",
      show: performanceMetrics.length > 0,
    },
    {
      key: "effect",
      id: "sec-effect",
      label: item.retrospective?.sectionTitle ?? "기대 효과",
      show: Boolean(item.retrospective || item.expectedEffect),
    },
  ];

  const activeSteps: StepMeta[] = rawSteps
    .filter((s) => s.show)
    .map((s, idx) => ({
      id: s.id,
      key: s.key,
      label: s.label,
      num: String(idx + 1).padStart(2, "0"),
    }));

  const stepNum = (key: StepMeta["key"]) =>
    activeSteps.find((s) => s.key === key)?.num ?? "00";

  const tocItems: DetailTocItem[] = [
    ...activeSteps.map((s) => ({
      id: s.id,
      num: s.num,
      label: s.label,
    })),
    ...(subTasks.length > 0
      ? [
          {
            id: "sec-subtasks",
            num: "+",
            label: `이외 업무 (${subTasks.length})`,
            isAccent: true,
          },
        ]
      : []),
    ...(remainingGalleryImages.length > 0
      ? [
          {
            id: "sec-gallery",
            num: "IMG",
            label: "참고 이미지",
          },
        ]
      : []),
    ...(!item.hidePdfs && assets.pdfs.length > 0
      ? [
          {
            id: "sec-pdfs",
            num: "PDF",
            label: "첨부 PDF 자료",
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EB] text-[#1F2D3A] dark:bg-[#0f1114] dark:text-[#eceee9]">
      <ScrollProgressBar />

      {/* =================================================================
          [상단 고정 네비게이션]
      ================================================================= */}
      <header className="sticky top-0 z-30 border-b border-[#dcdcd4] bg-[#F6F4EB]/88 backdrop-blur-md dark:border-[#2a2e35] dark:bg-[#0f1114]/88">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-3.5">
          <Link
            href={BACK_ANCHOR[item.category]}
            className="inline-flex items-center gap-2 font-mono-code text-[14px] font-semibold text-[#4b5863] transition hover:text-[#1F2D3A] dark:text-[#9aa0a8] dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            // back to {item.category}
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-2">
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
            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#dcdcd4] bg-white px-4 py-1.5 text-[14px] font-semibold text-[#1F2D3A] transition hover:border-[#4682A9] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#eceee9]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-6 py-12 md:py-16">
        {/* =================================================================
            [Overview 상단 영역 — 기존 디자인 유지 + 글씨 크기 +2px 상향]
            1) 헤더 타이틀 / 배지 / 부제 (인턴에서는 중복되는 소속 문구 제외)
            2) 썸네일 이미지
            3) Overview 메타 정보 카드 (참여기간 · 제작인원 · 기여도 · 스택)
            4) 상단 핵심 지표 카드 (metrics)
        ================================================================= */}
        <div className="fu">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-[#1F2D3A] px-3 py-1 font-mono-code text-[14px] font-semibold text-white dark:bg-[#2f5bff]">
              {CATEGORY_LABEL[item.category]} {item.number}
            </span>
            {item.badge && (
              <span className="rounded-full bg-[#e3eff6] px-3 py-1 text-[14px] font-semibold text-[#2d6285] dark:bg-[#25336b] dark:text-[#b4c6ff]">
                {item.badge}
              </span>
            )}
            {item.category !== "experience" && item.organization && (
              <span className="text-[14px] font-medium text-[#5E6B76] dark:text-[#9aa0a8]">
                {item.organization}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-[34px] font-extrabold tracking-tight text-[#1F2D3A] md:text-[42px] dark:text-white">
            {item.title}
          </h1>
          {item.roleTitle && (
            <p className="mt-1.5 text-lg font-bold text-[#4682A9] dark:text-[#8aa4ff]">
              {item.roleTitle}
            </p>
          )}
          <p className="mt-3 text-lg leading-relaxed text-[#4b5863] md:text-xl dark:text-[#b2b7be]">
            {item.subtitle}
          </p>

          {(liveLinks.length > 0 || assets.awardCertificate) && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {liveLinks.map((live) => (
                <a
                  key={live.url}
                  href={live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#c8dfec] bg-white px-4 py-3 text-[15px] font-bold text-[#1F2D3A] shadow-[0_10px_24px_-20px_rgba(31,45,58,0.28)] transition hover:-translate-y-0.5 hover:border-[#4682A9] dark:border-[#283c52] dark:bg-[#171a1f] dark:text-[#eceee9] dark:hover:border-[#749BC2]"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f7ee] px-2.5 py-0.5 font-mono-code text-[12px] font-bold text-[#17643b] dark:bg-[#142c1f] dark:text-[#6ee7a0]">
                    <span className="available-glow h-2 w-2 rounded-full bg-[#22c55e]" />
                    LIVE
                  </span>
                  <span>{live.label} 바로가기</span>
                  <span className="font-mono-code text-[13.5px] font-medium text-[#5E6B76] underline decoration-[#4682A9]/40 underline-offset-4 group-hover:text-[#4682A9] dark:text-[#9aa0a8] dark:group-hover:text-[#91C8E4]">
                    {live.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#4682A9] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#91C8E4]" />
                </a>
              ))}

              {assets.awardCertificate && (
                <a
                  href={assets.awardCertificate.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#e2be5f] bg-gradient-to-r from-[#fff9e6] to-[#fef0c3] px-4 py-3 text-[15px] font-bold text-[#6e4800] shadow-[0_10px_24px_-20px_rgba(140,100,10,0.4)] transition hover:-translate-y-0.5 hover:border-[#cfa235] dark:border-[#9e7c28] dark:bg-none dark:bg-[#241e10] dark:text-[#f5d98a] dark:hover:border-[#d4aa3c]"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#fff1c2] to-[#f5d98a] px-2.5 py-0.5 font-mono-code text-[12px] font-extrabold text-[#7a5200]">
                    <Trophy className="h-3.5 w-3.5" />
                    AWARD
                  </span>
                  <span>상장 확인하기 (PDF)</span>
                  <ExternalLink className="h-4 w-4 text-[#9a6b00] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#f5d98a]" />
                </a>
              )}
            </div>
          )}

          {item.paperInfo && (
            <p className="mt-4 rounded-2xl border border-[#c8dfec] bg-[#eef6fb] px-4 py-3 text-base font-semibold text-[#1F2D3A] dark:border-[#25336b] dark:bg-[#192038] dark:text-[#d5e0ff]">
              {item.paperInfo}
            </p>
          )}
        </div>

        {/* 대표 미디어: 시연 영상이 있으면 진입 시 전체 화면 자동 재생 + 상단 인라인 플레이어 표시, 없으면 썸네일 이미지 표시 */}
        {assets.demoVideo ? (
          <DemoVideoPlayer
            videoSrc={assets.demoVideo.src}
            poster={assets.thumbnail}
            title={item.title}
          />
        ) : (
          assets.thumbnail && (
            <div className="fu fu-d1 mt-8 overflow-hidden rounded-[24px] border border-[#dcdcd4] bg-white shadow-[0_18px_40px_-26px_rgba(31,45,58,0.3)] dark:border-[#2a2e35] dark:bg-[#171a1f]">
              <img
                src={assets.thumbnail}
                alt={`${item.title} 대표 이미지`}
                className="max-h-[480px] w-full object-contain"
              />
            </div>
          )
        )}

        {/* 개요(Overview) 메타 정보 카드 */}
        <ScrollReveal delay={50}>
          <section className="mt-8 rounded-[22px] border border-[#dcdcd4] bg-white p-6 dark:border-[#2a2e35] dark:bg-[#171a1f]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-1.5 text-[14px] font-medium text-[#7c8790]">
                  <Calendar className="h-4 w-4" />
                  참여기간
                </p>
                <p className="mt-1 text-base font-bold text-[#1F2D3A] dark:text-white">
                  {item.period}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[14px] font-medium text-[#7c8790]">
                  <Users className="h-4 w-4" />
                  제작인원
                </p>
                <p className="mt-1 text-base font-bold text-[#1F2D3A] dark:text-white">
                  {item.team}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[14px] font-medium text-[#7c8790]">
                  <Percent className="h-4 w-4" />
                  기여도
                </p>
                <p className="mt-1 text-base font-extrabold text-[#4682A9] dark:text-[#8aa4ff]">
                  {item.contribution}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-[#ecece4] pt-4 dark:border-[#2a2e35]">
              <p className="text-[14px] font-medium text-[#7c8790]">사용 개발 스택</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#dcdcd4] bg-[#F6F6F1] px-3.5 py-1 text-[14px] font-medium text-[#1F2D3A] dark:border-[#2d313a] dark:bg-[#0f1114] dark:text-[#eceee9]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 상단 핵심 지표 카드 (Metrics) */}
        {metrics.length > 0 && (
          <ScrollReveal delay={80}>
            <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-[20px] border border-[#dcdcd4] bg-white p-5 dark:border-[#2a2e35] dark:bg-[#171a1f]"
                >
                  <p className="text-[28px] font-extrabold tracking-tight text-[#4682A9] dark:text-[#8aa4ff]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-base font-bold text-[#1F2D3A] dark:text-white">
                    {metric.label}
                  </p>
                  {metric.sublabel && (
                    <p className="mt-1 text-[14px] text-[#6E7A84] dark:text-[#9aa0a8]">
                      {metric.sublabel}
                    </p>
                  )}
                </div>
              ))}
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [본문 2단 레이아웃 — 좌측 Sticky 목차(CONTENTS + TECH) + 우측 본문]
        ================================================================= */}
        <div className="mt-12 border-t border-[#e2e1d9] pt-10 lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-12 dark:border-[#262a32]">
          <DetailSidebarToc items={tocItems} techStack={item.techStack} />

          <article className="min-w-0">
            {/* =================================================================
                [01. 핵심 요약] 한 줄 정의 & 핵심 가치
            ================================================================= */}
            {(item.oneLineSummary || coreValues.length > 0) && (
              <ScrollReveal>
                <section id="sec-summary" className="scroll-mt-24">
              <SectionHeading
                num={stepNum("summary")}
                title="핵심 요약"
                subtitle="한 줄 정의 · 핵심 가치"
              />

              {item.oneLineSummary && (
                <div className="rounded-[20px] border border-[#c8dfec] border-l-4 border-l-[#4682A9] bg-white p-6 dark:border-[#263242] dark:border-l-[#749BC2] dark:bg-[#171a1f]">
                  <p className="font-mono-code text-[13px] font-bold uppercase tracking-wider text-[#4682A9] dark:text-[#749BC2]">
                    One-line Definition
                  </p>
                  <p className="mt-2.5 text-[17.5px] font-medium leading-8 text-[#1F2D3A] dark:text-[#eceee9]">
                    <HighlightText text={item.oneLineSummary} />
                  </p>
                </div>
              )}

              {coreValues.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {coreValues.map((cv, idx) => (
                    <div
                      key={idx}
                      className="rounded-[20px] border border-[#dcdcd4] bg-white p-5 sm:p-6 dark:border-[#2a2e35] dark:bg-[#171a1f]"
                    >
                      <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                        VALUE 0{idx + 1}
                      </p>
                      <h3 className="mt-1.5 text-[16.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                        {cv.title}
                      </h3>
                      <p className="mt-2 text-[15.5px] leading-relaxed text-[#4b5863] dark:text-[#b2b7be]">
                        <HighlightText text={cv.description} />
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [02. 배경] 추진 배경 & AS-IS → TO-BE 비교표
        ================================================================= */}
        {(backgroundBullets.length > 0 || asIsToBe.length > 0) && (
          <ScrollReveal>
            <section id="sec-background" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("background")}
                title="배경"
                subtitle="문제 인식 · AS-IS → TO-BE"
              />

              {backgroundBullets.length > 0 && (
                <ul className="space-y-3 rounded-[20px] border border-[#dcdcd4] bg-white p-6 dark:border-[#2a2e35] dark:bg-[#171a1f]">
                  {backgroundBullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[16.5px] leading-8 text-[#2c3944] dark:text-[#d0d4da]"
                    >
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4682A9] dark:bg-[#749BC2]" />
                      <span>
                        <HighlightText text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {asIsToBe.length > 0 && (
                <div className="mt-4 overflow-hidden rounded-[20px] border border-[#dcdcd4] bg-white dark:border-[#2a2e35] dark:bg-[#171a1f]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[580px] border-collapse text-left text-[15.5px]">
                      <thead>
                        <tr className="border-b border-[#e6e5dd] bg-[#f4f3ec] dark:border-[#262a32] dark:bg-[#12151a]">
                          <th className="w-[22%] px-5 py-3.5 text-[14px] font-bold text-[#5E6B76] dark:text-[#9aa0a8]">
                            항목
                          </th>
                          <th className="w-[39%] px-5 py-3.5 text-[14px] font-bold text-[#6E7A84] dark:text-[#9aa0a8]">
                            AS-IS (기존 한계)
                          </th>
                          <th className="w-[39%] px-5 py-3.5 text-[14px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                            TO-BE (개선 목표)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ecece4] dark:divide-[#262a32]">
                        {asIsToBe.map((row, idx) => (
                          <tr key={idx}>
                            <td className="px-5 py-4 align-top font-bold text-[#1F2D3A] dark:text-white">
                              {row.item}
                            </td>
                            <td className="px-5 py-4 align-top text-[15.5px] leading-relaxed text-[#5E6B76] dark:text-[#a3a8ae]">
                              {row.asIs}
                            </td>
                            <td className="bg-[#eef6fb]/45 px-5 py-4 align-top text-[15.5px] font-medium leading-relaxed text-[#1F2D3A] dark:bg-[#15202e]/60 dark:text-[#e4ecf5]">
                              <HighlightText text={row.toBe} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [03. 나의 역할] 태그 + 수행 내용 리스트
        ================================================================= */}
        {roleDetails.length > 0 && (
          <ScrollReveal>
            <section id="sec-role" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("role")}
                title="나의 역할"
                subtitle="직접 설계·구현·검증한 영역"
              />
              <div className="space-y-3.5">
                {roleDetails.map((role, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-3 rounded-[18px] border border-[#dcdcd4] bg-white p-5 sm:flex-row sm:items-start sm:gap-4 dark:border-[#2a2e35] dark:bg-[#171a1f]"
                  >
                    <span className="inline-flex w-fit shrink-0 items-center justify-center rounded-lg border border-[#c8dfec] bg-[#eef6fb] px-3.5 py-1.5 font-mono-code text-[14px] font-bold text-[#2d6285] sm:min-w-[160px] dark:border-[#283c52] dark:bg-[#162230] dark:text-[#91C8E4]">
                      {role.tag}
                    </span>
                    <p className="text-[16.5px] leading-relaxed text-[#2c3944] dark:text-[#d0d4da]">
                      <HighlightText text={role.description} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [04. 세부 구현 및 트러블슈팅] 문제 · 해결 · 결과 + 시각화
        ================================================================= */}
        {deepDives.length > 0 && (
          <ScrollReveal>
            <section id="sec-troubleshooting" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("troubleshooting")}
                title="세부 구현 및 트러블슈팅"
                subtitle="문제 · 해결 · 결과 & 핵심 도식"
              />
              <div className="space-y-6">
                {deepDives.map((dive, idx) => (
                  <div
                    key={idx}
                    className="rounded-[22px] border border-[#dcdcd4] bg-white p-6 sm:p-7 dark:border-[#2a2e35] dark:bg-[#171a1f]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Layers className="h-5 w-5 shrink-0 text-[#4682A9] dark:text-[#749BC2]" />
                      <h3 className="text-lg font-extrabold text-[#1F2D3A] dark:text-white">
                        {dive.title}
                      </h3>
                    </div>

                    <dl className="mt-4 space-y-3.5 text-[16px] leading-relaxed">
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                        <dt className="font-semibold text-[#6E7A84] sm:col-span-2 dark:text-[#9aa0a8]">
                          문제
                        </dt>
                        <dd className="text-[#34414C] sm:col-span-10 dark:text-[#c9ccd1]">
                          <HighlightText text={dive.problem} />
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                        <dt className="font-bold text-[#4682A9] sm:col-span-2 dark:text-[#8aa4ff]">
                          해결
                        </dt>
                        <dd className="text-[#1F2D3A] sm:col-span-10 dark:text-[#eceee9]">
                          <HighlightText text={dive.solution} />
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                        <dt className="font-bold text-[#1F2D3A] sm:col-span-2 dark:text-white">
                          결과
                        </dt>
                        <dd className="font-semibold text-[#1F2D3A] sm:col-span-10 dark:text-white">
                          <HighlightText text={dive.result} />
                        </dd>
                      </div>
                    </dl>

                    {/* 기존 포트폴리오/인수인계서 도식을 정제한 시각화 또는 직접 연결한 다이어그램 이미지 */}
                    {dive.imageName &&
                      (() => {
                        const matchedDiveImg = findAssetImage(dive.imageName);
                        return matchedDiveImg ? (
                          <div className="mt-5 overflow-hidden rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-3 sm:p-4 dark:border-[#282d36] dark:bg-[#12151a]">
                            <img
                              src={matchedDiveImg.src}
                              alt={dive.title}
                              className="mx-auto max-h-[500px] w-full rounded-xl object-contain"
                            />
                          </div>
                        ) : null;
                      })()}
                    <TroubleshootingVisual visualId={dive.visualId} />
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [05. 파이프라인] 노드·분기 기반 시각 그래프 + 기술 스택
        ================================================================= */}
        {pipelineSteps.length > 0 && (
          <ScrollReveal>
            <section id="sec-pipeline" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("pipeline")}
                title="파이프라인"
                subtitle="전체 처리 흐름도"
              />
              <PipelineGraph
                slug={item.slug}
                steps={pipelineSteps}
                techStack={item.techStack}
              />
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [파이프라인 아래: 사진과 함께 보는 주요 기능 상세]
        ================================================================= */}
        {featureShowcases.length > 0 && (
          <ScrollReveal>
            <section id="sec-features" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("features")}
                title={item.featureShowcasesTitle ?? "주요 기능 상세"}
                subtitle="화면·도식으로 보는 핵심 동작"
              />
              {item.featureShowcasesDesc && (
                <p className="mb-6 text-[16.5px] leading-relaxed text-[#4b5863] dark:text-[#b2b7be]">
                  {item.featureShowcasesDesc}
                </p>
              )}

              <div className="space-y-6">
                {featureShowcases.map((feat, idx) => {
                  const matchedImg = findAssetImage(feat.imageName);
                  return (
                    <article
                      key={idx}
                      className="overflow-hidden rounded-[22px] border border-[#dcdcd4] bg-white shadow-[0_14px_34px_-26px_rgba(31,45,58,0.22)] dark:border-[#2a2e35] dark:bg-[#171a1f]"
                    >
                      {matchedImg && (
                        <div className="border-b border-[#ecece4] bg-[#faf9f5] p-3 sm:p-4 dark:border-[#262a32] dark:bg-[#12151a]">
                          <img
                            src={matchedImg.src}
                            alt={feat.title}
                            className="mx-auto max-h-[540px] w-full rounded-xl object-contain"
                          />
                        </div>
                      )}

                      <div className="p-6 sm:p-7">
                        <span className="inline-block rounded-full bg-[#e3eff6] px-3 py-1 font-mono-code text-[13px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                          {feat.badge}
                        </span>
                        <h3 className="mt-3 text-xl font-extrabold tracking-tight text-[#1F2D3A] dark:text-white">
                          {feat.title}
                        </h3>
                        <p className="mt-2.5 text-[16px] leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                          <HighlightText text={feat.summary} />
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-[#ecece4] pt-4 dark:border-[#262a32]">
                          {feat.bullets.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-[15.5px] leading-relaxed text-[#2c3944] dark:text-[#d0d4da]"
                            >
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4682A9] dark:bg-[#749BC2]" />
                              <span>
                                <HighlightText text={b} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [06. 성과 측정] performanceMetrics가 있을 때만 표시 (비어 있으면 패스!)
        ================================================================= */}
        {performanceMetrics.length > 0 && (
          <ScrollReveal>
            <section id="sec-performance" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("performance")}
                title="성과 측정"
                subtitle="정량 평가 · 검증 지표"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {performanceMetrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-[20px] border border-[#c8dfec] bg-white p-6 shadow-[0_10px_24px_-20px_rgba(31,45,58,0.28)] dark:border-[#283c52] dark:bg-[#171a1f]"
                  >
                    <p className="font-mono-code text-[28px] font-extrabold tracking-tight text-[#4682A9] dark:text-[#91C8E4]">
                      {m.value}
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#1F2D3A] dark:text-white">
                      {m.label}
                    </p>
                    {m.sublabel && (
                      <p className="mt-1 text-[14px] text-[#6E7A84] dark:text-[#9aa0a8]">
                        {m.sublabel}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              {item.performanceNote && (
                <p className="mt-3.5 text-[14px] font-medium text-[#5E6B76] dark:text-[#9aa0a8]">
                  ※ {item.performanceNote}
                </p>
              )}
            </section>
          </ScrollReveal>
        )}

        {/* =================================================================
            [07. 한계 및 회고 (프로젝트) / 기대 효과 (운영 경험)]
        ================================================================= */}
        {item.retrospective ? (
          <ScrollReveal>
            <section id="sec-effect" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("effect")}
                title={item.retrospective.sectionTitle}
                subtitle={item.retrospective.sectionSubtitle}
              />

              {item.retrospective.ifNowLabel ? (
                /* 2단 카드: 한계 + 지금의 나라면 */
                (() => {
                  const limitItems = item.retrospective.limitation
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean);
                  const ifNowItems = (item.retrospective.ifNow ?? "")
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean);

                  return (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* 왼쪽: 당시 한계 */}
                      <div className="flex flex-col rounded-[22px] border border-[#e8decb] bg-[#fdfaf4] p-6 sm:p-7 dark:border-[#3b3224] dark:bg-[#191611]">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#f5e8d0] px-3 py-1 text-[13px] font-extrabold text-[#8a5514] dark:bg-[#2d2316] dark:text-[#f0c078]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {item.retrospective.limitationLabel}
                        </span>

                        <div className="mt-4 flex-1">
                          {limitItems.length > 1 ? (
                            <ul className="space-y-3.5">
                              {limitItems.map((line, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-[15.5px] leading-7 text-[#2f3942] dark:text-[#d8dde4]"
                                >
                                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#f1e1c4] font-mono-code text-[11px] font-extrabold text-[#8a5514] dark:bg-[#2d2316] dark:text-[#f0c078]">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <HighlightText text={line} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : limitItems.length === 1 ? (
                            <p className="text-[16px] leading-8 text-[#2f3942] dark:text-[#d8dde4]">
                              <HighlightText text={limitItems[0]} />
                            </p>
                          ) : (
                            <p className="text-[15px] italic text-[#9b8b73] dark:text-[#7c7160]">
                              여기에 당시 한계와 아쉬웠던 점을 작성해 주세요. (src/data/projects.ts)
                            </p>
                          )}
                        </div>
                      </div>

                      {/* 오른쪽: 지금의 나라면 */}
                      <div className="flex flex-col rounded-[22px] border border-[#c8dfec] bg-[#eef6fb] p-6 sm:p-7 dark:border-[#283c52] dark:bg-[#141d29]">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#d8ebf7] px-3 py-1 text-[13px] font-extrabold text-[#2d6285] dark:bg-[#1c2e42] dark:text-[#91C8E4]">
                          <Sparkles className="h-3.5 w-3.5 shrink-0" />
                          {item.retrospective.ifNowLabel}
                        </span>

                        <div className="mt-4 flex-1">
                          {ifNowItems.length > 1 ? (
                            <ul className="space-y-3.5">
                              {ifNowItems.map((line, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-[15.5px] leading-7 text-[#1F2D3A] dark:text-[#e2ecf7]"
                                >
                                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#d2e8f5] font-mono-code text-[11px] font-extrabold text-[#2d6285] dark:bg-[#1c2e42] dark:text-[#91C8E4]">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <HighlightText text={line} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : ifNowItems.length === 1 ? (
                            <p className="text-[16px] leading-8 text-[#1F2D3A] dark:text-[#e2ecf7]">
                              <HighlightText text={ifNowItems[0]} />
                            </p>
                          ) : (
                            <p className="text-[15px] italic text-[#6d8ba1] dark:text-[#6f89a0]">
                              여기에 지금의 나라면 어떻게 개선할지 작성해 주세요. (src/data/projects.ts)
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                /* 진행 중인 프로젝트 전용: 현재 한계 및 고치는 중 (가로 보드 디자인) */
                (() => {
                  const activeItems = item.retrospective.limitation
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean);

                  return (
                    <div className="rounded-[24px] border border-[#c8dfec] bg-gradient-to-br from-[#f4f9fc] to-[#ebf4fa] p-6 sm:p-7 dark:border-[#283c52] dark:from-[#131b26] dark:to-[#11161e]">
                      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#d5e5f0] pb-4 dark:border-[#233245]">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#dcecf7] px-3.5 py-1 text-[13px] font-extrabold text-[#2d6285] dark:bg-[#1c2e42] dark:text-[#91C8E4]">
                          <Wrench className="h-3.5 w-3.5 shrink-0" />
                          {item.retrospective.limitationLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#4682A9] dark:bg-[#91C8E4]" />
                          IN PROGRESS · 실사용 보완 중
                        </span>
                      </div>

                      {activeItems.length > 1 ? (
                        <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                          {activeItems.map((line, i) => (
                            <div
                              key={i}
                              className="flex flex-col rounded-2xl border border-[#dce8f0] bg-white p-5 shadow-xs dark:border-[#243244] dark:bg-[#171d26]"
                            >
                              <span className="mb-2 inline-flex w-fit items-center rounded-md bg-[#eef6fb] px-2 py-0.5 font-mono-code text-[11.5px] font-extrabold text-[#4682A9] dark:bg-[#1c2e42] dark:text-[#91C8E4]">
                                ISSUE {String(i + 1).padStart(2, "0")}
                              </span>
                              <p className="text-[15.5px] leading-7 text-[#1F2D3A] dark:text-[#e2ecf7]">
                                <HighlightText text={line} />
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : activeItems.length === 1 ? (
                        <p className="mt-5 text-[16.5px] leading-8 text-[#1F2D3A] dark:text-[#e2ecf7]">
                          <HighlightText text={activeItems[0]} />
                        </p>
                      ) : (
                        <p className="mt-5 text-[15px] italic text-[#6d8ba1] dark:text-[#6f89a0]">
                          여기에 현재 한계와 고치고 있는 내용을 작성해 주세요. (src/data/projects.ts)
                        </p>
                      )}
                    </div>
                  );
                })()
              )}
            </section>
          </ScrollReveal>
        ) : item.expectedEffect ? (
          <ScrollReveal>
            <section id="sec-effect" className="mt-14 scroll-mt-24">
              <SectionHeading
                num={stepNum("effect")}
                title="기대 효과"
                subtitle="운영에서 달라진 점"
              />
              <div className="rounded-[22px] border border-[#c8dfec] bg-[#eef6fb] p-6 sm:p-7 dark:border-[#283c52] dark:bg-[#141d29]">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#4682A9] dark:text-[#91C8E4]" />
                  <p className="text-[17px] leading-8 text-[#1F2D3A] dark:text-[#e2ecf7]">
                    <HighlightText text={item.expectedEffect} />
                  </p>
                </div>
              </div>
            </section>
          </ScrollReveal>
        ) : null}

        {/* =================================================================
            [서브 업무 3개 박스] 이외 AI / LLM 자동화 업무 (3개 카드 통일 디자인)
        ================================================================= */}
        {subTasks.length > 0 && (
          <ScrollReveal>
            <section
              id="sec-subtasks"
              className="mt-16 scroll-mt-24 rounded-[26px] border border-[#c8dfec] bg-[#eef5fa]/75 p-6 sm:p-8 dark:border-[#253344] dark:bg-[#131922]"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F2D3A] text-white dark:bg-[#749BC2] dark:text-[#0f1114]">
                  <Cpu className="h-4 w-4" />
                </span>
                <h2 className="text-xl font-extrabold tracking-tight text-[#1F2D3A] sm:text-2xl dark:text-white">
                  {item.subTasksSectionTitle ?? "이외 AI / LLM 자동화 업무"}
                </h2>
              </div>
              {item.subTasksSectionDesc && (
                <p className="mt-2.5 text-[16px] leading-relaxed text-[#4b5863] dark:text-[#a3a8ae]">
                  {item.subTasksSectionDesc}
                </p>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {subTasks.map((task, idx) => (
                  <article
                    key={idx}
                    className="flex h-full flex-col justify-between rounded-[22px] border border-[#dcdcd4] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#4682A9] hover:shadow-sm dark:border-[#2a2e35] dark:bg-[#171a1f] dark:hover:border-[#749BC2]"
                  >
                    <div className="flex flex-1 flex-col">
                      {/* 가운데 정렬된 통일 규격 파란 배지 */}
                      <div className="flex justify-center">
                        <span className="inline-flex items-center justify-center rounded-full bg-[#e3eff6] px-3.5 py-1.5 text-center font-mono-code text-[12.5px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                          {task.badge}
                        </span>
                      </div>

                      {/* 제목 영역 (3개 카드 높이 균일화) */}
                      <h3 className="mt-4 flex min-h-[54px] items-center justify-center text-center text-[17.5px] font-extrabold leading-snug text-[#1F2D3A] dark:text-white">
                        {task.title}
                      </h3>

                      {/* 요약 영역 (3개 카드 높이 균일화) */}
                      <p className="mt-2.5 min-h-[84px] text-[14.5px] leading-relaxed text-[#4b5863] dark:text-[#b2b7be]">
                        <HighlightText text={task.summary} />
                      </p>

                      {/* 핵심 수행 내용 */}
                      <ul className="mt-4 space-y-2 border-t border-[#ecece4] pt-4 dark:border-[#262a32]">
                        {task.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2 text-[14px] leading-relaxed text-[#2c3944] dark:text-[#d0d4da]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4682A9] dark:bg-[#749BC2]" />
                            <span>
                              <HighlightText text={b} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 하단 스택 칩 */}
                    <div className="mt-5 flex flex-wrap justify-center gap-1.5 border-t border-[#ecece4] pt-4 dark:border-[#262a32]">
                      {task.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[#F6F6F1] px-2.5 py-1 font-mono-code text-[12.5px] font-semibold text-[#4b5863] dark:bg-[#11141a] dark:text-[#9aa0a8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* 폴더에 추가 이미지가 있을 경우 자동 갤러리 표시 (위 주요 기능에 이미 나온 이미지는 중복 제외) */}
        {remainingGalleryImages.length > 0 && (
          <ScrollReveal>
            <section id="sec-gallery" className="mt-14 scroll-mt-24">
              <h2 className="text-xl font-extrabold tracking-tight text-[#1F2D3A] dark:text-white">
                참고 이미지 및 화면
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {remainingGalleryImages.map((img) => (
                  <figure
                    key={img.src}
                    className="overflow-hidden rounded-[20px] border border-[#dcdcd4] bg-white transition hover:shadow-md dark:border-[#2a2e35] dark:bg-[#171a1f]"
                  >
                    <img
                      src={img.src}
                      alt={img.name}
                      className="w-full object-contain"
                    />
                    <figcaption className="border-t border-[#ecece4] px-4 py-3 text-[14px] font-medium text-[#5f646b] dark:border-[#2a2e35] dark:text-[#9aa0a8]">
                      {img.name}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* 폴더에 PDF 파일이 있을 경우 자동 다운로드/열람 카드 표시 (hidePdfs=true이면 노출 차단!) */}
        {!item.hidePdfs && assets.pdfs.length > 0 && (
          <ScrollReveal>
            <section id="sec-pdfs" className="mt-14 scroll-mt-24">
              <h2 className="text-xl font-extrabold tracking-tight text-[#1F2D3A] dark:text-white">
                첨부 PDF 자료
              </h2>
              <div className="mt-4 space-y-3">
                {assets.pdfs.map((pdf) => (
                  <a
                    key={pdf.src}
                    href={pdf.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-[18px] border border-[#dcdcd4] bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:border-[#4682A9] hover:shadow-sm dark:border-[#2a2e35] dark:bg-[#171a1f] dark:hover:border-[#8aa4ff]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e3eff6] text-[#4682A9] dark:bg-[#25336b] dark:text-[#8aa4ff]">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-base font-bold text-[#1F2D3A] transition group-hover:text-[#4682A9] dark:text-white dark:group-hover:text-[#8aa4ff]">
                          {pdf.name}.pdf
                        </p>
                        <p className="text-[14px] text-[#6E7A84] dark:text-[#9aa0a8]">
                          클릭하여 새 탭에서 PDF 전체 보기
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#6E7A84] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4682A9]" />
                  </a>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* 하단 이전/다음 항목 이동 */}
        <nav className="mt-16 flex items-center justify-between gap-4 border-t border-[#dcdcd4] pt-8 dark:border-[#2a2e35]">
          {prevItem ? (
            <Link
              href={prevItem.href}
              className="group flex flex-col items-start text-left"
            >
              <span className="inline-flex items-center gap-1 text-[14px] text-[#6E7A84]">
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" />
                이전
              </span>
              <span className="mt-1 text-base font-bold text-[#1F2D3A] group-hover:text-[#4682A9] dark:text-[#eceee9] dark:group-hover:text-[#8aa4ff]">
                {prevItem.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextItem ? (
            <Link
              href={nextItem.href}
              className="group flex flex-col items-end text-right"
            >
              <span className="inline-flex items-center gap-1 text-[14px] text-[#6E7A84]">
                다음
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 text-base font-bold text-[#1F2D3A] group-hover:text-[#4682A9] dark:text-[#eceee9] dark:group-hover:text-[#8aa4ff]">
                {nextItem.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
          </article>
        </div>
      </main>
    </div>
  );
}
