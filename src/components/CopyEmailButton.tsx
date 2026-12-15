"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmailButton({
  email,
  compact = false,
}: {
  email: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한 불가 시 무시
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? "이메일 주소 복사됨" : "이메일 주소 복사"}
        aria-label={copied ? "이메일 주소 복사됨" : "이메일 주소 복사"}
        className="inline-flex h-[46px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#2a313c] bg-[#171b22] px-3 text-[13px] font-semibold text-[#a8b2be] transition hover:-translate-y-0.5 hover:border-[#749BC2] hover:text-white"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-emerald-400">복사됨</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>복사</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2d313a] bg-[#1a1d24] px-5 py-3 text-sm font-semibold text-[#eceee9] transition hover:-translate-y-0.5 hover:border-[#8aa4ff]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          복사됨
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          이메일 복사
        </>
      )}
    </button>
  );
}
