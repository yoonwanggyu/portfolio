"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import type { JourneyMilestone } from "@/data/background";

interface JourneyTimelineProps {
  items: JourneyMilestone[];
}

export function JourneyTimeline({ items }: JourneyTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  const [canPrev, setCanPrev] = useState(true);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    setProgress(maxScroll > 0 ? el.scrollLeft / maxScroll : 1);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && !initializedRef.current) {
      el.scrollLeft = el.scrollWidth - el.clientWidth;
      initializedRef.current = true;
    }
    updateScrollState();
    const raf = requestAnimationFrame(() => {
      if (el) {
        el.scrollLeft = el.scrollWidth - el.clientWidth;
        updateScrollState();
      }
    });
    window.addEventListener("resize", updateScrollState);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByAmount = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(480, Math.max(280, el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStartX.current = e.pageX;
    dragStartScrollLeft.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const dx = e.pageX - dragStartX.current;
    el.scrollLeft = dragStartScrollLeft.current - dx;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <div className="space-y-5">
      {/* 상단 컨트롤 바: 색상 범례 + 드래그/스크롤 안내 + 좌우 버튼 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#52606d] dark:text-[#aeb6c2]">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#9aa5b1] bg-white dark:border-[#6e7784] dark:bg-[#181b20]" />
            학력
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#2d6285] dark:text-[#91C8E4]">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#4682A9] bg-white dark:border-[#749BC2] dark:bg-[#181b20]" />
            대외활동 · 인턴 · 연구
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#9a6a00] dark:text-[#f5c85c]">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#d49b24] bg-white dark:bg-[#181b20]" />
            수상
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 text-[13px] font-medium text-[#7c8790] sm:inline-flex dark:text-[#8f98a6]">
            <MoveHorizontal className="h-4 w-4 text-[#4682A9] dark:text-[#749BC2]" />
            왼쪽으로 스크롤하거나 드래그해 이전 이력을 보세요
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByAmount("prev")}
              disabled={!canPrev}
              aria-label="이전 타임라인 보기"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d5dde5] bg-white text-[#1F2D3A] transition hover:border-[#4682A9] hover:text-[#4682A9] disabled:cursor-not-allowed disabled:opacity-35 dark:border-[#2c3340] dark:bg-[#1f242d] dark:text-[#eceee9] dark:hover:border-[#749BC2] dark:hover:text-[#91C8E4]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("next")}
              disabled={!canNext}
              aria-label="다음 타임라인 보기"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d5dde5] bg-white text-[#1F2D3A] transition hover:border-[#4682A9] hover:text-[#4682A9] disabled:cursor-not-allowed disabled:opacity-35 dark:border-[#2c3340] dark:bg-[#1f242d] dark:text-[#eceee9] dark:hover:border-[#749BC2] dark:hover:text-[#91C8E4]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 가로 스크롤 타임라인 뷰포트 */}
      <div className="relative">
        {/* 왼쪽 페이드 인디케이터 */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent transition-opacity duration-200 dark:from-[#181b20] ${
            canPrev ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* 오른쪽 페이드 인디케이터 */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent transition-opacity duration-200 dark:from-[#181b20] ${
            canNext ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`no-scrollbar overflow-x-auto pb-2 ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          <ol
            className="journey-tl"
            style={{
              gridTemplateColumns: `repeat(${items.length + 1}, 185px)`,
            }}
          >
            {items.map((step, idx) => {
              const isDown = idx % 2 === 1;
              const isNext = step.kind === "next";
              const isAward = step.kind === "award";
              const isEdu = step.kind === "edu";

              // 배지 & 도트 색상 규칙: 수상 = 금색, 학력 = 회색, 나머지(대외활동·인턴·연구) = 파란색
              const dotBorder = isAward
                ? "!border-[#d49b24]"
                : isEdu
                  ? "!border-[#9aa5b1] dark:!border-[#6e7784]"
                  : "!border-[#4682A9] dark:!border-[#749BC2]";

              const tagStyle = isAward
                ? "bg-[#fdf3d7] text-[#9a6a00] dark:bg-[#332a14] dark:text-[#f5c85c]"
                : isEdu
                  ? "bg-[#f1f3f6] text-[#52606d] dark:bg-[#232832] dark:text-[#aeb6c2]"
                  : "bg-[#e8f2f8] text-[#2d6285] dark:bg-[#1c2c3d] dark:text-[#91C8E4]";

              return (
                <li
                  key={`${step.when}-${step.title}`}
                  className={`journey-item ${
                    isDown ? "journey-item--down" : "journey-item--up"
                  } ${
                    isNext
                      ? "journey-item--next rounded-[20px] border border-[#4682A9]/40 bg-[#1F2D3A] text-white shadow-[0_20px_42px_-24px_rgba(31,45,58,0.55)] dark:border-[#749BC2]/45 dark:bg-[#101824]"
                      : ""
                  }`}
                  style={{
                    gridColumn: `${idx + 1} / span 2`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className={`journey-dot ${dotBorder}`}
                  />

                  {isNext ? (
                    <>
                      <div className="flex items-center gap-2">
                        <span className="available-glow h-2 w-2 rounded-full bg-[#22c55e]" />
                        <span className="font-mono-code text-[13px] font-bold tracking-wider text-[#91C8E4]">
                          {step.when}
                        </span>
                      </div>
                      <h3 className="mt-0.5 text-[19px] leading-snug font-extrabold tracking-tight text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#c9d3dd]">
                        {step.note}
                      </p>
                      <a
                        href="#contact"
                        className="mt-2.5 inline-flex w-fit items-center gap-1 text-[13.5px] font-bold text-[#91C8E4] transition hover:text-white"
                      >
                        함께 이야기하기
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${tagStyle}`}
                        >
                          {step.tag}
                        </span>
                        <span className="font-mono-code text-[13.5px] font-semibold text-[#7c8790] dark:text-[#8f98a6]">
                          {step.when}
                        </span>
                      </div>
                      <h3 className="mt-1 text-[17.5px] leading-snug font-extrabold tracking-tight text-[#1F2D3A] dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-[14.5px] leading-relaxed text-[#5E6B76] dark:text-[#a3a8ae]">
                        {step.note}
                      </p>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* 하단 가로 진행 바 (2016 → NOW) */}
      <div className="flex items-center gap-3 pt-1">
        <span className="font-mono-code text-[12px] font-bold text-[#7c8790] dark:text-[#8f98a6]">
          2016
        </span>
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#e9eef3] dark:bg-[#262c36]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#749BC2] to-[#4682A9] transition-[width] duration-150"
            style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }}
          />
        </div>
        <span className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
          NOW
        </span>
      </div>
    </div>
  );
}
