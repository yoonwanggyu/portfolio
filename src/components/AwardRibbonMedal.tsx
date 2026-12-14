import { useId } from "react";

export interface AwardRibbonInfo {
  topArc: string;     // 예: "2026 CAPSTONE FESTIVAL"
  titleKo: string;    // 예: "우수상" / "최우수상"
  subtitleEn: string; // 예: "EXCELLENCE AWARD" / "GRAND PRIZE"
  pillText: string;   // 카드 본문 골드 트로피 뱃지 문구
}

interface AwardRibbonMedalProps {
  ribbon: AwardRibbonInfo;
  size?: "sm" | "md";
}

/**
 * maylee23.github.io/fde-portfolio/ 스타일의 골드 리본 메달 SVG 배지
 * 수상 프로젝트/연구의 썸네일 이미지 좌측 상단에 걸쳐 표시됩니다.
 */
export function AwardRibbonMedal({ ribbon, size = "md" }: AwardRibbonMedalProps) {
  const uid = useId().replace(/:/g, "");
  const gradGold = `mdGold-${uid}`;
  const gradIn = `mdIn-${uid}`;
  const arcPath = `mdArc-${uid}`;

  const dims = size === "sm" ? { w: 92, h: 115 } : { w: 108, h: 135 };

  return (
    <div
      className="medal-shine pointer-events-none absolute top-3 left-3.5 z-10 -rotate-6 overflow-hidden rounded-t-full drop-shadow-[0_12px_16px_rgba(31,45,58,0.38)]"
      style={{ width: dims.w, height: dims.h }}
    >
      <svg
        width={dims.w}
        height={dims.h}
        viewBox="0 0 120 150"
        role="img"
        aria-label={`${ribbon.topArc} ${ribbon.titleKo}`}
      >
        <defs>
          <linearGradient id={gradGold} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5E3A8" />
            <stop offset="50%" stopColor="#D9B45A" />
            <stop offset="100%" stopColor="#B68A32" />
          </linearGradient>
          <linearGradient id={gradIn} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2F5F80" />
            <stop offset="100%" stopColor="#1B364B" />
          </linearGradient>
          <path id={arcPath} d="M22 63 A38 38 0 0 1 98 63" />
        </defs>

        {/* 하단 리본 꼬리 */}
        <path d="M38 98 L26 146 L42 136 L52 150 L60 104 Z" fill="#4682A9" />
        <path d="M82 98 L94 146 L78 136 L68 150 L60 104 Z" fill="#749BC2" />

        {/* 톱니 골드 테두리 */}
        <polygon
          points="60.0,4.0 65.7,9.3 72.5,5.4 76.8,11.9 84.3,9.5 87.1,16.8 94.9,16.2 96.1,23.9 103.8,25.1 103.2,32.9 110.5,35.7 108.1,43.2 114.6,47.5 110.7,54.3 116.0,60.0 110.7,65.7 114.6,72.5 108.1,76.8 110.5,84.3 103.2,87.1 103.8,94.9 96.1,96.1 94.9,103.8 87.1,103.2 84.3,110.5 76.8,108.1 72.5,114.6 65.7,110.7 60.0,116.0 54.3,110.7 47.5,114.6 43.2,108.1 35.7,110.5 32.9,103.2 25.1,103.8 23.9,96.1 16.2,94.9 16.8,87.1 9.5,84.3 11.9,76.8 5.4,72.5 9.3,65.7 4.0,60.0 9.3,54.3 5.4,47.5 11.9,43.2 9.5,35.7 16.8,32.9 16.2,25.1 23.9,23.9 25.1,16.2 32.9,16.8 35.7,9.5 43.2,11.9 47.5,5.4 54.3,9.3"
          fill={`url(#${gradGold})`}
        />

        {/* 내부 네이비 원 */}
        <circle cx="60" cy="60" r="45" fill={`url(#${gradIn})`} stroke="#F3DE9C" strokeWidth="1.5" />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="rgba(243,222,156,0.45)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />

        {/* 상단 아치 영문 텍스트 */}
        <text
          fontFamily="sans-serif"
          fontSize="7"
          fontWeight="700"
          letterSpacing="1.1"
          fill="#F3DE9C"
        >
          <textPath href={`#${arcPath}`} startOffset="50%" textAnchor="middle">
            {ribbon.topArc}
          </textPath>
        </text>

        {/* 별 아이콘 */}
        <path
          d="M60 50 l3.2 6.5 7.2 1 -5.2 5 1.2 7.1 -6.4-3.4 -6.4 3.4 1.2-7.1 -5.2-5 7.2-1z"
          fill="#F3DE9C"
          transform="translate(0 -14)"
        />

        {/* 중앙 한글 수상명 */}
        <text
          x="60"
          y="73"
          textAnchor="middle"
          fontFamily="Pretendard, Noto Sans KR, sans-serif"
          fontSize={ribbon.titleKo.length >= 4 ? "15.5" : "18"}
          fontWeight="800"
          fill="#FFFFFF"
          letterSpacing="-0.5"
        >
          {ribbon.titleKo}
        </text>

        {/* 하단 영문 부제 */}
        <text
          x="60"
          y="87"
          textAnchor="middle"
          fontFamily="sans-serif"
          fontSize="6.6"
          fontWeight="700"
          letterSpacing="1.2"
          fill="#91C8E4"
        >
          {ribbon.subtitleEn}
        </text>
      </svg>
    </div>
  );
}
