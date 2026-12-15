"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

const POSTER_THEMES = [
  {
    paperLight: "#E3F1F8",
    markLight: "#91C8E4",
    rot: "-2deg",
    tapeRot: "-4deg",
  },
  {
    paperLight: "#E4ECF4",
    markLight: "#B4CBE2",
    rot: "1.6deg",
    tapeRot: "3deg",
  },
  {
    paperLight: "#DCE7F0",
    markLight: "#A3C0D6",
    rot: "-1.2deg",
    tapeRot: "-2deg",
  },
];

export function PrinciplesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="principles"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-[#dde4ec] bg-[#EDF2F6] py-24 sm:py-32 dark:border-[#232730] dark:bg-[#131820]"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* 섹션 헤더: // Engineering Principles + How I build AI */}
        <div className="mb-14 flex flex-col gap-2.5 sm:mb-16">
          <p className="font-mono-code text-[17px] font-bold text-[#4682A9] dark:text-[#8aa4ff]">
            {profile.principlesLabel}
          </p>
          <h2 className="font-serif-display text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-[#1F2D3A] sm:text-[50px] dark:text-white">
            {profile.principlesTitle}
          </h2>
          <p className="mt-1 max-w-2xl text-[17.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
            {profile.principlesSubtitle}
          </p>
        </div>

        {/* 가로 3개 포스터(메모지 + 마스킹 테이프) 카드 */}
        <div className="grid grid-cols-1 gap-8 pt-3 md:grid-cols-3 md:gap-6 lg:gap-8">
          {profile.engineeringPrinciples.map((principle, idx) => {
            const theme = POSTER_THEMES[idx % POSTER_THEMES.length];
            const cardDelay = `${idx * 0.14}s`;
            const tapeDelay = `${idx * 0.14 + 0.85}s`;

            return (
              <article
                key={principle.en}
                style={
                  {
                    "--r": theme.rot,
                    backgroundColor: theme.paperLight,
                    animationDelay: cardDelay,
                  } as React.CSSProperties
                }
                className={`memo-poster relative flex min-h-[330px] flex-col rounded-[6px_6px_20px_6px] px-6 pt-9 pb-7 dark:!bg-[#19222d] dark:ring-1 dark:ring-[#2a3846] ${
                  inView ? "poster-in" : "poster-pre"
                }`}
              >
                {/* 상단 중앙 마스킹 테이프 */}
                <span
                  aria-hidden="true"
                  style={
                    {
                      "--t": theme.tapeRot,
                      transform: `rotate(${theme.tapeRot})`,
                      animationDelay: tapeDelay,
                      background: "rgba(214, 196, 158, 0.74)",
                      border: "1px solid rgba(120, 95, 55, 0.14)",
                      boxShadow: "0 2px 4px rgba(60, 45, 25, 0.12)",
                    } as React.CSSProperties
                  }
                  className={`pointer-events-none absolute -top-3.5 left-1/2 -ml-12 h-7 w-24 ${
                    inView ? "tape-in" : "tape-pre"
                  }`}
                />

                {/* 영문 원칙 라벨 */}
                <p className="font-mono-code text-[15px] font-bold tracking-tight text-[#6b7d8b] dark:text-[#8aa4ff]">
                  0{idx + 1} · {principle.en}
                </p>

                {/* 한글 제목 + 형광펜 하이라이트 밑줄 */}
                <h3 className="mt-2 mb-5 text-[24px] leading-[1.3] font-extrabold tracking-[-0.02em] text-[#1F2D3A] dark:text-white">
                  <span
                    className="box-decoration-clone px-0.5 dark:hidden"
                    style={{
                      background: `linear-gradient(transparent 56%, ${theme.markLight} 56%)`,
                    }}
                  >
                    {principle.title}
                  </span>
                  <span
                    className="hidden box-decoration-clone px-0.5 dark:inline"
                    style={{
                      background:
                        "linear-gradient(transparent 58%, rgba(70, 130, 169, 0.45) 58%)",
                    }}
                  >
                    {principle.title}
                  </span>
                </h3>

                {/* 체크 표시 3줄 */}
                <ul className="mt-auto space-y-3">
                  {principle.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-[16.5px] leading-[1.65] font-medium text-[#2c3944] dark:text-[#d0d7de]"
                    >
                      <svg
                        aria-hidden="true"
                        width="17"
                        height="24"
                        viewBox="0 0 18 28"
                        fill="none"
                        stroke="#4682A9"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 shrink-0 dark:stroke-[#749BC2]"
                      >
                        <path d="M2 15l4.5 4.5L16 9" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
