"use client";

import {
  ArrowDown,
  ArrowRight,
  Check,
  Database,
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
                  call_tool (교육/보안 DB)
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
            Figure · V-Model 4단계 검증 체계 &amp; 발행 차단 안전 경계
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "L1 단위", desc: "도구 34개 입출력 형식 확인" },
              { step: "L2 통합", desc: "Drive·YouTube·Canva·Gemini 연결" },
              { step: "L3 시스템", desc: "Playwright 임시저장 & 배너 삽입 체크" },
              { step: "L4 사람 확인", desc: "발행 버튼 코드 차단 → 최종 발행은 사람", accent: true },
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
        { label: "매 턴 고정 지침·도구 설명 (blog 프로필)", before: "69,777자", after: "52,210자", cut: "-25.2%" },
        { label: "유튜브 동기화 전용 서버 고정 짐 (youtube 프로필)", before: "69,777자", after: "9,452자", cut: "-86.5%" },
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
              { mode: "neo4j_only", desc: "특정 환자 정보만 조회", flow: "Neo4j → 답변" },
              { mode: "vector_db_only", desc: "일반 의학 지식만 조회", flow: "PineconeDB → 답변" },
              { mode: "parallel", desc: "독립적인 두 질문 동시 처리", flow: "Neo4j + PineconeDB" },
              { mode: "sequential", desc: "환자 진단명으로 영문 문헌 검색", flow: "Neo4j → 질의생성 → Pinecone", accent: true },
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
       Project 03: 금융야호! 7개 Intent 교정 & 2단 NL2SQL
    ================================================================ */
    case "yaho-intent":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 7개 개념 키(IRNet 착안) 구조화 &amp; 누락 조건 교정
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="rounded-xl bg-[#181c24] p-4 font-mono-code text-[13px] leading-relaxed text-[#eceff4] md:col-span-7">
              <p className="text-[#88c0d0]">// 7개 개념 키로 질문 분해 (DB 스키마 독립)</p>
              <p className="mt-1">
                task · product_domain · target_entities ·{" "}
                <span className="font-bold text-[#ebcb8b]">conditions</span>
              </p>
              <p>relations · sort · output_req</p>
              <p className="mt-2 text-[12.5px] text-[#a3be8c]">
                ✓ 1차 추출에서 빠진 &lsquo;장내&rsquo; 조건을 원문 대조로 자동 복구
              </p>
            </div>
            <div className="flex flex-col justify-center gap-1.5 rounded-xl border border-[#e0dfd6] bg-white p-4 text-[14px] md:col-span-5 dark:border-[#262a32] dark:bg-[#171a1f]">
              <p className="font-bold text-[#1F2D3A] dark:text-white">Wave Dispatch 병렬 실행</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">• RDB (수치/필터) + GraphDB (지분·관계)</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">• VectorDB (투자설명서 위험요인 근거)</p>
              <p className="text-[13px] font-semibold text-[#4682A9] dark:text-[#91C8E4]">
                서로 겹치지 않는 DB 조회는 동시에 실행
              </p>
            </div>
          </div>
        </div>
      );

    case "yaho-nl2sql":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 컴파일러 우선 + 실패 시 LLM 5단계 보완 (예상 질문 30건 비교)
          </p>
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
       Project 04: FIN문철 5개 Task 분류 & docstring 도구 정의
    ================================================================ */
    case "fin-task":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · 5개 Task로 먼저 분류해 도구 후보 축소 (전문 도구 13개)
          </p>
          <div className="flex flex-wrap gap-2 text-[14px]">
            {[
              "Task 1 · 주가/지수 조회 (도구 8개)",
              "Task 2 · 수치 조건 검색 (JSON)",
              "Task 3 · 기술적 지표 RSI/볼린저 (도구 5개)",
              "Task 4 · 모호한 질문 기준 제시 후 되묻기",
              "Task 5 · 투자 판단 종합 판결문",
            ].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e0dfd6] bg-white px-3.5 py-2 font-semibold text-[#1F2D3A] dark:border-[#262a32] dark:bg-[#171a1f] dark:text-[#eceee9]"
              >
                <Check className="h-4 w-4 text-[#4682A9]" />
                {t}
              </span>
            ))}
          </div>
        </div>
      );

    /* ================================================================
       Project 05: Kard-Toon ReAct 할인액 계산 & YOLO 4분할 말풍선
    ================================================================ */
    case "kardtoon-react":
      return (
        <div className="mt-5 rounded-2xl border border-[#e6e5dd] bg-[#f9f8f4] p-4 sm:p-5 dark:border-[#282d36] dark:bg-[#12151a]">
          <p className="mb-3 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
            Figure · ReAct 할인액 직접 계산 + YOLO 4분할 빈 칸 말풍선 배치
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl bg-[#181c24] p-4 font-mono-code text-[13.5px] leading-relaxed text-[#eceff4]">
              <p className="text-[#88c0d0]">// Thought → Action → Observation</p>
              <p className="mt-1">교통: 12,500원 × 5% = <span className="font-bold text-[#ebcb8b]">625원</span></p>
              <p>음식점: 40,000원 × 5% = <span className="font-bold text-[#ebcb8b]">2,000원</span></p>
              <p className="mt-1.5 text-[#a3be8c]">⇒ &ldquo;총 할인 금액 약 2,625원&rdquo; 근거 제시</p>
            </div>
            <div className="flex flex-col justify-center gap-1.5 rounded-xl border border-[#e0dfd6] bg-white p-4 text-[14px] dark:border-[#262a32] dark:bg-[#171a1f]">
              <p className="flex items-center gap-1.5 font-bold text-[#1F2D3A] dark:text-white">
                <Database className="h-4 w-4 text-[#4682A9]" />
                4컷 만화 말풍선 자동 배치 로직
              </p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">① YOLO 얼굴 감지 모델로 캐릭터 얼굴 위치 찾기</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">② 컷 이미지를 4등분해 얼굴이 없는 빈 칸 선택</p>
              <p className="text-[#4b5863] dark:text-[#c9ccd1]">③ 빈 칸 크기에 맞춰 대사 말풍선 자동 배치</p>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
