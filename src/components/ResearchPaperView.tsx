"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Github,
  Presentation,
  Trophy,
} from "lucide-react";
import { ResearchPaperContent } from "@/data/research";
import { FolderAssets } from "@/lib/assets";
import { ThemeToggle } from "./ThemeToggle";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { ScrollReveal } from "./ScrollReveal";
import { MathFormula, RichText } from "./RichTextAndMath";
import {
  JudgeLeakageChart,
  JudgingCasesShowcase,
  LossInheritanceMatrix,
} from "./PreferenceLeakageVisuals";

interface ResearchPaperViewProps {
  slug: string;
  paper: ResearchPaperContent;
  assets: FolderAssets;
  prevItem?: { href: string; title: string } | null;
  nextItem?: { href: string; title: string } | null;
}

export function ResearchPaperView({
  slug,
  paper,
  assets,
  prevItem,
  nextItem,
}: ResearchPaperViewProps) {
  const [copiedBib, setCopiedBib] = useState(false);
  const isPrefLeakage = slug === "korean-preference-leakage";

  const copyBibtex = async () => {
    if (!paper.bibtex) return;
    try {
      await navigator.clipboard.writeText(paper.bibtex);
      setCopiedBib(true);
      setTimeout(() => setCopiedBib(false), 1800);
    } catch {
      // 클립보드 권한 불가 시 무시
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4EB] text-[#1F2D3A] dark:bg-[#0f1114] dark:text-[#eceee9]">
      <ScrollProgressBar />

      {/* 상단 고정 네비게이션 */}
      <header className="sticky top-0 z-30 border-b border-[#dcdcd4] bg-[#F6F4EB]/88 backdrop-blur-md dark:border-[#2a2e35] dark:bg-[#0f1114]/88">
        <div className="mx-auto flex max-w-[960px] items-center justify-between px-6 py-3.5">
          <Link
            href="/#research"
            className="inline-flex items-center gap-2 font-mono-code text-[14px] font-semibold text-[#4b5863] transition hover:text-[#1F2D3A] dark:text-[#9aa0a8] dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            // back to research
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-6 py-12 md:py-16">
        {/* ============================================================
            1. Academic Paper / Poster Header (prefine 스타일 중앙 정렬)
        ============================================================ */}
        <section className="fu text-center">
          <p className="font-mono-code text-[14px] font-bold tracking-wider text-[#4682A9] uppercase dark:text-[#749BC2]">
            {paper.venue}
          </p>

          {paper.awardBanner && (
            <div className="mt-3 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#fff1c2] to-[#f5d98a] px-3.5 py-1 text-[14px] font-extrabold text-[#7a5200] shadow-xs">
                <Trophy className="h-4 w-4" />
                {paper.awardBanner}
              </span>
            </div>
          )}

          {/* 제목 (한 번만 깔끔하게 표시) */}
          <h1 className="mx-auto mt-4 max-w-3xl text-[29px] leading-[1.28] font-extrabold tracking-[-0.025em] text-[#1F2D3A] sm:text-[39px] dark:text-white">
            {paper.titleKo}
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl font-serif-display text-[16.5px] text-[#5E6B76] italic sm:text-[18.5px] dark:text-[#9aa0a8]">
            {paper.titleEn}
          </p>

          {/* 저자명 */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[18px] font-semibold text-[#1F2D3A] dark:text-[#eceee9]">
            {paper.authors.map((author, idx) => (
              <span key={author.name}>
                <span
                  className={
                    author.highlight
                      ? "font-extrabold text-[#4682A9] dark:text-[#91C8E4]"
                      : ""
                  }
                >
                  {author.name}
                </span>
                {author.nameEn && (
                  <span className="ml-1 text-[15px] font-normal text-[#6E7A84] dark:text-[#9aa0a8]">
                    ({author.nameEn})
                  </span>
                )}
                {author.mark && (
                  <sup className="ml-0.5 text-[14px] text-[#4682A9] dark:text-[#91C8E4]">
                    {author.mark}
                  </sup>
                )}
                {idx < paper.authors.length - 1 && (
                  <span className="ml-1 text-[#8a949c]">,</span>
                )}
              </span>
            ))}
          </div>

          {/* 소속 & 각주 */}
          <div className="mt-2 space-y-0.5 text-[16px] text-[#5E6B76] dark:text-[#9aa0a8]">
            <p>
              {paper.affiliationUrl ? (
                <a
                  href={paper.affiliationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#4682A9]/40 underline-offset-4 transition hover:text-[#4682A9] dark:hover:text-[#91C8E4]"
                >
                  {paper.affiliation}
                </a>
              ) : (
                paper.affiliation
              )}
            </p>
            {paper.authorFootnote && (
              <p className="text-[14px] text-[#7c8790]">{paper.authorFootnote}</p>
            )}
          </div>

          {/* 상단 둥근 액션 링크 버튼 (Paper / Poster / Code + 폴더 내 PDF 파일 자동 버튼화!) */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {paper.externalLinks.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F2D3A] px-5 py-2.5 text-[16px] font-bold text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#4682A9] dark:bg-[#eceee9] dark:text-[#0f1114] dark:hover:bg-[#91C8E4]"
              >
                {lnk.kind === "code" ? (
                  <Github className="h-4 w-4" />
                ) : lnk.kind === "poster" ? (
                  <Presentation className="h-4 w-4" />
                ) : (
                  <BookOpen className="h-4 w-4" />
                )}
                {lnk.label}
              </a>
            ))}

            {assets.awardCertificate && (
              <a
                href={assets.awardCertificate.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#e2be5f] bg-gradient-to-r from-[#fff6d6] to-[#fce7a6] px-5 py-2.5 text-[16px] font-extrabold text-[#7a5200] shadow-xs transition hover:-translate-y-0.5 hover:border-[#cfa235] dark:border-[#9e7c28] dark:bg-none dark:bg-[#2b2413] dark:text-[#f5d98a] dark:hover:border-[#d4aa3c]"
              >
                <Trophy className="h-4 w-4" />
                상장 확인하기 (PDF)
              </a>
            )}

            {assets.pdfs.map((pdf) => (
              <a
                key={pdf.src}
                href={pdf.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1F2D3A]/25 bg-white px-5 py-2.5 text-[16px] font-bold text-[#1F2D3A] transition hover:-translate-y-0.5 hover:border-[#4682A9] hover:text-[#4682A9] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#eceee9] dark:hover:border-[#749BC2]"
              >
                <FileText className="h-4 w-4" />
                {assets.pdfs.length === 1 ? "PDF" : `${pdf.name} (PDF)`}
              </a>
            ))}
          </div>
        </section>

        {/* ============================================================
            2. Teaser Figure (대표 그림 사진 유지)
        ============================================================ */}
        {assets.thumbnail && (
          <figure className="fu fu-d1 mt-10">
            <div className="overflow-hidden rounded-[22px] border border-[#e0dfd6] bg-white p-2 shadow-[0_18px_40px_-28px_rgba(31,45,58,0.28)] sm:p-3 dark:border-[#262a32] dark:bg-[#171a1f]">
              <img
                src={assets.thumbnail}
                alt={`${paper.titleKo} 대표 그림`}
                className="mx-auto max-h-[500px] w-full rounded-[14px] object-contain"
              />
            </div>
            <figcaption className="mx-auto mt-3 max-w-2xl text-center text-[15px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
              {paper.teaserCaption}
            </figcaption>
          </figure>
        )}

        {/* ============================================================
            3. Abstract / 연구 개요
        ============================================================ */}
        <ScrollReveal>
          <section className="mt-14 rounded-[24px] border border-[#e0dfd6] bg-white px-6 py-8 shadow-[0_12px_30px_-24px_rgba(31,45,58,0.18)] sm:px-10 sm:py-10 dark:border-[#262a32] dark:bg-[#171a1f]">
            <h2 className="font-serif-display text-center text-[26px] font-bold tracking-tight text-[#1F2D3A] sm:text-[30px] dark:text-white">
              {paper.abstractTitle}
            </h2>
            <p className="mt-5 text-[17.5px] leading-[1.88] text-[#2c3944] sm:text-justify dark:text-[#d0d5dc]">
              <RichText text={paper.abstract} />
            </p>
          </section>
        </ScrollReveal>

        {/* ============================================================
            4. Introduction + (선택) Research Questions
        ============================================================ */}
        <ScrollReveal>
          <section className="mt-14 space-y-5">
            <h2 className="font-serif-display border-b border-[#e0dfd6] pb-2.5 text-[26px] font-bold tracking-tight text-[#1F2D3A] sm:text-[30px] dark:border-[#262a32] dark:text-white">
              {paper.introTitle}
            </h2>
            <div className="space-y-4 text-[17.5px] leading-[1.85] text-[#2c3944] dark:text-[#c9ccd1]">
              {paper.introduction.map((para, idx) => (
                <p key={idx}>
                  <RichText text={para} />
                </p>
              ))}
            </div>

            {paper.researchQuestions && paper.researchQuestions.length > 0 && (
              <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">
                {paper.researchQuestions.map((rq) => (
                  <div
                    key={rq.tag}
                    className="flex flex-col justify-between rounded-[20px] border border-[#e0dfd6] bg-white p-5 dark:border-[#262a32] dark:bg-[#171a1f]"
                  >
                    <div>
                      <span className="inline-block rounded-md bg-[#e8f2f8] px-2.5 py-0.5 font-mono-code text-[13px] font-bold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
                        {rq.tag}
                      </span>
                      <h3 className="mt-2.5 text-[17.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                        {rq.title}
                      </h3>
                      <p className="mt-1.5 text-[15.5px] leading-relaxed text-[#5E6B76] dark:text-[#a3a8ae]">
                        {rq.question}
                      </p>
                    </div>
                    <p className="mt-3.5 border-t border-[#efeee8] pt-3 text-[15px] font-bold text-[#4682A9] dark:border-[#262a32] dark:text-[#91C8E4]">
                      → {rq.answerHighlight}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </ScrollReveal>

        {/* ============================================================
            5. Method (프로브 바 + 수식 박스)
        ============================================================ */}
        <ScrollReveal>
          <section className="mt-14 space-y-8">
            <h2 className="font-serif-display border-b border-[#e0dfd6] pb-2.5 text-[26px] font-bold tracking-tight text-[#1F2D3A] sm:text-[30px] dark:border-[#262a32] dark:text-white">
              {paper.methodTitle}
            </h2>

            {paper.methodSubsections.map((sub, subIdx) => (
              <div key={sub.number} className="space-y-5">
                <h3 className="text-[20px] font-extrabold text-[#1F2D3A] dark:text-white">
                  {sub.number} {sub.heading}
                </h3>
                <p className="text-[17.5px] leading-[1.85] text-[#2c3944] dark:text-[#c9ccd1]">
                  <RichText text={sub.body} />
                </p>

                {sub.probeBars && sub.probeBars.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 rounded-[20px] border border-[#e0dfd6] bg-white p-5 sm:grid-cols-2 dark:border-[#262a32] dark:bg-[#171a1f]">
                    {sub.probeBars.map((bar) => (
                      <div key={bar.label} className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[16px] font-bold text-[#1F2D3A] dark:text-white">
                            {bar.label}
                          </span>
                          <span
                            className={`font-mono-code text-xl font-extrabold ${
                              bar.accent
                                ? "text-[#4682A9] dark:text-[#91C8E4]"
                                : "text-[#5E6B76] dark:text-[#9aa0a8]"
                            }`}
                          >
                            {bar.valueText ?? `${bar.value}%`}
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ecece4] dark:bg-[#262a32]">
                          <div
                            className={`h-full rounded-full ${
                              bar.accent
                                ? "bg-[#4682A9] dark:bg-[#749BC2]"
                                : "bg-[#98a6b3] dark:bg-[#525b66]"
                            }`}
                            style={{ width: `${Math.min(100, bar.value)}%` }}
                          />
                        </div>
                        <p className="text-[14px] text-[#6E7A84] dark:text-[#9aa0a8]">
                          {bar.note}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 한국어 선호 누출 연구 2.1 아래: 학생 15명 문체 상속 3×3 매트릭스 */}
                {isPrefLeakage && subIdx === 0 && <LossInheritanceMatrix />}

                {sub.equations && sub.equations.length > 0 && (
                  <div className="space-y-3 rounded-[20px] border border-[#d6e6f0] bg-[#f4f9fc] p-5 sm:p-6 dark:border-[#26344d] dark:bg-[#141a24]">
                    {sub.equations.map((eq) => (
                      <div
                        key={eq.num}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-[#e0ebf2] bg-white px-5 py-4 sm:flex-row sm:items-center dark:border-[#242f42] dark:bg-[#171c26]"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="mb-1 text-[13.5px] font-semibold text-[#4682A9] dark:text-[#749BC2]">
                            {eq.label}
                          </p>
                          <MathFormula latex={eq.formula} />
                        </div>
                        <span className="font-mono-code shrink-0 text-[14px] font-semibold text-[#7c8790] sm:pl-4">
                          {eq.num}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* 한국어 선호 누출 연구 2.2 아래: 실제 LLM-as-a-Judge 판정 사례 2건 */}
                {isPrefLeakage && subIdx === 1 && <JudgingCasesShowcase />}
              </div>
            ))}
          </section>
        </ScrollReveal>

        {/* ============================================================
            6. Experiments & Results (학술 데이터 표)
        ============================================================ */}
        <ScrollReveal>
          <section className="mt-14 space-y-8">
            <h2 className="font-serif-display border-b border-[#e0dfd6] pb-2.5 text-[26px] font-bold tracking-tight text-[#1F2D3A] sm:text-[30px] dark:border-[#262a32] dark:text-white">
              {paper.experimentsTitle}
            </h2>

            <p className="text-[17.5px] leading-[1.85] text-[#2c3944] dark:text-[#c9ccd1]">
              <RichText text={paper.experimentsSetup} />
            </p>

            {paper.tables.map((tbl, tIdx) => {
              const leftCols = new Set(tbl.alignLeftCols ?? [0]);
              return (
                <div key={tIdx} className="space-y-5">
                  {/* 한국어 선호 누출 연구: 표 1 위 양방향 차트 */}
                  {isPrefLeakage && tIdx === 0 && <JudgeLeakageChart />}

                  {tbl.title && (
                    <h3 className="text-[18px] font-extrabold text-[#1F2D3A] dark:text-white">
                      {tbl.title}
                    </h3>
                  )}

                  <figure className="space-y-3">
                    <div className="overflow-x-auto rounded-[20px] border border-[#e0dfd6] bg-white shadow-[0_10px_28px_-22px_rgba(31,45,58,0.18)] dark:border-[#262a32] dark:bg-[#171a1f]">
                      <table className="w-full border-collapse text-[15.5px]">
                        <thead>
                          <tr className="border-b border-[#dcdcd4] bg-[#f8f7f2] text-[14px] text-[#5E6B76] dark:border-[#262a32] dark:bg-[#1c2028] dark:text-[#9aa0a8]">
                            {tbl.headers.map((h, hIdx) => (
                              <th
                                key={hIdx}
                                className={`px-4 py-3 font-bold whitespace-nowrap ${
                                  leftCols.has(hIdx) ? "text-left" : "text-right"
                                }`}
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#efeee8] dark:divide-[#242832]">
                          {tbl.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className={`${
                                row.groupStart
                                  ? "border-t-2 border-[#d1d5db] dark:border-[#363d4a]"
                                  : ""
                              } ${
                                row.highlight
                                  ? "bg-[#edf6fb] font-bold text-[#1F2D3A] dark:bg-[#192838] dark:text-white"
                                  : row.muted
                                  ? "bg-[#f8f7f2]/70 text-[#5E6B76] italic dark:bg-[#14171d] dark:text-[#9aa0a8]"
                                  : "text-[#34414C] dark:text-[#c9ccd1]"
                              }`}
                            >
                              {row.cells.map((cell, cIdx) => {
                                const isLeft = leftCols.has(cIdx);
                                const isAccent = row.accentColIndex === cIdx;
                                return (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-2.5 ${
                                      isLeft
                                        ? "text-left font-sans"
                                        : "font-mono-code text-right whitespace-nowrap"
                                    } ${cIdx === 0 ? "font-semibold" : ""} ${
                                      isAccent
                                        ? "font-extrabold text-[#2d6285] dark:text-[#91C8E4]"
                                        : ""
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <figcaption className="text-center text-[14.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                      {tbl.caption}
                    </figcaption>
                  </figure>

                  {tbl.analysis && (
                    <p className="text-[17px] leading-[1.85] text-[#2c3944] dark:text-[#c9ccd1]">
                      {tbl.analysis}
                    </p>
                  )}
                </div>
              );
            })}

            {/* 추가 발표 슬라이드 / 그림 (extraFigures) */}
            {paper.extraFigures && paper.extraFigures.length > 0 && (
              <div className="space-y-6 pt-2">
                {paper.extraFigures.map((fig) => (
                  <div key={fig.src} className="space-y-3">
                    {fig.title && (
                      <h3 className="text-[18px] font-extrabold text-[#1F2D3A] dark:text-white">
                        {fig.title}
                      </h3>
                    )}
                    <figure className="space-y-3">
                      <div className="overflow-hidden rounded-[22px] border border-[#e0dfd6] bg-white p-2 shadow-[0_14px_34px_-24px_rgba(31,45,58,0.22)] sm:p-3 dark:border-[#262a32] dark:bg-[#171a1f]">
                        <img
                          src={fig.src}
                          alt={fig.alt}
                          className="w-full rounded-[14px] object-contain"
                        />
                      </div>
                      <figcaption className="text-center text-[14.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                        {fig.caption}
                      </figcaption>
                    </figure>
                  </div>
                ))}
              </div>
            )}
          </section>
        </ScrollReveal>

        {/* ============================================================
            7. Conclusion + (선택) AX 실무 시사점
        ============================================================ */}
        <ScrollReveal>
          <section className="mt-14 space-y-6">
            <h2 className="font-serif-display border-b border-[#e0dfd6] pb-2.5 text-[26px] font-bold tracking-tight text-[#1F2D3A] sm:text-[30px] dark:border-[#262a32] dark:text-white">
              {paper.conclusionTitle}
            </h2>
            <p className="text-[17.5px] leading-[1.85] text-[#2c3944] dark:text-[#c9ccd1]">
              {paper.conclusion}
            </p>

            {paper.implications && paper.implications.length > 0 && (
              <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
                {paper.implications.map((imp) => (
                  <div
                    key={imp.num}
                    className="flex flex-col justify-between rounded-[20px] border border-[#e0dfd6] bg-white p-5 dark:border-[#262a32] dark:bg-[#171a1f]"
                  >
                    <div>
                      <span className="font-mono-code text-[14px] font-bold text-[#4682A9] dark:text-[#749BC2]">
                        {imp.num}
                      </span>
                      <h3 className="mt-1.5 text-[17.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                        {imp.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                        {imp.basis}
                      </p>
                    </div>
                    <p className="mt-3.5 border-t border-[#efeee8] pt-3 text-[15px] leading-relaxed font-semibold text-[#1F2D3A] dark:border-[#262a32] dark:text-[#eceee9]">
                      {imp.action}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </ScrollReveal>

        {/* ============================================================
            8. BibTeX Citation
        ============================================================ */}
        {paper.bibtex && (
          <ScrollReveal>
            <section className="mt-14">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif-display text-[24px] font-bold text-[#1F2D3A] dark:text-white">
                  BibTeX
                </h2>
                <button
                  type="button"
                  onClick={copyBibtex}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dcdcd4] bg-white px-4 py-1.5 text-[14px] font-semibold text-[#1F2D3A] transition hover:border-[#4682A9] hover:text-[#4682A9] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#eceee9]"
                >
                  {copiedBib ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono-code overflow-x-auto rounded-[18px] border border-[#e0dfd6] bg-white p-5 text-[14.5px] leading-relaxed text-[#2c3944] dark:border-[#262a32] dark:bg-[#171a1f] dark:text-[#c9ccd1]">
                <code>{paper.bibtex}</code>
              </pre>
            </section>
          </ScrollReveal>
        )}

        {/* 하단 이전/다음 연구 이동 */}
        <nav className="mt-16 flex items-center justify-between gap-4 border-t border-[#dcdcd4] pt-8 dark:border-[#2a2e35]">
          {prevItem ? (
            <Link
              href={prevItem.href}
              className="group flex flex-col items-start text-left"
            >
              <span className="inline-flex items-center gap-1 text-[14px] text-[#6E7A84]">
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" />
                이전 연구
              </span>
              <span className="mt-1 text-base font-bold text-[#1F2D3A] group-hover:text-[#4682A9] dark:text-[#eceee9] dark:group-hover:text-[#91C8E4]">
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
                다음 연구
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 text-base font-bold text-[#1F2D3A] group-hover:text-[#4682A9] dark:text-[#eceee9] dark:group-hover:text-[#91C8E4]">
                {nextItem.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </div>
  );
}
