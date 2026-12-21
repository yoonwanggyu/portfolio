"use client";

import {
  ArrowDown,
  ArrowRight,
  GitBranch,
  Image as ImageIcon,
  Presentation,
  ShieldCheck,
} from "lucide-react";

/**
 * 기존 포트폴리오 PDF와 인수인계서의 핵심 그림/차트/플로우를
 * 보안 정보 없이 웹 가독성에 맞게 정제하여 시각화하는 컴포넌트입니다.
 */
export function TroubleshootingVisual({ visualId }: { visualId?: string }) {
  if (!visualId) return null;

  switch (visualId) {
    /* ================================================================
       PTKOREA 01: 가상 PPT 슬라이드(원본) -> 화살표 -> Markdown + 메타데이터 변환
    ================================================================ */
    case "ptkorea-preprocessing":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 원본 PPT 슬라이드(표·그림) → 검색용 Markdown &amp; 메타데이터 변환 예시
          </p>

          <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-12">
            {/* 왼쪽: 가상 PPT 슬라이드 목업 */}
            <div className="flex flex-col justify-between rounded-xl border border-[#dcdcd4] bg-white p-4 shadow-sm lg:col-span-5 dark:border-[#2a2e35] dark:bg-[#171a1f]">
              <div>
                <div className="flex items-center justify-between border-b border-[#ecece4] pb-2.5 dark:border-[#262a32]">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#fdece6] px-2.5 py-0.5 text-[12px] font-bold text-[#c2410c] dark:bg-[#3a1f16] dark:text-[#fb923c]">
                    <Presentation className="h-3.5 w-3.5" />
                    원본 PPT 슬라이드 (예시)
                  </span>
                  <span className="font-mono-code text-[11.5px] text-[#7c8790]">Slide 14</span>
                </div>

                {/* 슬라이드 본문 모형 */}
                <div className="mt-3 rounded-lg border border-[#e6e5dd] bg-[#fcfcf9] p-3.5 dark:border-[#2a2e35] dark:bg-[#12151a]">
                  <p className="text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                    2. 스마트 오피스 근무 가이드
                  </p>
                  <p className="mt-0.5 text-[12px] font-semibold text-[#5E6B76] dark:text-[#9aa0a8]">
                    2.1 기본 가이드 &gt; 코어타임 및 원격 근무
                  </p>

                  {/* 슬라이드 안 표 */}
                  <table className="mt-2.5 w-full border-collapse text-left text-[12px]">
                    <thead>
                      <tr className="bg-[#eef3f7] text-[#1F2D3A] dark:bg-[#1d2733] dark:text-[#dce6f0]">
                        <th className="border border-[#d8e0e7] px-2 py-1 font-bold dark:border-[#2e3947]">
                          구분
                        </th>
                        <th className="border border-[#d8e0e7] px-2 py-1 font-bold dark:border-[#2e3947]">
                          운영 시간
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-[#34414C] dark:text-[#c9ccd1]">
                      <tr>
                        <td className="border border-[#e2e5e8] px-2 py-1 font-semibold dark:border-[#2a2e35]">
                          출근 시간
                        </td>
                        <td className="border border-[#e2e5e8] px-2 py-1 dark:border-[#2a2e35]">
                          07:00 ~ 10:00
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-[#e2e5e8] px-2 py-1 font-semibold dark:border-[#2a2e35]">
                          코어타임
                        </td>
                        <td className="border border-[#e2e5e8] px-2 py-1 dark:border-[#2a2e35]">
                          10:00 ~ 16:00
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* 슬라이드 안 그림 캡처 모형 */}
                  <div className="mt-2.5 flex items-center justify-between rounded-md border border-dashed border-[#c8cfd6] bg-[#f4f6f8] px-3 py-2 text-[12px] dark:border-[#343b46] dark:bg-[#191e26]">
                    <div className="flex items-center gap-2 text-[#4b5863] dark:text-[#b2b7be]">
                      <ImageIcon className="h-4 w-4 text-[#4682A9]" />
                      <span>메신저 상태 변경 캡처</span>
                    </div>
                    <span className="rounded bg-[#e6e8ec] px-1.5 py-0.5 font-mono-code text-[11px] text-[#5E6B76] dark:bg-[#252b35] dark:text-[#9aa0a8]">
                      이미지1.png
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6E7A84] dark:text-[#9aa0a8]">
                표와 캡처 그림에 핵심 내용이 들어 있어, 일반 텍스트만 추출하면 정보가 빠집니다.
              </p>
            </div>

            {/* 가운데: 변환 화살표 */}
            <div className="flex flex-col items-center justify-center py-1 lg:col-span-1">
              <div className="flex items-center gap-1 rounded-full bg-[#4682A9] px-2.5 py-1.5 text-white shadow-sm lg:flex-col lg:px-2 lg:py-2.5">
                <ArrowRight className="hidden h-4 w-4 lg:block" />
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <span className="text-[11px] font-bold">변환</span>
              </div>
            </div>

            {/* 오른쪽: 전처리된 Markdown + 메타데이터 */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-6">
              <div className="rounded-xl bg-[#181c24] p-4 font-mono-code text-[13px] leading-relaxed text-[#d8dee9]">
                <p className="mb-1.5 text-[11.5px] font-bold text-[#91C8E4]">
                  // 전처리된 Markdown 문서
                </p>
                <p className="text-[#88c0d0]">## 2. 스마트 오피스 근무 가이드</p>
                <p className="text-[#81a1c1]">### 2.1 기본 가이드 &gt; 코어타임</p>
                <p className="mt-1.5 text-[#eceff4]">
                  - 출근은 07:00 ~ 10:00, 코어타임은 10:00 ~ 16:00
                </p>
                <p className="text-[#eceff4]">
                  - 원격 근무 시 메신저 상태를 원격으로 변경
                </p>
                <p className="mt-1.5 text-[#ebcb8b]">
                  ![메신저 상태 변경](img/상태변경.png)
                </p>
              </div>

              <div className="rounded-xl border border-[#e0dfd6] bg-white p-3.5 text-[13px] dark:border-[#262a32] dark:bg-[#171a1f]">
                <p className="font-bold text-[#1F2D3A] dark:text-white">
                  분할 단위 &amp; 함께 저장하는 메타데이터
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-[#e8f2f8] px-2.5 py-1 font-mono-code text-[12px] font-bold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
                    Header1: 온보딩
                  </span>
                  <span className="rounded-md bg-[#e8f2f8] px-2.5 py-1 font-mono-code text-[12px] font-bold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
                    Header2: 근무 제도
                  </span>
                  <span className="rounded-md bg-[#fdf3d7] px-2.5 py-1 font-mono-code text-[12px] font-bold text-[#8a5c00] dark:bg-[#332a14] dark:text-[#f5c85c]">
                    image_path: img/상태변경.png
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  파일명을 <code className="font-mono-code">이미지1.png → 상태변경.png</code>처럼 내용에 맞게 바꾸고 헤더 경로를 붙여, 검색이 잘 되면서도 답변에 안내 그림을 함께 띄울 수 있게 했습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    /* ================================================================
       PTKOREA 02: 임베딩 모델 4종 정량 평가 (인수인계서 14쪽 실제 수치)
    ================================================================ */
    case "ptkorea-embedding": {
      const models = [
        { name: "BAAI/bge-m3", r1: "0.5185 (14/27)", r3: 0.9146, pick: false },
        { name: "e5-large-instruct", r1: "0.5555 (15/27)", r3: 0.75, pick: false },
        { name: "nlpai-lab/KURE-v1", r1: "0.7037 (19/27)", r3: 0.9375, pick: true },
        { name: "snowflake-arctic-embed-l-v2.0-ko", r1: "0.7037 (19/27)", r3: 0.939, pick: false },
      ];
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 사내 평가 질문셋(직접 생성·검수) 기준 임베딩 모델 4종 비교
          </p>
          <div className="space-y-2.5">
            {models.map((m) => (
              <div
                key={m.name}
                className={`rounded-xl border px-4 py-3 ${
                  m.pick
                    ? "border-[#4682A9] bg-[#eef6fb] dark:border-[#749BC2] dark:bg-[#162230]"
                    : "border-[#e6e5dd] bg-white dark:border-[#262a32] dark:bg-[#171a1f]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                  <span className="font-mono-code font-bold text-[#1F2D3A] dark:text-white">
                    {m.name}
                    {m.pick && (
                      <span className="ml-2 rounded-full bg-[#4682A9] px-2.5 py-0.5 font-sans text-[12px] font-bold text-white">
                        채택
                      </span>
                    )}
                  </span>
                  <div className="flex items-center gap-3 font-mono-code text-[13px]">
                    <span className="text-[#6E7A84]">Recall@1: {m.r1}</span>
                    <span className="font-extrabold text-[#2d6285] dark:text-[#91C8E4]">
                      Recall@3: {m.r3.toFixed(4)}
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#e5e5dd] dark:bg-[#262a32]">
                  <div
                    className={`h-full rounded-full ${
                      m.pick ? "bg-[#4682A9] dark:bg-[#749BC2]" : "bg-[#9ca8b4] dark:bg-[#4e5866]"
                    }`}
                    style={{ width: `${m.r3 * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
            점수가 비슷했던 snowflake-ko보다 긴 문맥(8,192 토큰)과 한국어 검색에 강한 <strong>KURE-v1</strong>을 선택하고, 5건을 먼저 찾은 뒤 <code className="font-mono-code">bge-reranker-v2-m3</code>로 상위 3건을 추렸습니다.
          </p>
        </div>
      );
    }

    /* ================================================================
       PTKOREA 03: LangGraph 조건부 분기 + CoT 4단계 근거 검증 플로우
    ================================================================ */
    case "ptkorea-workflow":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 질문 유형별 조건부 분기 &amp; CoT 4단계 근거 확인
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* 왼쪽: LangGraph 노드 흐름 */}
            <div className="rounded-xl border border-[#e0dfd6] bg-white p-4 md:col-span-7 dark:border-[#262a32] dark:bg-[#171a1f]">
              <p className="mb-3 flex items-center gap-1.5 text-[14px] font-bold text-[#1F2D3A] dark:text-white">
                <GitBranch className="h-4 w-4 text-[#4682A9]" />
                일반 질문은 재작성 단계를 건너뛰는 분기 구조
              </p>
              <div className="flex flex-wrap items-center gap-2 font-mono-code text-[13px]">
                <span className="rounded-lg bg-[#1F2D3A] px-3 py-1.5 font-bold text-white">
                  classify_question
                </span>
                <ArrowRight className="h-4 w-4 text-[#7c8790]" />
                <span className="rounded-lg border border-dashed border-[#4682A9] bg-[#eef6fb] px-3 py-1.5 font-semibold text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]">
                  rewrite (필요할 때만)
                </span>
                <ArrowRight className="h-4 w-4 text-[#7c8790]" />
                <span className="rounded-lg border border-[#dcdcd4] bg-[#f8f7f2] px-3 py-1.5 font-semibold text-[#1F2D3A] dark:border-[#2a2e35] dark:bg-[#12151a] dark:text-[#eceee9]">
                  call_tool (Tool Calling)
                </span>
                <ArrowRight className="h-4 w-4 text-[#7c8790]" />
                <span className="rounded-lg border border-[#dcdcd4] bg-[#f8f7f2] px-3 py-1.5 font-semibold text-[#1F2D3A] dark:border-[#2a2e35] dark:bg-[#12151a] dark:text-[#eceee9]">
                  act_tool (5건→3건)
                </span>
                <ArrowRight className="h-4 w-4 text-[#7c8790]" />
                <span className="rounded-lg bg-[#4682A9] px-3 py-1.5 font-bold text-white">
                  gen_final_answer
                </span>
              </div>
            </div>

            {/* 오른쪽: CoT 4단계 */}
            <div className="rounded-xl bg-[#181c24] p-4 font-mono-code text-[13px] leading-relaxed text-[#d8dee9] md:col-span-5">
              <p className="mb-2 flex items-center gap-1.5 font-sans text-[14px] font-bold text-[#91C8E4]">
                <ShieldCheck className="h-4 w-4" />
                근거 우선 판단 CoT 4단계
              </p>
              <p>[Step 1] 문서별 관련성 O / X 판별</p>
              <p>[Step 2] O 문서만 써서 답변·이미지 작성</p>
              <p>[Step 3] 참고한 문서 ID와 제목 표시</p>
              <p className="mt-1.5 rounded bg-[#ebcb8b]/15 px-2 py-0.5 font-bold text-[#ebcb8b]">
                [Step 4] O 문서가 없으면 답변 중단
              </p>
            </div>
          </div>
        </div>
      );

    /* ================================================================
       Project 01: naverblog-mcp V모델 4단계 & 안전 경계
    ================================================================ */
    case "naverblog-vmodel":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · V-Model 4계층 무결성 검증 체계 &amp; 발행 차단 안전 경계
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "L1 단위", desc: "ruff + 도구 39개 순수 규칙·표절 검사 (8종)" },
              { step: "L2 통합", desc: "Mock 에디터·격리 Chrome·인스타 렌더 검증 (10종)" },
              { step: "L3 시스템·계약", desc: "도구 스키마 계약 & 실장애 익명화 픽스처 18종" },
              { step: "L4 사람 확인", desc: "발행 이중 차단 → 1분 리포트 검수 후 최종 발행", accent: true },
            ].map((s) => (
              <div
                key={s.step}
                className={`rounded-xl border p-3.5 text-[14px] ${
                  s.accent
                    ? "border-[#4682A9] bg-[#eef6fb] dark:border-[#749BC2] dark:bg-[#162230]"
                    : "border-[#e0dfd6] bg-white dark:border-[#262a32] dark:bg-[#171a1f]"
                }`}
              >
                <p className="font-mono-code font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  {s.step}
                </p>
                <p className="mt-1 leading-snug text-[#34414C] dark:text-[#c9ccd1]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "naverblog-token": {
      const items = [
        { label: "사진 1장당 비전 토큰 (1024px → 512px)", before: "~1,049 tok", after: "~262 tok", cut: "-75.0%" },
        { label: "지휘자 Claude 스타일 가이드 전달량", before: "12,949자+", after: "1,285자", cut: "-90.1%" },
        { label: "매 턴 고정 지침·도구 설명 (blog 프로필 분리)", before: "69,777자", after: "52,210자", cut: "-25.2%" },
        { label: "유튜브 동기화 전용 서버 고정 짐 (youtube 프로필 6개)", before: "69,777자", after: "9,452자", cut: "-86.5%" },
        { label: "상태 확인 반복 왕복 (10초 → 45초 롱폴링)", before: "8~9회", after: "2회 수준", cut: "약 -75%" },
      ];
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 토큰 원장(token_ledger) 실측 기반 전·후 절감 비교
          </p>
          <div className="space-y-2.5">
            {items.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e0dfd6] bg-white px-4 py-3 text-[14px] dark:border-[#262a32] dark:bg-[#171a1f]"
              >
                <span className="font-bold text-[#1F2D3A] dark:text-white">{row.label}</span>
                <div className="flex items-center gap-2.5 font-mono-code text-[13.5px]">
                  <span className="text-[#7c8790] line-through">{row.before}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#4682A9]" />
                  <span className="font-extrabold text-[#1F2D3A] dark:text-white">{row.after}</span>
                  <span className="rounded-full bg-[#dff3e4] px-2.5 py-0.5 text-[12.5px] font-extrabold text-[#1d6b3c] dark:bg-[#163123] dark:text-[#7ee2a8]">
                    {row.cut}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* ================================================================
       Project 02: SomaChat 4경로 Router & LLM-as-a-Judge 0.7 채점 루프
    ================================================================ */
    case "somachat-router":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 환자·질병·혼합 질문 4경로 DB 라우팅
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { mode: "환자 기록 단독 조회", desc: "특정 환자 정보만 조회", flow: "Neo4j → 답변" },
              { mode: "의학 문헌 단독 조회", desc: "일반 의학 지식만 조회", flow: "PineconeDB → 답변" },
              { mode: "병렬 조회", desc: "독립적인 두 질문 동시 처리", flow: "Neo4j + PineconeDB" },
              { mode: "순차 조회", desc: "환자 진단명으로 영문 문헌 검색", flow: "Neo4j → 질의생성 → Pinecone", accent: true },
            ].map((r) => (
              <div
                key={r.mode}
                className={`rounded-xl border p-3.5 text-[14px] ${
                  r.accent
                    ? "border-[#4682A9] bg-[#eef6fb] dark:border-[#749BC2] dark:bg-[#162230]"
                    : "border-[#e0dfd6] bg-white dark:border-[#262a32] dark:bg-[#171a1f]"
                }`}
              >
                <p className="font-mono-code font-bold text-[#1F2D3A] dark:text-white">
                  {r.mode}
                </p>
                <p className="mt-1 text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">{r.desc}</p>
                <p className="mt-2 font-mono-code text-[12px] font-semibold text-[#4682A9] dark:text-[#91C8E4]">
                  {r.flow}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "somachat-judge":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · LLM-as-a-Judge 가중 채점 &amp; 3단계 질의 재작성 루프
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl bg-[#181c24] p-4 font-mono-code text-[13.5px] leading-relaxed text-[#eceff4]">
              <p className="text-[#88c0d0]">// 가중 채점 기준 (0.7 이상 통과)</p>
              <p className="mt-1">overall = 0.2 × relevance</p>
              <p className="pl-8 font-bold text-[#ebcb8b]">+ 0.5 × faithfulness</p>
              <p className="pl-8">+ 0.3 × completeness</p>
              <p className="mt-2 text-[12.5px] text-[#a3be8c]">
                ↺ 0.7 미만 시 다음 단계 질의 재작성 (최대 3회)
              </p>
            </div>
            <div className="space-y-2 rounded-xl border border-[#e0dfd6] bg-white p-4 text-[14px] dark:border-[#262a32] dark:bg-[#171a1f]">
              <p className="font-bold text-[#1F2D3A] dark:text-white">3단계 영문 의학 질의 재작성</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">1차: 소아마취 전문 번역 (소아 → pediatric patient)</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">2차: NIH 소아 용어 사전 표준화 (neonatal cardiac surgery)</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">3차: 검색 표현 재구성 → 3회 미달 시 근거 부족 안내</p>
            </div>
          </div>
        </div>
      );

    /* ================================================================
       Project 03: 금융야호! 질문 의도 7가지 요소 구조화 & 누락 조건 교정
    ================================================================ */
    case "yaho-intent": {
      const elements = [
        { name: "질문 목적", role: "조회 · 비교 · 추천 · 설명 등 질문의 성격 분류" },
        { name: "상품군", role: "국내채권 · 국내ETF · 해외ETF · 공모펀드와 하위유형을 묶어 모호성 제거" },
        { name: "대상 기업·상품", role: "질문이 직접 지목한 특정 상품명 또는 기업명 추출" },
        { name: "필터 조건", role: "듀레이션 · 시장구분(장내) · 신용등급 등 수치·속성 조건 정리", highlight: true },
        { name: "기업 간 관계", role: "모회사–자회사, ETF 편입 종목 등 그래프 탐색이 필요한 관계 표현" },
        { name: "정렬 · 상위 N", role: "순자산 최대, 평가일단가 낮은 순 등 정렬 기준과 조회 개수 지정" },
        { name: "답변 형식", role: "필수 출력 항목과 투자설명서 등 서술형 설명이 필요한 주제 표시" },
      ];
      return (
        <div className="mt-5 space-y-4 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 7가지 질문 요소 구조화 &amp; LLM-as-a-Judge 누락 조건 교정 예시
          </p>

          {/* 1) 7가지 질문 요소 표 */}
          <div className="overflow-hidden rounded-xl border border-[#e0dfd6] bg-white dark:border-[#262a32] dark:bg-[#171a1f]">
            <div className="border-b border-[#ecece4] bg-[#f4f3ec] px-4 py-2.5 text-[13px] font-bold text-[#1F2D3A] dark:border-[#262a32] dark:bg-[#14171d] dark:text-white">
              ① DB 컬럼과 분리된 7가지 질문 요소 (중간 표현)
            </div>
            <div className="grid grid-cols-1 divide-y divide-[#efeee8] sm:grid-cols-2 sm:divide-y-0 dark:divide-[#242832]">
              {elements.map((el, idx) => (
                <div
                  key={el.name}
                  className={`flex items-start gap-3 border-b border-[#efeee8] px-4 py-2.5 text-[13.5px] dark:border-[#242832] ${
                    idx % 2 === 0 ? "sm:border-r" : ""
                  } ${
                    el.highlight
                      ? "bg-[#eef6fb]/75 dark:bg-[#162230]/80"
                      : ""
                  }`}
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#e8f2f8] font-mono-code text-[11px] font-bold text-[#2d6285] dark:bg-[#1e2c3a] dark:text-[#91C8E4]">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-[#1F2D3A] dark:text-white">{el.name}</p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                      {el.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2) 실제 질문 누락 조건 교정 전/후 비교 */}
          <div className="rounded-xl border border-[#e0dfd6] bg-white p-4 dark:border-[#262a32] dark:bg-[#171a1f]">
            <p className="text-[13px] font-bold text-[#1F2D3A] dark:text-white">
              ② 실제 질의 교정 예시 — 빠진 &lsquo;장내&rsquo; 조건 자동 복구
            </p>
            <div className="mt-2 rounded-lg border border-[#d6e6f0] bg-[#f4f9fc] px-3.5 py-2 text-[13.5px] font-semibold text-[#1F2D3A] dark:border-[#26344d] dark:bg-[#141d29] dark:text-[#e2ecf7]">
              Q. &ldquo;<span className="text-[#c2410c] underline decoration-wavy underline-offset-4 dark:text-[#fb923c]">장내</span>에서 거래되는 은행채 중에서, 듀레이션이 2년 이하인 상품을 평가일단가가 낮은 순서대로 3개만 보여줘.&rdquo;
            </div>

            <div className="mt-3 grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              {/* Before */}
              <div className="flex flex-col justify-between rounded-xl border border-[#f0c5bc] bg-[#fff8f6] p-3.5 dark:border-[#4c2822] dark:bg-[#221614]">
                <div>
                  <span className="inline-block rounded-full bg-[#fde8e4] px-2.5 py-0.5 text-[11.5px] font-extrabold text-[#9e3422] dark:bg-[#381d19] dark:text-[#f7a89a]">
                    1차 질문 분석 결과 (누락 발생)
                  </span>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#34414C] dark:text-[#d0d4da]">
                    <li><strong className="text-[#1F2D3A] dark:text-white">상품군:</strong> 채권 · 은행채</li>
                    <li><strong className="text-[#1F2D3A] dark:text-white">필터 조건:</strong> 듀레이션 ≤ 2년</li>
                    <li className="rounded-md border border-dashed border-[#e07a6b] bg-[#fde8e4]/70 px-2 py-1 font-bold text-[#9e3422] dark:bg-[#381d19]/70 dark:text-[#f7a89a]">
                      ✕ &lsquo;시장구분 = 장내&rsquo; 조건 누락됨
                    </li>
                    <li><strong className="text-[#1F2D3A] dark:text-white">정렬 · 개수:</strong> 평가일단가 오름차순 · 상위 3건</li>
                  </ul>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center justify-center px-1">
                <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                  원문 대조 검증
                </span>
                <ArrowRight className="mt-1 hidden h-4 w-4 text-[#4682A9] md:block" />
                <ArrowDown className="mt-1 h-4 w-4 text-[#4682A9] md:hidden" />
              </div>

              {/* After */}
              <div className="flex flex-col justify-between rounded-xl border-2 border-[#4682A9] bg-[#eef6fb]/65 p-3.5 dark:border-[#749BC2] dark:bg-[#162230]">
                <div>
                  <span className="inline-block rounded-full bg-[#4682A9] px-2.5 py-0.5 text-[11.5px] font-extrabold text-white">
                    LLM-as-a-Judge 교정 후 (확정)
                  </span>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#1F2D3A] dark:text-[#eceee9]">
                    <li><strong>상품군:</strong> 채권 · 은행채</li>
                    <li><strong>필터 조건 ①:</strong> 듀레이션 ≤ 2년</li>
                    <li className="rounded-md border border-[#8bcfa5] bg-[#dff3e4] px-2 py-1 font-extrabold text-[#184c2c] dark:border-[#264b35] dark:bg-[#163123] dark:text-[#7ee2a8]">
                      + 필터 조건 ②: 시장구분 = 장내 (자동 보완)
                    </li>
                    <li><strong>정렬 · 개수:</strong> 평가일단가 오름차순 · 상위 3건</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case "yaho-nl2sql":
      return (
        <div className="mt-5 space-y-4 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · NL2SQL 5단계 생성·재시도 흐름 &amp; 예상 질문 30건 정량 비교
          </p>

          {/* 1) 실제 은행채 질문 기준 5단계 흐름 */}
          <div className="rounded-xl border border-[#e0dfd6] bg-white p-4 dark:border-[#262a32] dark:bg-[#171a1f]">
            <div className="rounded-lg border border-[#d6e6f0] bg-[#f4f9fc] px-3.5 py-2 text-[13.5px] font-semibold text-[#1F2D3A] dark:border-[#26344d] dark:bg-[#141d29] dark:text-[#e2ecf7]">
              Q. &ldquo;장내에서 거래되는 은행채 중에서, 듀레이션이 2년 이하인 상품을 평가일단가가 낮은 순서대로 3개만 보여줘&rdquo;
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-3 lg:grid-cols-12">
              {/* 좌측: Step 1~3 */}
              <div className="space-y-2.5 lg:col-span-6">
                <div className="rounded-xl border border-[#e6e5dd] bg-[#faf9f5] p-3 text-[13px] dark:border-[#262a32] dark:bg-[#12151a]">
                  <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                    STEP 01 · 테이블 매핑
                  </p>
                  <p className="mt-0.5 font-semibold text-[#1F2D3A] dark:text-white">
                    채권 도메인 → 채권 상품 테이블 선택
                  </p>
                </div>

                <div className="rounded-xl border border-[#e6e5dd] bg-[#faf9f5] p-3 text-[13px] dark:border-[#262a32] dark:bg-[#12151a]">
                  <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                    STEP 02 · 관련 컬럼만 선별 (스키마 필터링)
                  </p>
                  <ul className="mt-1 space-y-1 text-[12.5px] text-[#34414C] dark:text-[#c9ccd1]">
                    <li>• 은행채 → 상품유형 / 장내 → 거래시장 구분</li>
                    <li>• 듀레이션 ≤ 2년 → 듀레이션 / 평가일단가 → 단가 컬럼</li>
                    <li>• 채권 중복 행 방지를 위해 종목번호 기준 중복 제거 포함</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#e6e5dd] bg-[#faf9f5] p-3 text-[13px] dark:border-[#262a32] dark:bg-[#12151a]">
                  <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                    STEP 03 · SQL 자연어 초안 (실행 계획 추론)
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#34414C] dark:text-[#c9ccd1]">
                    은행채·장내·듀레이션 2년 이하 행 필터링 → 평가일단가 결측치 제외 → 오름차순 정렬 후 상위 3개 종목 추출
                  </p>
                </div>
              </div>

              {/* 우측: Step 4~5 */}
              <div className="flex flex-col justify-between gap-2.5 lg:col-span-6">
                <div className="flex-1 rounded-xl bg-[#181c24] p-3.5 font-mono-code text-[12.5px] leading-relaxed text-[#eceff4]">
                  <p className="mb-1.5 text-[11.5px] font-bold text-[#91C8E4]">
                    STEP 04 · 최종 SQL 생성
                  </p>
                  <p><span className="text-[#88c0d0]">SELECT DISTINCT</span> pd_no, pd_nm, eval_price</p>
                  <p><span className="text-[#88c0d0]">FROM</span> raw.prbd01n001</p>
                  <p><span className="text-[#88c0d0]">WHERE</span> std_pd_scls_nm = <span className="text-[#ebcb8b]">&apos;은행채&apos;</span></p>
                  <p className="pl-3"><span className="text-[#88c0d0]">AND</span> pd_exg_mkt = <span className="text-[#a3be8c]">&apos;장내&apos;</span></p>
                  <p className="pl-3"><span className="text-[#88c0d0]">AND</span> dur &lt;= 2 <span className="text-[#88c0d0]">AND</span> eval_price <span className="text-[#88c0d0]">IS NOT NULL</span></p>
                  <p><span className="text-[#88c0d0]">ORDER BY</span> eval_price <span className="text-[#88c0d0]">ASC LIMIT</span> 3;</p>
                </div>

                <div className="rounded-xl border-2 border-dashed border-[#d97706]/70 bg-[#fffbeb] p-3 text-[12.5px] dark:border-[#f59e0b]/50 dark:bg-[#241d11]">
                  <p className="font-mono-code text-[11.5px] font-extrabold text-[#b45309] dark:text-[#fbbf24]">
                    STEP 05 · 실행 &amp; 오류 시 자동 재시도 (Self-Correction)
                  </p>
                  <p className="mt-1 leading-relaxed text-[#5E4B23] dark:text-[#e6c384]">
                    실행 에러 발생 시 <strong>원본 질문 · 해석 스키마 · 실제 컬럼 전체 목록 · 실패 SQL · DB 에러</strong>를 함께 전달해 재작성·재실행
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2) 예상 질문 30건 정량 비교 */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#e0dfd6] bg-white p-4 text-center dark:border-[#262a32] dark:bg-[#171a1f]">
              <p className="text-[13.5px] text-[#6E7A84]">1차 · 규칙 컴파일러 단독</p>
              <p className="mt-1 font-mono-code text-2xl font-extrabold text-[#34414C] dark:text-[#c9ccd1]">
                15 / 30건
              </p>
            </div>
            <div className="rounded-xl border border-[#e0dfd6] bg-white p-4 text-center dark:border-[#262a32] dark:bg-[#171a1f]">
              <p className="text-[13.5px] text-[#6E7A84]">LLM 5단계 단독</p>
              <p className="mt-1 font-mono-code text-2xl font-extrabold text-[#34414C] dark:text-[#c9ccd1]">
                20 / 30건
              </p>
            </div>
            <div className="rounded-xl border-2 border-[#4682A9] bg-[#eef6fb] p-4 text-center dark:border-[#749BC2] dark:bg-[#162230]">
              <p className="text-[13.5px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                결합 (컴파일러 → 실패 시 LLM)
              </p>
              <p className="mt-1 font-mono-code text-2xl font-extrabold text-[#4682A9] dark:text-[#91C8E4]">
                28 / 30건 (+13)
              </p>
            </div>
          </div>
        </div>
      );

    /* ================================================================
       Project 04-1: FIN문철 5개 Task 선분류 & 표준 Docstring 기반 도구 호출
       (기존 포트폴리오 p.20 + GitHub prompt.py / task1_tools.py / task3_tools.py)
    ================================================================ */
    case "fin-task":
      return (
        <div className="mt-5 space-y-4 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
              Figure · 5개 Task 선분류 → 도구 후보 축소 → 표준 Docstring 인자 추출
            </p>
            <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[12px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
              13개 전체 연결 → Task별 최대 8개로 축소
            </span>
          </div>

          {/* 상단 2단: ① 4단 분류 프롬프트 + ② Task별 도구 후보 축소 */}
          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
            {/* ① 4단 질문 분류 프롬프트 */}
            <div className="flex flex-col rounded-xl border border-[#e0dfd6] bg-white p-4 lg:col-span-6 dark:border-[#262a32] dark:bg-[#171a1f]">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                  ① 4단 구조 질문 분류 프롬프트
                </p>
                <span className="font-mono-code text-[11px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  prompt.py
                </span>
              </div>

              <div className="flex-1 space-y-2 rounded-lg bg-[#181c24] p-3.5 font-mono-code text-[12px] leading-relaxed text-[#e5e9f0]">
                <div>
                  <p className="font-bold text-[#91C8E4]"># 1. ROLE</p>
                  <p className="text-[#d8dee9]">
                    주식 정보 시스템 작업 분류 도우미 (다른 설명 없이 Task만 출력)
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#91C8E4]"># 2. TASK DEFINITIONS</p>
                  <ul className="space-y-0.5 text-[#d8dee9]">
                    <li>• Task 1: 날짜별 주가 · 지수 · 거래량 · 순위 · 비교</li>
                    <li>• Task 2: 단순 수치 조건 (등락률 ±N%, 거래량 등)</li>
                    <li>• Task 3: 기술적 분석 지표 &amp; 매매 신호 (RSI·MA·볼린저)</li>
                    <li>• Task 4: 기준이 모호해 해석·재질의가 필요한 질문</li>
                    <li>• Task 5: 재무·공시 기반 투자 판단 분석</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-[#91C8E4]"># 3. FEW-SHOT EXAMPLES (Task별 2~7개)</p>
                  <p className="text-[#b8c4d0]">
                    T1: &ldquo;대한방직의 2025-04-25 종가는?&rdquo;
                    <br />
                    T3: &ldquo;2025-03-06에 RSI가 20 이하인 과매도 종목은?&rdquo;
                  </p>
                </div>
                <div className="rounded-md border border-[#4682A9]/50 bg-[#202a38] px-2.5 py-1.5 text-[11.5px] font-bold text-[#ebcb8b]">
                  # 4. OUTPUT CONSTRAINT ⇒ 정규식으로 &quot;Task1&quot;~&quot;Task5&quot; 하나만 추출
                </div>
              </div>
            </div>

            {/* ② Task별 도구 후보 축소 */}
            <div className="flex flex-col rounded-xl border border-[#e0dfd6] bg-white p-4 lg:col-span-6 dark:border-[#262a32] dark:bg-[#171a1f]">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                  ② 분류된 Task의 전용 도구만 바인딩
                </p>
                <span className="font-mono-code text-[11px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  bind_tools(tools)
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-2">
                {[
                  {
                    task: "Task 1",
                    title: "주가 · 지수 조회",
                    badge: "전용 도구 8개",
                    highlight: true,
                    items:
                      "종목 시세 · 시장 지수 · 시장 순위 · 두 종목 비교 · 종목 순위 · 시장 평균 대비 등락률 · 거래량 비중 · 코스피/코스닥 비교",
                  },
                  {
                    task: "Task 2",
                    title: "수치 조건 검색",
                    badge: "JSON 파싱 · 교집합",
                    highlight: false,
                    items: "자연어 조건을 JSON 스키마(항목·연산자·값/범위)로 변환 후 다중 조건 교집합 스크리닝",
                  },
                  {
                    task: "Task 3",
                    title: "기술적 지표 분석",
                    badge: "전용 도구 5개",
                    highlight: true,
                    items: "RSI 과매수/과매도 · 골든/데드크로스 · 이평선 이격률 돌파 · 볼린저밴드 돌파 · 거래량 급증",
                  },
                  {
                    task: "Task 4",
                    title: "모호한 질문",
                    badge: "도구 미호출 · 재질의",
                    highlight: false,
                    items: "‘최근·많이’ 등 모호어 감지 → 기간·등락률 기준 선택지 제안 후 되묻기",
                  },
                  {
                    task: "Task 5",
                    title: "투자 판단 분석",
                    badge: "yFinance + DART",
                    highlight: false,
                    items: "재무건전성 · 밸류에이션 · 공시 리스크 종합 판결문 생성",
                  },
                ].map((row) => (
                  <div
                    key={row.task}
                    className={`rounded-lg border px-3 py-2 ${
                      row.highlight
                        ? "border-[#4682A9]/45 bg-[#f4f9fc] dark:border-[#749BC2]/40 dark:bg-[#141d29]"
                        : "border-[#ecece4] bg-[#faf9f5] dark:border-[#262a32] dark:bg-[#12151a]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#1F2D3A] px-1.5 py-0.5 font-mono-code text-[11px] font-bold text-white dark:bg-[#2a3b4e]">
                          {row.task}
                        </span>
                        <span className="text-[13px] font-extrabold text-[#1F2D3A] dark:text-white">
                          {row.title}
                        </span>
                      </div>
                      <span className="font-mono-code text-[11px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                        {row.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                      {row.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 연결 안내 */}
          <div className="flex items-center justify-center gap-2 text-[12.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
            <ArrowDown className="h-4 w-4 shrink-0" />
            <span>③ 각 도구의 표준 Docstring(제약 조건 · 인자 허용값 · 예시 질문)으로 정확한 파라미터 추출</span>
          </div>

          {/* 하단 2단: Task 1 / Task 3 실제 표준 Docstring 예시 & 인자 추출 매핑 */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {/* 예시 A: Task 1 answer_stock_query */}
            <div className="flex flex-col justify-between rounded-xl border border-[#e0dfd6] bg-white p-4 dark:border-[#262a32] dark:bg-[#171a1f]">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                    예시 A · Task 1 개별 시세 조회 Docstring
                  </span>
                  <span className="rounded bg-[#e8f2f8] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                    task1_tools.py
                  </span>
                </div>
                <pre className="overflow-x-auto rounded-lg bg-[#181c24] p-3 font-mono-code text-[11.5px] leading-relaxed text-[#e5e9f0]">
                  <span className="text-[#91C8E4]">@tool</span>(&quot;answer_stock_query&quot;, description=&quot;특정 날짜 종목 시세·등락률 계산&quot;)
                  {"\n"}
                  <span className="text-[#ebcb8b]">def</span> answer_stock_query(stock, target_date, field):
                  {"\n"}
                  {"  "}&quot;&quot;&quot;
                  {"\n"}
                  {"  "}<span className="text-[#a3be8c]">Args:</span>
                  {"\n"}
                  {"    "}stock: 종목명 (예: &apos;한양증권&apos;)
                  {"\n"}
                  {"    "}target_date: 날짜 (&apos;YYYY-MM-DD&apos; 형식 고정)
                  {"\n"}
                  {"    "}field: Open | High | Low | Close | change_rate | Volume | marketCap
                  {"\n"}
                  {"  "}<span className="text-[#a3be8c]">예시 질문:</span> &quot;롯데지주의 2024-07-05 종가는?&quot;
                  {"\n"}
                  {"  "}&quot;&quot;&quot;
                </pre>
              </div>
              <div className="mt-2.5 rounded-lg border border-[#d6e6f0] bg-[#f4f9fc] px-3 py-2 text-[12px] dark:border-[#26344d] dark:bg-[#141d29]">
                <p className="font-semibold text-[#5E6B76] dark:text-[#9aa0a8]">
                  질문: &ldquo;대한방직의 2025-04-25 종가는?&rdquo;
                </p>
                <p className="mt-1 font-mono-code text-[11.5px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                  ⇒ answer_stock_query(stock=&quot;대한방직&quot;, target_date=&quot;2025-04-25&quot;, field=&quot;Close&quot;)
                </p>
              </div>
            </div>

            {/* 예시 B: Task 3 rsi */}
            <div className="flex flex-col justify-between rounded-xl border border-[#e0dfd6] bg-white p-4 dark:border-[#262a32] dark:bg-[#171a1f]">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                    예시 B · Task 3 RSI 지표 필터 Docstring
                  </span>
                  <span className="rounded bg-[#e8f2f8] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                    task3_tools.py
                  </span>
                </div>
                <pre className="overflow-x-auto rounded-lg bg-[#181c24] p-3 font-mono-code text-[11.5px] leading-relaxed text-[#e5e9f0]">
                  <span className="text-[#91C8E4]">@tool</span>(&quot;rsi&quot;, description=&quot;RSI 과매수/과매도 필터링. <span className="text-[#ebcb8b]">operator는 반드시 &apos;&gt;=&apos;와 &apos;&lt;=&apos; 중 하나만!</span>&quot;)
                  {"\n"}
                  <span className="text-[#ebcb8b]">def</span> rsi(target_date, threshold, operator):
                  {"\n"}
                  {"  "}&quot;&quot;&quot;
                  {"\n"}
                  {"  "}<span className="text-[#a3be8c]">Args:</span>
                  {"\n"}
                  {"    "}target_date: 조회 날짜 (&apos;YYYY-MM-DD&apos;)
                  {"\n"}
                  {"    "}threshold: RSI 임계값 (과매수 &gt;=70, 과매도 &lt;=30)
                  {"\n"}
                  {"    "}operator: &apos;&gt;=&apos; (이상) | &apos;&lt;=&apos; (이하)
                  {"\n"}
                  {"  "}<span className="text-[#a3be8c]">예시 호출:</span> &gt;&gt;&gt; rsi(target_date=&quot;2024-11-21&quot;, threshold=25, operator=&quot;&lt;=&quot;)
                  {"\n"}
                  {"  "}&quot;&quot;&quot;
                </pre>
              </div>
              <div className="mt-2.5 rounded-lg border border-[#d6e6f0] bg-[#f4f9fc] px-3 py-2 text-[12px] dark:border-[#26344d] dark:bg-[#141d29]">
                <p className="font-semibold text-[#5E6B76] dark:text-[#9aa0a8]">
                  질문: &ldquo;2025-03-06에 RSI가 20 이하인 과매도 종목은?&rdquo;
                </p>
                <p className="mt-1 font-mono-code text-[11.5px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                  ⇒ rsi(target_date=&quot;2025-03-06&quot;, threshold=20, operator=&quot;&lt;=&quot;)
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    /* ================================================================
       Project 04-2: FIN문철 파이썬(Pandas·NumPy) 기반 기술적 지표 5종 & 복합 조건 계산
       (GitHub tools/task3_tools.py & tools/task2_tools.py 실제 수식 기반)
    ================================================================ */
    case "fin-indicators": {
      const indicators = [
        {
          badge: "Task 3 · 14일 EWM",
          title: "RSI (상대강도지수)",
          formula: "RSI = 100 − 100 / (1 + AvgGain / AvgLoss)",
          detail:
            "일간 변동(diff)을 상승·하락폭으로 분리해 14일 지수가중이동평균(ewm, alpha=1/14)으로 계산. 200일 선행 종가를 불러와 과매수(≥70)·과매도(≤30) 종목 필터링 및 0 나눗셈 예외 방어.",
        },
        {
          badge: "Task 3 · 5일 vs 20일 MA",
          title: "골든 · 데드크로스 탐지",
          formula: "골든: (5일 MA ≥ 20일 MA) ∧ (전일 5일 < 전일 20일)",
          detail:
            "단기(5일)·장기(20일) 이동평균선이 상향(골든) 또는 하향(데드) 교차하는 시점을 판별. 특정 종목의 기간 내 발생 횟수 또는 전체 시장 신호 종목 일괄 집계.",
        },
        {
          badge: "Task 3 · 5 · 20 · 60일 MA",
          title: "이동평균선 이격률 돌파",
          formula: "이격률(%) = (당일 종가 − N일 MA) / N일 MA × 100",
          detail:
            "이동평균 기간에 맞춰 20~110일 선행 시세를 자동 확보한 뒤, 당일 종가가 N일 이동평균보다 X% 이상 돌파하거나 이하 이탈한 종목을 내림차순 정렬.",
        },
        {
          badge: "Task 3 · 20일 MA ± 2σ",
          title: "볼린저밴드 상·하단 돌파",
          formula: "상단/하단 = 20일 MA ± 2 × σ(표본표준편차, ddof=1)",
          detail:
            "종목별 20일 이동평균과 표본표준편차로 상·하단 밴드를 계산해, 당일 종가가 상단(upper) 이상 돌파하거나 하단(lower) 이하 터치한 종목을 필터링.",
        },
        {
          badge: "Task 3 · N일 평균 거래량",
          title: "거래량 급증 탐지",
          formula: "증가율(%) = (당일 거래량 − N일 평균) / N일 평균 × 100",
          detail:
            "5일·20일 평균 거래량 대비 당일 거래량이 100%·300%·500% 이상 급증한 종목을 자동 탐지해 증가율 순으로 정렬 반환.",
        },
        {
          badge: "Task 2 · JSON 다중 조건",
          title: "복합 조건 교집합 스크리닝",
          formula: "조건별 필터(등락률·거래량·가격) → set.intersection 교집합",
          detail:
            "자연어 조건을 JSON(항목·연산자·값/범위)으로 구조화하고, 전일 대비 변화율(pct_change×100)과 범위 연산을 적용한 뒤 다중 조건 교집합 종목만 반환.",
        },
      ];
      return (
        <div className="mt-5 space-y-4 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
              Figure · LLM 수치 추측을 차단하고 Python(Pandas·NumPy)으로 직접 구현한 핵심 지표
            </p>
            <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[12px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
              # 모르면 묻고, 계산은 도구에게
            </span>
          </div>

          {/* 6개 지표 계산 카드 (2x3) */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {indicators.map((ind) => (
              <div
                key={ind.title}
                className="flex flex-col justify-between rounded-xl border border-[#e0dfd6] bg-white p-4 dark:border-[#262a32] dark:bg-[#171a1f]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <p className="text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                      {ind.title}
                    </p>
                    <span className="rounded-md bg-[#eef6fb] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]">
                      {ind.badge}
                    </span>
                  </div>
                  <div className="mt-2 rounded-lg bg-[#181c24] px-3 py-2 font-mono-code text-[11.5px] font-semibold text-[#ebcb8b]">
                    {ind.formula}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                    {ind.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 공통 데이터·예외 안전장치 스트립 */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              {
                label: "Redis 캐시 + yfinance 폴백",
                desc: "2024.01~2025.07 전 종목 시세를 Redis에서 즉시 조회하고, 미적재 날짜는 yfinance API로 자동 폴백",
              },
              {
                label: "한국 공휴일·비거래일 방어",
                desc: "holidays.SouthKorea()로 주말·공휴일 조회 시 오류 대신 휴장 사유를 명확히 안내",
              },
              {
                label: "단위·전일 거래일 자동 보정",
                desc: "‘100만주→1,000,000’, ‘5만원→50,000’ 정규화 및 휴장일 건너뛴 직전 거래일 기준 등락률 산출",
              },
            ].map((guard) => (
              <div
                key={guard.label}
                className="rounded-xl border border-[#d6e6f0] bg-[#f4f9fc] p-3 dark:border-[#26344d] dark:bg-[#141d29]"
              >
                <p className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#2d6285] dark:text-[#91C8E4]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  {guard.label}
                </p>
                <p className="mt-1 text-[12px] leading-snug text-[#4b5863] dark:text-[#b2b7be]">
                  {guard.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* ================================================================
       Project 05-1: Kard-Toon ReAct 할인액 직접 계산 동작 예시 (본선 발표 p.24)
    ================================================================ */
    case "kardtoon-react": {
      const steps = [
        {
          step: "STEP 01",
          thought: "고객(한지원님)의 소비 패턴을 업종별로 분류해야 한다.",
          action: "날짜와 금액을 포함해 고객 소비 내역을 분야별로 분류",
          observation: [
            "교통: 07/01 버스 (2,500원) · 07/08 버스 (2,500원) …",
            "음식·음료: 07/02 음식점·배민 (10,000원) · 07/14 카페·이디야 (6,000원) …",
          ],
        },
        {
          step: "STEP 02",
          thought: "추천 카드(톡톡 with 카드)의 혜택을 모두 나열해야 한다.",
          action: "금융상품 DB에서 톡톡 with 카드의 업종별 할인 혜택 분석",
          observation: [
            "배달: 배달의민족 · 요기요 배달 시 5% 할인",
            "대중교통: 버스 · 지하철 이용 시 5% 할인",
          ],
        },
        {
          step: "STEP 03",
          thought: "소비 내역과 카드 혜택을 결합해 카테고리별 할인 금액을 계산해야 한다.",
          action: "업종별 총 지출액과 할인율을 곱해 예상 할인액 산출",
          observation: [
            "교통: 총 소비 12,500원 × 할인(5%) = 625원",
            "음식점(배민·요기요): 총 소비 40,000원 × 할인(5%) = 2,000원",
          ],
        },
      ];
      return (
        <div className="mt-5 space-y-3.5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
              Figure · ReAct (생각 → 행동 → 관찰) 실제 할인액 계산 동작 예시
            </p>
            <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[12px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
              한지원님 · 톡톡 with 카드
            </span>
          </div>

          <div className="space-y-2.5">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-[#e0dfd6] bg-white p-4 dark:border-[#262a32] dark:bg-[#171a1f]"
              >
                <div className="grid grid-cols-1 gap-2 text-[13.5px] leading-relaxed">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="rounded-md bg-[#fde8e4] px-2 py-0.5 font-mono-code text-[11.5px] font-extrabold text-[#9e3422] dark:bg-[#381d19] dark:text-[#f7a89a]">
                      생각 · Thought
                    </span>
                    <span className="font-semibold text-[#1F2D3A] dark:text-white">
                      {s.thought}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="rounded-md bg-[#fef3c7] px-2 py-0.5 font-mono-code text-[11.5px] font-extrabold text-[#9a6a00] dark:bg-[#332a14] dark:text-[#f5c85c]">
                      행동 · Action
                    </span>
                    <span className="text-[#4b5863] dark:text-[#c9ccd1]">
                      {s.action}
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-col gap-1.5 rounded-lg border border-[#d6e6f0] bg-[#f4f9fc] px-3 py-2.5 sm:flex-row sm:items-start sm:gap-2.5 dark:border-[#26344d] dark:bg-[#141d29]">
                    <span className="w-fit shrink-0 rounded-md bg-[#4682A9] px-2 py-0.5 font-mono-code text-[11.5px] font-extrabold text-white">
                      관찰 · Obs
                    </span>
                    <ul className="space-y-0.5 text-[13px] font-medium text-[#1F2D3A] dark:text-[#e2ecf7]">
                      {s.observation.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#181c24] px-4 py-3 text-center text-[14.5px] font-extrabold text-white">
            <span className="mr-2 font-mono-code text-[12px] text-[#a3be8c]">FINAL OUTPUT ⇒</span>
            &ldquo;한지원님이 톡톡 with 카드로 받을 총 할인 금액은{" "}
            <span className="text-[#ebcb8b]">약 2,625원</span>입니다.&rdquo;
          </div>
        </div>
      );
    }

    /* ================================================================
       Project 05-2: Kard-Toon YOLO 얼굴 감지 & 4분할 빈 칸 말풍선 배치 (본선 발표 p.33~34)
    ================================================================ */
    case "kardtoon-yolo":
      return (
        <div className="mt-5 space-y-4 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · YOLO 얼굴 감지 4분할 말풍선 배치 원리 &amp; 실제 생성 4컷 만화
          </p>

          {/* 3단계 요약 스트립 */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { num: "01", title: "얼굴 좌표 감지", desc: "Pretrained YOLO 얼굴 감지 모델로 캐릭터 머리·얼굴 영역 탐지" },
              { num: "02", title: "화면 4분할 판단", desc: "컷 이미지를 4개 구역(1~4)으로 나눠 인물과 겹치지 않는 빈 구역 선별" },
              { num: "03", title: "말풍선·대사 동적 배치", desc: "빈 영역 크기에 맞춰 말풍선 크기와 대사 줄바꿈 레이아웃 자동 조정" },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-xl border border-[#e0dfd6] bg-white p-3.5 dark:border-[#262a32] dark:bg-[#171a1f]"
              >
                <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  STEP {item.num}
                </p>
                <p className="mt-0.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 도식 + 실제 4컷 결과 나란히 비교 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <figure className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#e0dfd6] bg-white shadow-xs dark:border-[#262a32] dark:bg-[#171a1f]">
              <div className="flex flex-1 items-center justify-center bg-white p-4">
                <img
                  src="/assets/projects/05-kard-toon/figures/yolo-4split-demo.png"
                  alt="YOLO 얼굴 감지 및 4분할 빈 칸 말풍선 배치 도식"
                  className="w-full object-contain"
                />
              </div>
              <figcaption className="border-t border-[#ecece4] bg-[#faf9f5] px-4 py-2.5 text-[13px] font-medium text-[#5E6B76] dark:border-[#262a32] dark:bg-[#14171d] dark:text-[#9aa0a8]">
                ① 4번 영역의 얼굴을 감지해 피하고, 1·3번 빈 영역에 말풍선을 배치
              </figcaption>
            </figure>

            <figure className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#e0dfd6] bg-white shadow-xs dark:border-[#262a32] dark:bg-[#171a1f]">
              <div className="flex flex-1 items-center justify-center bg-[#faf9f5] p-3 dark:bg-[#12151a]">
                <img
                  src="/assets/projects/05-kard-toon/figures/kardtoon-4cut-result.png"
                  alt="Kard-Toon 실제 생성 4컷 만화 광고 예시 (톡톡 with 카드)"
                  className="w-full rounded-lg object-contain"
                />
              </div>
              <figcaption className="border-t border-[#ecece4] bg-[#faf9f5] px-4 py-2.5 text-[13px] font-medium text-[#5E6B76] dark:border-[#262a32] dark:bg-[#14171d] dark:text-[#9aa0a8]">
                ② 실제 생성된 4컷 만화 결과 (톡톡 with 카드 · 얼굴 가림 없이 자동 배치)
              </figcaption>
            </figure>
          </div>
        </div>
      );

    default:
      return null;
  }
}
