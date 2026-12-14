"use client";

import katex from "katex";
import { ExternalLink } from "lucide-react";

/**
 * 글 안의 [텍스트](https://...) 패턴을 클릭 가능한 외부 링크로 렌더링합니다.
 * 예: "[Parametric RAG (Su et al., SIGIR 2025)](https://arxiv.org/abs/2501.15915)"
 */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    parts.push(
      <a
        key={`${match.index}-${href}`}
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

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

/**
 * LaTeX 수식을 KaTeX로 실제 논문 수식처럼 렌더링합니다.
 */
export function MathFormula({ latex }: { latex: string }) {
  const html = katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
    strict: false,
  });

  return (
    <div
      className="overflow-x-auto py-1 text-[16px] text-[#1F2D3A] dark:text-white"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
