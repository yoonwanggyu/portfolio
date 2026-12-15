import React from "react";
import { ExternalLink } from "lucide-react";

/**
 * 텍스트 안의 [라벨](https://...) 패턴을 클릭 가능한 인라인 참고 문헌 링크로 렌더링합니다.
 */
function renderWithLinks(segment: string, keyPrefix: string): React.ReactNode[] {
  if (!segment.includes("](")) {
    return [segment];
  }

  const nodes: React.ReactNode[] = [];
  const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(segment.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    nodes.push(
      <a
        key={`${keyPrefix}-lnk-${match.index}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-baseline gap-0.5 font-semibold text-[#4682A9] underline decoration-[#4682A9]/45 underline-offset-4 transition hover:text-[#2d6285] hover:decoration-[#2d6285] dark:text-[#91C8E4] dark:decoration-[#91C8E4]/45 dark:hover:text-[#bfe3f7]"
      >
        <span>{label}</span>
        <ExternalLink className="inline h-3 w-3 shrink-0 translate-y-[1px] opacity-75" />
      </a>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < segment.length) {
    nodes.push(segment.slice(lastIndex));
  }

  return nodes;
}

/**
 * 문장 안의 ==강조할 문구== 패턴은 스카이블루 형광펜 하이라이트(.highlight-mark)로,
 * [참고 논문](https://...) 패턴은 클릭 가능한 외부 참고 링크로 함께 렌더링합니다.
 */
export function HighlightText({ text }: { text: string }) {
  if (!text.includes("==") && !text.includes("](")) {
    return <>{text}</>;
  }

  const parts: React.ReactNode[] = [];
  const markRegex = /==([^=]+)==/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = markRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(...renderWithLinks(text.slice(lastIndex, match.index), `t-${lastIndex}`));
    }
    parts.push(
      <mark
        key={`m-${match.index}`}
        className="highlight-mark box-decoration-clone font-bold text-[#1F2D3A] dark:text-white"
      >
        {renderWithLinks(match[1], `m-${match.index}`)}
      </mark>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(...renderWithLinks(text.slice(lastIndex), `tail-${lastIndex}`));
  }

  return <>{parts}</>;
}
