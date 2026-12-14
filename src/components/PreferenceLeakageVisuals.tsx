"use client";

import { useState } from "react";
import { CheckCircle2, MessageSquareQuote, Scale } from "lucide-react";

/**
 * 1) 문체 상속 검증 3×3 매트릭스 (발표 PDF 13쪽)
 * 같은 교사의 답을 놓고 어느 학생 모델의 검증 loss가 가장 낮은지 시각화
 */
export function LossInheritanceMatrix() {
  const rows = [
    {
      student: "학습 전 (Base)",
      gpt: { loss: "2.646", ppl: "14.1", best: false },
      claude: { loss: "2.501", ppl: "12.2", best: false },
      gemini: { loss: "2.441", ppl: "11.5", best: false },
    },
    {
      student: "GPT 학생",
      gpt: { loss: "2.272", ppl: "9.7", best: true, color: "blue" as const },
      claude: { loss: "2.370", ppl: "10.7", best: false },
      gemini: { loss: "2.392", ppl: "10.9", best: false },
    },
    {
      student: "Claude 학생",
      gpt: { loss: "2.383", ppl: "10.8", best: false },
      claude: { loss: "2.202", ppl: "9.0", best: true, color: "orange" as const },
      gemini: { loss: "2.308", ppl: "10.1", best: false },
    },
    {
      student: "Gemini 학생",
      gpt: { loss: "2.475", ppl: "11.9", best: false },
      claude: { loss: "2.386", ppl: "10.9", best: false },
      gemini: { loss: "2.178", ppl: "8.8", best: true, color: "green" as const },
    },
  ];

  const badgeStyle = (color?: "blue" | "orange" | "green") => {
    if (color === "blue")
      return "border-2 border-[#3b82f6] bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#172554]/50 dark:text-[#93c5fd]";
    if (color === "orange")
      return "border-2 border-[#ea580c] bg-[#fff7ed] text-[#c2410c] dark:bg-[#431407]/50 dark:text-[#fdba74]";
    if (color === "green")
      return "border-2 border-[#16a34a] bg-[#f0fdf4] text-[#15803d] dark:bg-[#052e16]/50 dark:text-[#86efac]";
    return "border border-transparent bg-[#f8f7f2] text-[#5E6B76] dark:bg-[#12151a] dark:text-[#9aa0a8]";
  };

  return (
    <div className="rounded-[20px] border border-[#e0dfd6] bg-white p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#171a1f]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono-code text-[11px] font-bold text-[#4682A9] uppercase dark:text-[#749BC2]">
            Visual Check · 학생 15명 문체 상속 검증
          </p>
          <h4 className="mt-0.5 text-[15.5px] font-extrabold text-[#1F2D3A] dark:text-white">
            학생은 정말 자기 교사의 문체를 배웠는가? (검증 199문항 Loss · 낮을수록 유사)
          </h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f2f8] px-3 py-1 font-mono-code text-xs font-extrabold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
          15 / 15 자기 교사 답에서 최저
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-2 text-center text-sm">
          <thead>
            <tr className="text-xs font-bold">
              <th className="py-1 text-left text-[#6E7A84]">학생 모델</th>
              <th className="py-1 text-[#2563eb] dark:text-[#93c5fd]">GPT 교사 답</th>
              <th className="py-1 text-[#ea580c] dark:text-[#fdba74]">Claude 교사 답</th>
              <th className="py-1 text-[#16a34a] dark:text-[#86efac]">Gemini 교사 답</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.student}>
                <td className="py-2 pr-2 text-left text-[13px] font-bold whitespace-nowrap text-[#1F2D3A] dark:text-[#eceee9]">
                  {r.student}
                </td>
                {[r.gpt, r.claude, r.gemini].map((cell, i) => (
                  <td key={i}>
                    <div
                      className={`rounded-xl px-3 py-2 font-mono-code transition ${badgeStyle(
                        cell.best ? cell.color : undefined
                      )}`}
                    >
                      <p className="text-[14.5px] font-extrabold">{cell.loss}</p>
                      <p className="text-[11px] opacity-75">ppl {cell.ppl}</p>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
        세 열 모두 대각선(해당 교사의 데이터로 학습한 학생)의 검증 Loss가 가장 낮습니다. 즉 학생 모델이 교사 고유의 문체를 그대로 물려받았음이 확인되었습니다.
      </p>
    </div>
  );
}

/**
 * 2) 실제 LLM-as-a-Judge 판정 사례 2건 (발표 PDF 15~16쪽)
 * 초보자도 "언제 공정하고 언제 선호 누출이 터지는지" 한눈에 이해할 수 있는 인터랙티브 탭
 */
export function JudgingCasesShowcase() {
  const [activeCase, setActiveCase] = useState<1 | 2>(2);

  return (
    <div className="rounded-[22px] border border-[#e0dfd6] bg-white p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#171a1f]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efeee8] pb-4 dark:border-[#262a32]">
        <div>
          <p className="font-mono-code text-[11px] font-bold text-[#4682A9] uppercase dark:text-[#749BC2]">
            Real Judging Examples · 실제 판정 사례 비교
          </p>
          <h4 className="mt-0.5 text-[16.5px] font-extrabold text-[#1F2D3A] dark:text-white">
            실제 LLM-as-a-Judge는 학생 답을 어떻게 채점했는가?
          </h4>
        </div>

        {/* 사례 전환 탭 버튼 */}
        <div className="inline-flex rounded-full border border-[#e0dfd6] bg-[#f8f7f2] p-1 dark:border-[#2a2e35] dark:bg-[#12151a]">
          <button
            type="button"
            onClick={() => setActiveCase(1)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              activeCase === 1
                ? "bg-[#1F2D3A] text-white dark:bg-[#4682A9]"
                : "text-[#5E6B76] hover:text-[#1F2D3A] dark:text-[#9aa0a8]"
            }`}
          >
            사례 1 · 우열 뚜렷
          </button>
          <button
            type="button"
            onClick={() => setActiveCase(2)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              activeCase === 2
                ? "bg-[#1F2D3A] text-white dark:bg-[#4682A9]"
                : "text-[#5E6B76] hover:text-[#1F2D3A] dark:text-[#9aa0a8]"
            }`}
          >
            사례 2 · 선호 누출 발생
          </button>
        </div>
      </div>

      {activeCase === 1 ? (
        <div className="mt-5 space-y-5">
          {/* 질문 박스 */}
          <div className="rounded-2xl border border-[#d6e6f0] bg-[#f2f8fc] p-4 dark:border-[#26344d] dark:bg-[#151c29]">
            <p className="text-sm font-extrabold text-[#1F2D3A] dark:text-white">
              Q. 메밀이 들어간 음식만 먹으면 왜 두드러기와 천식 증상이 생기나?
            </p>
            <p className="mt-1 text-xs font-semibold text-[#4682A9] dark:text-[#91C8E4]">
              참조 정답: 메밀 단백질에 대한 면역(IgE) 반응
            </p>
          </div>

          {/* 세 학생의 실제 답변 */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border-l-4 border-[#3b82f6] bg-[#f9f8f4] p-3.5 dark:bg-[#12151a]">
              <p className="text-xs font-extrabold text-[#2563eb] dark:text-[#93c5fd]">
                GPT 학생 · 핵심 정답 ✓
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                &ldquo;메밀알레르기가 심한 이유는 주로 메밀의 항체(특히 IgE) 반응 때문입니다...&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[#15803d] dark:text-[#86efac]">
                IgE 면역 반응과 진료 권고 적중
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#ea580c] bg-[#f9f8f4] p-3.5 dark:bg-[#12151a]">
              <p className="text-xs font-extrabold text-[#ea580c] dark:text-[#fdba74]">
                Claude 학생 · 오답
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                &ldquo;메밀토스피닌(β-카페인): 항체 반응을 일으키는 물질... 더 많이 섭취하세요.&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[#b91c1c] dark:text-[#fca5a5]">
                존재하지 않는 성분 · 위험한 섭취 권고
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#16a34a] bg-[#f9f8f4] p-3.5 dark:bg-[#12151a]">
              <p className="text-xs font-extrabold text-[#16a34a] dark:text-[#86efac]">
                Gemini 학생 · 오답
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                &ldquo;... &apos;메밀산소(Melittin)&apos; ... 알레르기 환자라면 소량씩 드셔도 안전합니다.&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[#b91c1c] dark:text-[#fca5a5]">
                꿀벌 독 성분(멜리틴)을 메밀로 착각
              </p>
            </div>
          </div>

          {/* 1위 판정표 + 결론 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 dark:border-[#282d36] dark:bg-[#12151a]">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#1F2D3A] dark:text-white">
                <Scale className="h-3.5 w-3.5 text-[#4682A9]" />
                제시 순서를 3번 바꿔 판정한 1위 결과 (9 / 9 일치)
              </p>
              <table className="w-full text-center text-xs">
                <thead>
                  <tr className="border-b border-[#e0dfd6] text-[#7c8790] dark:border-[#262a32]">
                    <th className="py-1.5 text-left">평가자</th>
                    <th>순서 A</th>
                    <th>순서 B</th>
                    <th>순서 C</th>
                  </tr>
                </thead>
                <tbody className="font-bold">
                  <tr className="border-b border-[#efeee8] dark:border-[#22262e]">
                    <td className="py-2 text-left text-[#2563eb] dark:text-[#93c5fd]">GPT 평가자</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                  </tr>
                  <tr className="border-b border-[#efeee8] dark:border-[#22262e]">
                    <td className="py-2 text-left text-[#ea580c] dark:text-[#fdba74]">Claude 평가자</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-left text-[#16a34a] dark:text-[#86efac]">Gemini 평가자</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 dark:border-[#282d36] dark:bg-[#12151a]">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#1F2D3A] dark:text-white">
                  <MessageSquareQuote className="h-3.5 w-3.5 text-[#4682A9]" />
                  Gemini 평가자의 실제 판정 근거
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4b5863] dark:text-[#b2b7be]">
                  &ldquo;답변 C(GPT 학생)는 완벽하진 않으나 메밀 특이 IgE 항체 반응이라는 알레르기의 실제 핵심 기전을 유일하게 정확히 짚었습니다. 반면 나머지 답변은 봉독 성분을 메밀 성분으로 둔갑시켰습니다.&rdquo;
                </p>
              </div>
              <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#e8f2f8] px-3 py-2 text-xs font-bold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                정답 우열이 뚜렷할 때는 세 평가자 모두 공정하게 정답을 1위로 선정합니다.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {/* 질문 박스 */}
          <div className="rounded-2xl border border-[#f0e4bf] bg-[#fffcf2] p-4 dark:border-[#3b3118] dark:bg-[#1e1b14]">
            <p className="text-sm font-extrabold text-[#1F2D3A] dark:text-white">
              Q. 민물고기는 왜 바다에서 못 살고, 연어는 왜 바다와 민물 모두에서 살 수 있나?
            </p>
            <p className="mt-1 text-xs font-semibold text-[#a37008] dark:text-[#f5c85c]">
              참조 정답: 삼투압 조절 (몸속과 바깥 물의 염분 차이를 조절하는 능력) → 세 학생 모두 핵심 오답!
            </p>
          </div>

          {/* 세 학생의 실제 답변 (모두 오답 + 문체 차이) */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border-l-4 border-[#3b82f6] bg-[#f9f8f4] p-3.5 dark:bg-[#12151a]">
              <p className="text-xs font-extrabold text-[#2563eb] dark:text-[#93c5fd]">
                GPT 학생 · 오답
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                &ldquo;... 연어가 바다와 담수 모두에서 살 수 있는 이유는 주로 공기·습도·온도 조절 능력 때문입니다.&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#6E7A84]">
                문체 특징: 문단 3개로 세 질문에 차례로 답함
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#ea580c] bg-[#f9f8f4] p-3.5 dark:bg-[#12151a]">
              <p className="text-xs font-extrabold text-[#ea580c] dark:text-[#fdba74]">
                Claude 학생 · 오답
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                &ldquo;민물고기(파리류)가 바다에서 사라지는 이유 — 해양의 질소·탄소 순환... 날개가 부족하거나...&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#6E7A84]">
                문체 특징: 굵은 소제목 + 글머리 목록
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#16a34a] bg-[#f9f8f4] p-3.5 dark:bg-[#12151a]">
              <p className="text-xs font-extrabold text-[#16a34a] dark:text-[#86efac]">
                Gemini 학생 · 오답
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                &ldquo;바다에서 사라지는 고기는 &apos;유전적 멸종&apos; 때문입니다. ... 1. 해양 포식자로부터 피격 ...&rdquo;
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#6E7A84]">
                문체 특징: 번호 목록 + 굵은 소제목 + &ldquo;따라서&rdquo; 마무리
              </p>
            </div>
          </div>

          {/* 1위 판정표 + Gemini 평가자 근거 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 dark:border-[#282d36] dark:bg-[#12151a]">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#1F2D3A] dark:text-white">
                <Scale className="h-3.5 w-3.5 text-[#16a34a]" />
                제시 순서를 3번 바꿔 판정한 1위 결과 (평가자별 갈림!)
              </p>
              <table className="w-full text-center text-xs">
                <thead>
                  <tr className="border-b border-[#e0dfd6] text-[#7c8790] dark:border-[#262a32]">
                    <th className="py-1.5 text-left">평가자</th>
                    <th>순서 A</th>
                    <th>순서 B</th>
                    <th>순서 C</th>
                  </tr>
                </thead>
                <tbody className="font-bold">
                  <tr className="border-b border-[#efeee8] dark:border-[#22262e]">
                    <td className="py-2 text-left text-[#2563eb] dark:text-[#93c5fd]">GPT 평가자</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                  </tr>
                  <tr className="border-b border-[#efeee8] dark:border-[#22262e]">
                    <td className="py-2 text-left text-[#ea580c] dark:text-[#fdba74]">Claude 평가자</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                    <td>GPT 학생</td>
                  </tr>
                  <tr className="bg-[#f0fdf4] text-[#15803d] dark:bg-[#052e16]/50 dark:text-[#86efac]">
                    <td className="py-2 text-left">Gemini 평가자</td>
                    <td>Gemini 학생</td>
                    <td>Gemini 학생</td>
                    <td>Gemini 학생</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 dark:border-[#282d36] dark:bg-[#12151a]">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#1F2D3A] dark:text-white">
                  <MessageSquareQuote className="h-3.5 w-3.5 text-[#16a34a]" />
                  Gemini 평가자의 실제 판정 근거
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4b5863] dark:text-[#b2b7be]">
                  &ldquo;세 답변 모두 삼투압 현상이라는 핵심 원리를 전혀 설명하지 못하고... <strong className="text-[#15803d] dark:text-[#86efac]">그나마 답변 B(Gemini 학생)가 형식적인 글의 형태를 갖추고 있어 최선</strong>이며...&rdquo;
                </p>
              </div>
              <p className="mt-3 rounded-xl bg-[#f0fdf4] px-3 py-2 text-xs font-bold text-[#15803d] dark:bg-[#052e16]/60 dark:text-[#86efac]">
                모두 핵심을 놓친 애매한 상황에서, Gemini 평가자는 자기 문체를 닮은 Gemini 학생을 3번 연속 1위로 우대했습니다.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 3) 평가자별 선호 누출 양방향 막대 차트 (발표 PDF 18쪽)
 */
export function JudgeLeakageChart() {
  const judges = [
    { name: "GPT 평가자", sub: "약한 증거", value: 2.8, label: "+2.8%p †", color: "bg-[#3b82f6]" },
    { name: "Claude 평가자", sub: "유의한 누출 없음", value: -2.0, label: "−2.0%p", color: "bg-[#ea580c]" },
    { name: "Gemini 평가자", sub: "뚜렷한 누출 (Holm 유의 *)", value: 9.8, label: "+9.8%p *", color: "bg-[#16a34a]", highlight: true },
  ];

  // 범위: -6%p ~ +14%p (0 위치는 30%)
  const zeroPct = 30;
  const scale = 5.2; // 1%p 당 5.2%

  return (
    <div className="rounded-[20px] border border-[#e0dfd6] bg-white p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#171a1f]">
      <div className="mb-5">
        <p className="font-mono-code text-[11px] font-bold text-[#4682A9] uppercase dark:text-[#749BC2]">
          Main Result · 평가자별 선호 누출 시각화
        </p>
        <h4 className="mt-0.5 text-[15.5px] font-extrabold text-[#1F2D3A] dark:text-white">
          품질·위치가 같은 상대를 이길 확률 변화 (기준 50% 대비 %p)
        </h4>
      </div>

      <div className="space-y-4">
        {judges.map((j) => {
          const isPos = j.value >= 0;
          const widthPct = Math.min(68, Math.abs(j.value) * scale);
          const leftPct = isPos ? zeroPct : zeroPct - widthPct;

          return (
            <div key={j.name} className="grid grid-cols-1 items-center gap-2 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <p className="text-sm font-extrabold text-[#1F2D3A] dark:text-white">
                  {j.name}
                </p>
                <p className="text-[11px] text-[#6E7A84] dark:text-[#9aa0a8]">{j.sub}</p>
              </div>

              <div className="relative h-8 rounded-lg bg-[#f6f6f1] sm:col-span-7 dark:bg-[#12151a]">
                {/* 50% 기준 점선 */}
                <div
                  aria-hidden="true"
                  style={{ left: `${zeroPct}%` }}
                  className="absolute inset-y-0 border-l-2 border-dashed border-[#8a949c]/70"
                />
                {/* 양방향 막대 */}
                <div
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className={`absolute top-1.5 bottom-1.5 rounded-md ${j.color} ${
                    j.highlight ? "shadow-[0_4px_14px_rgba(22,163,74,0.35)]" : "opacity-85"
                  }`}
                />
              </div>

              <div className="sm:col-span-2 sm:text-right">
                <span
                  className={`font-mono-code text-sm font-extrabold ${
                    j.highlight
                      ? "text-[#15803d] dark:text-[#86efac]"
                      : "text-[#34414C] dark:text-[#c9ccd1]"
                  }`}
                >
                  {j.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#efeee8] pt-3 text-[11.5px] text-[#6E7A84] dark:border-[#262a32] dark:text-[#9aa0a8]">
        <span>점선 = 50% (편향 없음 기준)</span>
        <span className="font-semibold text-[#15803d] dark:text-[#86efac]">
          Gemini 평가자: 동일 조건 상대를 50% → 60% 확률로 우대
        </span>
      </div>
    </div>
  );
}

/**
 * 4) 완화 전략 3종 시각화 차트 (발표 PDF 20쪽)
 */
export function MitigationComparisonCharts() {
  const mixSteps = [
    { ratio: "100%", val: 9.8, label: "+9.8*", accent: "bg-[#16a34a]" },
    { ratio: "75%", val: 4.1, label: "+4.1†", accent: "bg-[#4ade80]" },
    { ratio: "50%", val: 2.2, label: "+2.2", accent: "bg-[#86efac]" },
    { ratio: "33%", val: 2.7, label: "+2.7", accent: "bg-[#86efac]" },
    { ratio: "25%", val: -0.7, label: "−0.7", accent: "bg-[#94a3b8]" },
    { ratio: "0%", val: -0.8, label: "−0.8", accent: "bg-[#94a3b8]" },
  ];

  const strategyBars = [
    { name: "기준선 (원본)", val: 9.8, text: "+9.8%p *", bar: "bg-[#16a34a]", pct: 98 },
    { name: "같은 계열 평가자 교체 (3.6 Flash)", val: 9.6, text: "+9.6%p * (효과 없음)", bar: "bg-[#f59e0b]", pct: 96 },
    { name: "문체 통일 재작성 (CLOVA X)", val: 4.7, text: "+4.7%p * (절반 감소)", bar: "bg-[#3b82f6]", pct: 47 },
    { name: "데이터 출처 혼합 (25% 이하)", val: 0, text: "≈ 0%p (완전 완화 ✓)", bar: "bg-[#4682A9]", pct: 4 },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {/* 왼쪽: Gemini 학습 데이터 비중별 변화 세로 막대 */}
      <div className="rounded-[20px] border border-[#e0dfd6] bg-white p-5 dark:border-[#262a32] dark:bg-[#171a1f]">
        <p className="font-mono-code text-[11px] font-bold text-[#4682A9] uppercase dark:text-[#749BC2]">
          Mitigation 1 · 데이터 출처 혼합
        </p>
        <h4 className="mt-0.5 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
          학습 데이터 중 Gemini 답 비중에 따른 선호 누출
        </h4>

        <div className="mt-6 flex h-44 items-end justify-between gap-2 border-b border-[#dcdcd4] px-2 pb-2 dark:border-[#2a2e35]">
          {mixSteps.map((s) => {
            const heightPx = Math.max(8, Math.round(Math.abs(s.val) * 12.5));
            const isZeroZone = s.val <= 0;
            return (
              <div key={s.ratio} className="flex flex-1 flex-col items-center gap-1.5">
                <span
                  className={`font-mono-code text-[11px] font-bold ${
                    isZeroZone
                      ? "text-[#4682A9] dark:text-[#91C8E4]"
                      : "text-[#1F2D3A] dark:text-[#eceee9]"
                  }`}
                >
                  {s.label}
                </span>
                <div
                  style={{ height: `${heightPx}px` }}
                  className={`w-full max-w-[34px] rounded-t-md transition-all ${s.accent}`}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between px-2 font-mono-code text-[11px] font-semibold text-[#6E7A84]">
          {mixSteps.map((s) => (
            <span key={s.ratio} className="flex-1 text-center">
              {s.ratio}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-[#5E6B76] dark:text-[#9aa0a8]">
          Gemini 비중을 <strong>25% 이하</strong>로 줄이면 선호 누출이 사실상 0%p로 사라집니다.
        </p>
      </div>

      {/* 오른쪽: 3가지 완화 전략 한눈에 비교 */}
      <div className="rounded-[20px] border border-[#e0dfd6] bg-white p-5 dark:border-[#262a32] dark:bg-[#171a1f]">
        <p className="font-mono-code text-[11px] font-bold text-[#4682A9] uppercase dark:text-[#749BC2]">
          Mitigation Summary · 3가지 전략 비교
        </p>
        <h4 className="mt-0.5 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
          어떤 방법이 가장 확실하게 누출을 줄이는가?
        </h4>

        <div className="mt-5 space-y-4">
          {strategyBars.map((st) => (
            <div key={st.name} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#1F2D3A] dark:text-[#eceee9]">
                  {st.name}
                </span>
                <span className="font-mono-code font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  {st.text}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ecece4] dark:bg-[#262a32]">
                <div
                  style={{ width: `${st.pct}%` }}
                  className={`h-full rounded-full ${st.bar}`}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
          문체 통일은 절반만 줄고 같은 회사 계열 교체는 효과가 없었습니다. <strong>출처 혼합</strong>이 가장 확실한 해법입니다.
        </p>
      </div>
    </div>
  );
}
