"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

interface HeroSectionProps {
  profileImage: string | null;
}

export function HeroSection({ profileImage }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [swayPaused, setSwayPaused] = useState(false);

  const handleBadgeMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setSwayPaused(true);
    setTilt({
      rx: Number((-y * 14).toFixed(2)),
      ry: Number((x * 16).toFixed(2)),
    });
  };

  const handleBadgeLeave = () => {
    setSwayPaused(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-74px)] flex-col justify-between bg-[#F6F4EB] px-5 pt-6 pb-8 sm:px-8 dark:bg-[#0f1114]"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-wrap items-center gap-10 py-6 lg:gap-12">
        {/* 왼쪽 컬럼: Available 뱃지 + 인사말 + 요청 핵심 문장 + CTA 2버튼 */}
        <div className="min-w-0 flex-[999_1_500px] space-y-5">
          {/* Available 점선 필 뱃지 + 초록빛 글로우 */}
          <div className="fu inline-flex h-[40px] items-center gap-2.5 rounded-full border border-dotted border-[#DCEBF3] bg-white px-[18px] shadow-[0_2px_10px_-6px_rgba(31,45,58,0.18)] dark:border-[#2a3846] dark:bg-[#171a1f]">
            <span className="available-glow h-[11px] w-[11px] shrink-0 rounded-full bg-[#22c55e]" />
            <span className="text-[17px] font-bold text-[#1F2D3A] dark:text-[#eceee9]">
              {profile.availabilityText}
            </span>
          </div>

          {/* 대형 인사말 타이틀 */}
          <div className="fu fu-d1 space-y-2">
            <h1 className="text-[44px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#1F2D3A] sm:text-[58px] lg:text-[66px] dark:text-white">
              <span>{profile.heroGreetingPrefix} </span>
              <span className="text-[#4682A9] dark:text-[#749BC2]">
                {profile.nameKo}
              </span>
              <span> {profile.heroGreetingSuffix}</span>
            </h1>
            <p className="text-[22px] font-semibold tracking-[-0.01em] text-[#86929B] sm:text-[27px] dark:text-[#9aa0a8]">
              {profile.heroRoleSubtitle}
            </p>
          </div>

          {/* 핵심 첫 문장 (형광펜 하이라이트) + 이어지는 문장 */}
          <p className="fu fu-d2 max-w-[40em] text-[19.5px] leading-[1.78] text-[#34414C] sm:text-[21px] dark:text-[#c9ccd1]">
            <strong className="highlight-mark font-extrabold text-[#1F2D3A] dark:text-white">
              {profile.heroHighlightSentence}
            </strong>{" "}
            {profile.heroLeadParagraph}
          </p>

          {/* 둥근 CTA 버튼 2개 */}
          <div className="fu fu-d3 flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex min-h-[54px] items-center rounded-full bg-[#4682A9] px-7 text-[17px] font-bold text-white shadow-[0_10px_24px_-12px_rgba(70,130,169,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#3a7094] dark:bg-[#2f5bff] dark:hover:bg-[#254be0]"
            >
              프로젝트 보기
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[54px] items-center rounded-full border-[1.5px] border-[#1F2D3A] px-7 text-[17px] font-bold text-[#1F2D3A] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1F2D3A] hover:text-white dark:border-[#eceee9] dark:text-[#eceee9] dark:hover:bg-[#eceee9] dark:hover:text-[#0f1114]"
            >
              함께 이야기하기
            </a>
          </div>
        </div>

        {/* 오른쪽 컬럼: 목걸이 사원증(Lanyard ID Badge) — 3D 틸트 + 진자 모션 */}
        <div
          onMouseMove={handleBadgeMove}
          onMouseLeave={handleBadgeLeave}
          className="fu fu-d4 flex min-w-0 flex-[1_1_320px] justify-center lg:-mt-10"
        >
          <div
            className={`lanyard-swing flex w-[308px] flex-col items-center ${
              swayPaused ? "paused" : ""
            }`}
          >
            {/* V자 패브릭 목걸이 스트랩 */}
            <div aria-hidden="true" className="relative h-[68px] w-[170px] shrink-0">
              <div
                className="absolute bottom-[6px] left-1/2 -ml-[12px] h-[96px] w-[24px] origin-bottom -rotate-[15deg] overflow-hidden rounded-[3px] shadow-[0_2px_6px_rgba(31,45,58,0.25)]"
                style={{
                  backgroundColor: "#355F80",
                  backgroundImage:
                    "linear-gradient(90deg, rgba(0,0,0,.28) 0, rgba(0,0,0,0) 3px, rgba(255,255,255,.16) 6px, rgba(255,255,255,0) 10px, rgba(0,0,0,0) 19px, rgba(0,0,0,.3) 100%), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0, rgba(255,255,255,.06) 1px, transparent 1px, transparent 3px)",
                }}
              >
                <span className="absolute inset-y-0 right-[2px] left-[2px] border-x border-dashed border-white/30" />
              </div>

              <div
                className="absolute bottom-[6px] left-1/2 -ml-[12px] h-[96px] w-[24px] origin-bottom rotate-[15deg] overflow-hidden rounded-[3px] shadow-[0_2px_6px_rgba(31,45,58,0.25)]"
                style={{
                  backgroundColor: "#355F80",
                  backgroundImage:
                    "linear-gradient(90deg, rgba(0,0,0,.28) 0, rgba(0,0,0,0) 3px, rgba(255,255,255,.16) 6px, rgba(255,255,255,0) 10px, rgba(0,0,0,0) 19px, rgba(0,0,0,.3) 100%), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0, rgba(255,255,255,.06) 1px, transparent 1px, transparent 3px)",
                }}
              >
                <span className="absolute inset-y-0 right-[2px] left-[2px] border-x border-dashed border-white/30" />
              </div>

              {/* 금속 결합 버클 */}
              <div
                className="absolute bottom-0 left-1/2 -ml-[17px] h-[20px] w-[34px] rounded-[5px] border border-[#7b828d] shadow-[0_2px_4px_rgba(31,45,58,0.3),inset_0_1px_0_rgba(255,255,255,0.8)]"
                style={{
                  background:
                    "linear-gradient(180deg, #f3f5f8 0%, #c3c9d2 45%, #8d949f 100%)",
                }}
              />
            </div>

            {/* 메탈 고리 클립 SVG */}
            <svg
              aria-hidden="true"
              width="34"
              height="56"
              viewBox="0 0 34 60"
              className="-mt-[2px] block shrink-0"
            >
              <defs>
                <linearGradient id="lyMetal" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#868d98" />
                  <stop offset=".45" stopColor="#f5f7f9" />
                  <stop offset="1" stopColor="#848b96" />
                </linearGradient>
              </defs>
              <rect
                x="12.5"
                y="0"
                width="9"
                height="7"
                rx="2"
                fill="url(#lyMetal)"
                stroke="#7b828d"
                strokeWidth=".8"
              />
              <rect x="15.5" y="6.5" width="3" height="5" fill="#9aa1ab" />
              <path
                d="M17 12 C8 14 6.5 29 9 37 C11.5 45 22.5 45 25 37 C27.5 29 26 14 17 12 Z"
                fill="none"
                stroke="url(#lyMetal)"
                strokeWidth="4.5"
              />
              <path
                d="M11.2 21 L11.2 33"
                stroke="#5f6670"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <rect
                x="21.5"
                y="17"
                width="5.5"
                height="4"
                rx="1.2"
                fill="url(#lyMetal)"
                stroke="#7b828d"
                strokeWidth=".6"
              />
              <circle
                cx="17"
                cy="51"
                r="6.5"
                fill="none"
                stroke="url(#lyMetal)"
                strokeWidth="3"
              />
            </svg>

            {/* 사원증 본체 카드 (3D 틸트) */}
            <div
              className="lanyard-tilt -mt-[10px] flex w-full flex-col gap-3.5 rounded-[26px] bg-white p-[14px_14px_18px] shadow-[0_30px_60px_-24px_rgba(31,45,58,0.35),0_0_0_1px_#E6EAE4] dark:bg-[#171a1f] dark:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75),0_0_0_1px_#2a2e35]"
              style={
                {
                  "--rx": `${tilt.rx}deg`,
                  "--ry": `${tilt.ry}deg`,
                } as React.CSSProperties
              }
            >
              {/* 상단 슬롯 구멍 */}
              <div className="flex justify-center">
                <span className="h-[9px] w-[54px] rounded-full bg-[#E6EAE4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)] dark:bg-[#2a2e35]" />
              </div>

              {/* 프로필 사진 */}
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[18px] bg-[#dcdcdc] dark:bg-[#232730]">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={`${profile.nameKo} 프로필 사진`}
                    className="h-full w-full object-cover object-[50%_14%]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-zinc-500">
                    {profile.nameKo}
                  </div>
                )}
              </div>

              {/* 이름 & 영문 직무 */}
              <div className="px-1.5">
                <p className="text-[27px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#1F2D3A] dark:text-white">
                  {profile.nameKo}
                </p>
                <p className="mt-0.5 text-[15px] text-[#5E6B76] dark:text-[#9aa0a8]">
                  {profile.nameEn} · {profile.role}
                </p>
              </div>

              {/* 2칸 정보 박스 */}
              <div className="grid grid-cols-2 gap-2 px-1.5">
                <div className="rounded-[12px] bg-[#ECEFE9] px-2.5 py-2 dark:bg-[#22262e]">
                  <p className="text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">
                    {profile.idBadge.affiliationLabel}
                  </p>
                  <p className="mt-0.5 text-[14px] font-bold text-[#1F2D3A] dark:text-[#eceee9]">
                    {profile.idBadge.affiliationValue}
                  </p>
                </div>
                <div className="rounded-[12px] bg-[#ECEFE9] px-2.5 py-2 dark:bg-[#22262e]">
                  <p className="text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">
                    {profile.idBadge.focusLabel}
                  </p>
                  <p className="mt-0.5 text-[14px] font-bold text-[#1F2D3A] dark:text-[#eceee9]">
                    {profile.idBadge.focusValue}
                  </p>
                </div>
              </div>

              {/* 하단 ID 코드 + 바코드 */}
              <div className="flex items-center justify-between border-t border-dashed border-[#D6DBD3] px-1.5 pt-3 dark:border-[#2d313a]">
                <span className="font-mono-code text-[14px] font-bold text-[#4682A9] dark:text-[#8aa4ff]">
                  {profile.idBadge.idCode}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[22px] w-[96px] opacity-85 dark:invert"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg, #1F2D3A 0 2px, transparent 2px 4px, #1F2D3A 4px 5px, transparent 5px 8px, #1F2D3A 8px 11px, transparent 11px 13px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 중앙 마우스 스크롤 유도 큐 (maylee23 스타일) */}
      <div className="flex justify-center pt-2">
        <a
          href="#principles"
          aria-label="아래로 스크롤해서 더 보기"
          className="group inline-flex flex-col items-center gap-1.5 rounded-2xl px-4 py-1 text-[#6E7A84] transition hover:text-[#4682A9] dark:text-[#9aa0a8] dark:hover:text-[#8aa4ff]"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="36"
            viewBox="0 0 26 40"
            fill="none"
          >
            <rect
              x="1.5"
              y="1.5"
              width="23"
              height="37"
              rx="11.5"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle className="cue-dot" cx="13" cy="11" r="3" fill="#4682A9" />
          </svg>
          <span className="font-mono-code text-[11px] font-semibold tracking-[0.2em] uppercase">
            Scroll
          </span>
          <svg
            className="cue-ch"
            aria-hidden="true"
            width="15"
            height="9"
            viewBox="0 0 16 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 2l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
