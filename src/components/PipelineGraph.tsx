"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  CornerDownRight,
  GitBranch,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Workflow,
} from "lucide-react";

interface PipelineGraphProps {
  slug: string;
  steps: string[];
  techStack: string[];
}

/**
 * 파이프라인 단계를 단순 나열 박스가 아닌
 * 노드·분기·루프·병렬 흐름이 한눈에 보이는 그래프 형태로 시각화합니다.
 */
export function PipelineGraph({ slug, steps, techStack }: PipelineGraphProps) {
  return (
    <div className="rounded-[22px] border border-[#dcdcd4] bg-white p-6 sm:p-7 dark:border-[#2a2e35] dark:bg-[#171a1f]">
      {slug === "ptkorea-ai-agent" ? (
        <PtkoreaLangGraph />
      ) : slug === "naverblog-mcp" ? (
        <NaverBlogMcpGraph />
      ) : slug === "somachat" ? (
        <SomaChatGraph />
      ) : slug === "geumyung-yaho" ? (
        <YahoGraph />
      ) : slug === "fin-muncheol" ? (
        <FinMuncheolGraph />
      ) : slug === "kard-toon" ? (
        <KardToonGraph />
      ) : (
        <GenericNodeTrack steps={steps} />
      )}

      {/* 하단 기술 스택 스트립 */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#ecece4] pt-4 dark:border-[#262a32]">
        <span className="mr-1 inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#6E7A84]">
          <Workflow className="h-4 w-4" />
          STACK
        </span>
        {techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-[#eef6fb] px-3 py-1 text-[13.5px] font-semibold text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =====================================================================
   PTKOREA 전용: LangGraph 조건부 분기 + DB 선택 + CoT 4단계 O/X 그래프
===================================================================== */
function PtkoreaLangGraph() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
          <GitBranch className="h-4 w-4" />
          LangGraph 실행 흐름도 (질문 유형별 분기 · Tool Calling · 근거 검증)
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4682A9]" />
            기본 흐름
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-dashed border-[#4682A9]" />
            조건부 분기
          </span>
        </div>
      </div>

      {/* 그래프 캔버스 (도트 배경) */}
      <div
        className="relative overflow-x-auto rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
        style={{
          backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="mx-auto flex max-w-[760px] flex-col items-center">
          {/* Node 1: 사용자 질문 */}
          <div className="flex items-center gap-2.5 rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white shadow-sm dark:bg-[#2a3b4e]">
            <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
            사용자 질문 입력 (Streamlit)
          </div>

          <VerticalConnector />

          {/* Node 2: 질문 유형 분류 */}
          <div className="w-full max-w-[420px] rounded-2xl border-2 border-[#4682A9] bg-white px-5 py-3 text-center shadow-sm dark:border-[#749BC2] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
              NODE 01 · classify_question
            </p>
            <p className="mt-0.5 text-[15.5px] font-extrabold text-[#1F2D3A] dark:text-white">
              질문 유형 분류
            </p>
            <p className="mt-0.5 text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">
              최근 3턴 대화를 참고해 단어형 · 이어지는 질문 · 일반 질문 구분
            </p>
          </div>

          {/* 조건부 분기선 (2갈래) */}
          <div className="relative flex w-full max-w-[560px] items-start justify-center pt-1">
            <div className="grid w-full grid-cols-1 gap-4 pt-3 sm:grid-cols-2 sm:gap-6">
              {/* 왼쪽 분기: 재작성 경로 */}
              <div className="flex flex-col items-center">
                <span className="rounded-full bg-[#e3eff6] px-3 py-0.5 text-[12.5px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                  단어형 / 이어지는 질문
                </span>
                <div className="h-4 w-0.5 border-l-2 border-dashed border-[#4682A9]" />
                <div className="w-full rounded-2xl border-2 border-dashed border-[#4682A9] bg-[#eef6fb] px-4 py-3 text-center dark:border-[#749BC2] dark:bg-[#162230]">
                  <p className="font-mono-code text-[12px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                    NODE 02 · rewrite_query
                  </p>
                  <p className="mt-0.5 text-[15px] font-bold text-[#1F2D3A] dark:text-white">
                    질문 다듬기 (재작성)
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#4b5863] dark:text-[#b2b7be]">
                    문맥을 살려 검색용 완전한 문장으로 변환
                  </p>
                </div>
              </div>

              {/* 오른쪽 분기: 바로 통과 경로 */}
              <div className="flex flex-col items-center justify-center">
                <span className="rounded-full bg-[#ecece4] px-3 py-0.5 text-[12.5px] font-bold text-[#4b5863] dark:bg-[#232830] dark:text-[#c9ccd1]">
                  일반 완결 질문
                </span>
                <div className="h-4 w-0.5 bg-[#9aa8b4]" />
                <div className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#dcdcd4] bg-white/90 px-4 py-4 text-center text-[14px] font-bold text-[#5E6B76] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#b2b7be]">
                  <CornerDownRight className="h-4 w-4 text-[#4682A9]" />
                  재작성 생략 · 바로 검색 단계로 이동
                </div>
              </div>
            </div>
          </div>

          <VerticalConnector label="합류" />

          {/* Node 3: DB 도구 선택 + Rerank (가로 2단계 연결) */}
          <div className="grid w-full max-w-[680px] grid-cols-1 items-center gap-3 sm:grid-cols-11">
            <div className="rounded-2xl border border-[#dcdcd4] bg-white px-4 py-3.5 text-center shadow-sm sm:col-span-5 dark:border-[#2a2e35] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                NODE 03 · call_tool (Tool Calling)
              </p>
              <p className="mt-0.5 text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
                @tool · bind_tools DB 선택
              </p>
              <div className="mt-2 flex justify-center gap-1.5 text-[12.5px] font-semibold">
                <span className="rounded-md bg-[#f1f0e8] px-2.5 py-0.5 text-[#1F2D3A] dark:bg-[#22262e] dark:text-[#eceee9]">
                  교육 DB @tool
                </span>
                <span className="rounded-md bg-[#f1f0e8] px-2.5 py-0.5 text-[#1F2D3A] dark:bg-[#22262e] dark:text-[#eceee9]">
                  보안 DB @tool
                </span>
              </div>
            </div>

            <div className="flex justify-center sm:col-span-1">
              <ArrowRight className="hidden h-5 w-5 text-[#4682A9] sm:block" />
              <ArrowDown className="h-5 w-5 text-[#4682A9] sm:hidden" />
            </div>

            <div className="rounded-2xl border border-[#dcdcd4] bg-white px-4 py-3.5 text-center shadow-sm sm:col-span-5 dark:border-[#2a2e35] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                NODE 04 · act_tool
              </p>
              <p className="mt-0.5 text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
                도구 실행 · KURE-v1 → Rerank
              </p>
              <p className="mt-1 text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">
                후보 5건 검색 후 상위 3건 선별
              </p>
            </div>
          </div>

          <VerticalConnector />

          {/* Node 4: CoT 4단계 O/X 판단 */}
          <div className="w-full max-w-[520px] rounded-2xl border-2 border-[#1F2D3A] bg-[#181c24] px-5 py-3.5 text-center text-white shadow-sm dark:border-[#749BC2]">
            <p className="font-mono-code text-[12px] font-bold text-[#91C8E4]">
              NODE 05 · gen_final_answer (CoT 4단계)
            </p>
            <p className="mt-0.5 text-[15.5px] font-extrabold">
              문서별 관련성 O / X 판단 후 근거 확인
            </p>
          </div>

          {/* 최종 결과 2갈래 */}
          <div className="grid w-full max-w-[600px] grid-cols-1 gap-4 pt-3 sm:grid-cols-2 sm:gap-6">
            <div className="flex flex-col items-center">
              <span className="rounded-full bg-[#dff3e4] px-3 py-0.5 text-[12.5px] font-bold text-[#1d6b3c] dark:bg-[#163123] dark:text-[#7ee2a8]">
                근거 문서 있음 (O)
              </span>
              <div className="h-3.5 w-0.5 bg-[#3e9b64]" />
              <div className="w-full rounded-2xl border border-[#b7dfc3] bg-[#eefaf1] px-4 py-3 text-center dark:border-[#264b35] dark:bg-[#13241b]">
                <p className="text-[14.5px] font-extrabold text-[#184c2c] dark:text-[#9be7b9]">
                  출처·안내 이미지 포함 답변
                </p>
                <p className="mt-0.5 text-[13px] text-[#356347] dark:text-[#86c29d]">
                  Streamlit 출력 &amp; PostgreSQL 로그 저장
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <span className="rounded-full bg-[#fde8e4] px-3 py-0.5 text-[12.5px] font-bold text-[#9e3422] dark:bg-[#381d19] dark:text-[#f7a89a]">
                근거 문서 없음 (X)
              </span>
              <div className="h-3.5 w-0.5 bg-[#cc6857]" />
              <div className="w-full rounded-2xl border border-[#f0c5bc] bg-[#fff4f2] px-4 py-3 text-center dark:border-[#4c2822] dark:bg-[#241614]">
                <p className="text-[14.5px] font-extrabold text-[#8a2c1c] dark:text-[#f7a89a]">
                  답변 중단 · 환각 차단
                </p>
                <p className="mt-0.5 text-[13px] text-[#9b4b3e] dark:text-[#d69185]">
                  추측 답변 대신 담당 부서 문의 안내
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   SomaChat 전용: 4경로 분기 + Neo4j→Pinecone 순차 연계 + Judge 0.7 재검색 루프 + Slack 조건 분기
===================================================================== */
function SomaChatGraph() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
          <GitBranch className="h-4 w-4" />
          LangGraph Agentic RAG 흐름도 (4경로 분기 · 재검색 루프 · Slack 조건 분기)
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4682A9]" />
            기본 흐름
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-dashed border-[#4682A9]" />
            조건부 분기 · 연계
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3 w-3 text-[#d97706]" />
            재검색 루프
          </span>
        </div>
      </div>

      <div
        className="relative overflow-x-auto rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
        style={{
          backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="mx-auto flex max-w-[780px] flex-col items-center">
          {/* 1. 입력 */}
          <div className="flex items-center gap-2.5 rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white shadow-sm dark:bg-[#2a3b4e]">
            <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
            의료진 한국어 질문 입력 (Streamlit)
          </div>

          <VerticalConnector />

          {/* 2. 4경로 Router Agent */}
          <div className="w-full max-w-[660px] rounded-2xl border-2 border-[#4682A9] bg-white px-5 py-3.5 text-center shadow-sm dark:border-[#749BC2] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
              ROUTER AGENT · Few-shot JSON 의도 분류
            </p>
            <p className="mt-0.5 text-[15.5px] font-extrabold text-[#1F2D3A] dark:text-white">
              질문 성격에 따라 4가지 조회 경로로 동적 분기
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {[
                { num: "①", label: "환자 기록 단독 조회" },
                { num: "②", label: "의학 문헌 단독 조회" },
                { num: "③", label: "병렬 조회" },
                { num: "④", label: "순차 조회" },
              ].map((route) => (
                <span
                  key={route.label}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#d6e6f0] bg-[#eef6fb] px-2 py-1 text-[12px] font-bold text-[#2d6285] dark:border-[#283c52] dark:bg-[#162230] dark:text-[#91C8E4]"
                >
                  <span className="text-[#4682A9] dark:text-[#7dd3fc]">{route.num}</span>
                  <span>{route.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 4경로 분기선 (좌 Neo4j / 우 PineconeDB) */}
          <div className="grid w-full max-w-[760px] grid-cols-1 items-stretch gap-3 pt-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            {/* 왼쪽: Neo4j MCP (환자 기록) */}
            <div className="flex flex-col items-center">
              <span className="rounded-full bg-[#e3eff6] px-2.5 py-0.5 text-[11.5px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                ① 단독 · ③ 병렬 · ④ 선행
              </span>
              <div className="h-3 w-0.5 bg-[#749BC2]" />
              <div className="flex w-full flex-1 flex-col justify-center rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
                <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  Neo4j MCP · GraphDB
                </p>
                <p className="mt-1 text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
                  환자 임상 기록 조회
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                  이름·ID로 특정된 환자의 진단·수술·마취 이력 조회
                </p>
              </div>
            </div>

            {/* 가운데: 순차 조회 가로 연계 화살표 (Neo4j → PineconeDB) */}
            <div className="flex flex-col items-center justify-center px-1 py-1 md:pt-7">
              <span className="rounded-full border border-dashed border-[#4682A9] bg-[#eef6fb] px-2.5 py-0.5 text-center text-[11.5px] font-extrabold whitespace-nowrap text-[#2d6285] dark:border-[#749BC2] dark:bg-[#162230] dark:text-[#91C8E4]">
                ④ 순차 연계
              </span>
              <div className="mt-1.5 hidden w-20 items-center justify-center md:flex">
                <div className="h-0.5 flex-1 border-t-2 border-dashed border-[#4682A9]" />
                <ArrowRight className="-ml-1 h-4 w-4 shrink-0 text-[#4682A9]" />
              </div>
              <ArrowDown className="mt-1 h-4 w-4 text-[#4682A9] md:hidden" />
              <span className="mt-1 text-center text-[11px] font-medium whitespace-nowrap text-[#6E7A84] dark:text-[#9aa0a8]">
                진단명 기반 질의 생성
              </span>
            </div>

            {/* 오른쪽: PineconeDB MCP (의학 문헌) */}
            <div className="flex flex-col items-center">
              <span className="rounded-full bg-[#e3eff6] px-2.5 py-0.5 text-[11.5px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                ② 단독 · ③ 병렬 · ④ 후행
              </span>
              <div className="h-3 w-0.5 bg-[#749BC2]" />
              <div className="flex w-full flex-1 flex-col justify-center rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
                <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  PineconeDB MCP · VectorDB
                </p>
                <p className="mt-1 text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
                  영문 의학 문헌 검색
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                  PubMed 초록 2.6만 건 + 소아마취 논문 95건 검색
                </p>
              </div>
            </div>
          </div>

          <VerticalConnector label="검색 결과 검증 진입" />

          {/* 3. 동적 피드백 루프 영역: LLM-as-a-Judge ⇄ 3단계 영문 의학 질의 재작성 */}
          <div className="w-full max-w-[760px] rounded-2xl border border-[#d6e6f0] bg-white/80 p-4 dark:border-[#283c52] dark:bg-[#151a22]">
            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              {/* 왼쪽: Judge 채점 노드 */}
              <div className="flex h-full flex-col justify-center rounded-2xl border-2 border-[#1F2D3A] bg-[#181c24] px-4 py-4 text-center text-white shadow-sm dark:border-[#749BC2]">
                <p className="font-mono-code text-[11.5px] font-bold text-[#91C8E4]">
                  LLM-AS-A-JUDGE · 가중 채점
                </p>
                <p className="mt-1 text-[15px] font-extrabold">
                  검색 문헌 품질 평가 (기준 0.7 이상)
                </p>
                <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 font-mono-code text-[11.5px]">
                  <span className="rounded bg-white/10 px-2 py-0.5 whitespace-nowrap text-[#d8dee9]">
                    관련성 0.2
                  </span>
                  <span className="rounded bg-[#ebcb8b]/20 px-2 py-0.5 font-bold whitespace-nowrap text-[#ebcb8b]">
                    사실 일치 0.5
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 whitespace-nowrap text-[#d8dee9]">
                    완전성 0.3
                  </span>
                </div>
              </div>

              {/* 가운데: 양방향 루프 화살표 */}
              <div className="flex flex-row items-center justify-center gap-4 px-1 md:flex-col md:gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#fef3c7] px-2.5 py-1 text-[11.5px] font-extrabold whitespace-nowrap text-[#b45309] dark:bg-[#332712] dark:text-[#fbbf24]">
                  <span>0.7 미만</span>
                  <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 md:block" />
                  <ArrowDown className="h-3.5 w-3.5 shrink-0 md:hidden" />
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-[#e8f2f8] px-2.5 py-1 text-[11.5px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                  <ArrowLeft className="hidden h-3.5 w-3.5 shrink-0 md:block" />
                  <ArrowUp className="h-3.5 w-3.5 shrink-0 md:hidden" />
                  <span>재검색</span>
                </div>
              </div>

              {/* 오른쪽: 3단계 질의 재작성 루프 노드 */}
              <div className="flex h-full flex-col justify-center rounded-2xl border-2 border-dashed border-[#d97706]/70 bg-[#fffbeb] px-4 py-3.5 text-left dark:border-[#f59e0b]/50 dark:bg-[#241d11]">
                <p className="flex items-center gap-1.5 font-mono-code text-[11.5px] font-extrabold text-[#b45309] dark:text-[#fbbf24]">
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                  재검색 루프 (최대 3회)
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                  3단계 영문 의학 질의 재작성
                </p>
                <ol className="mt-1.5 space-y-0.5 text-[12.5px] font-medium text-[#5E6B76] dark:text-[#d0c3ab]">
                  <li>1차 · 소아마취 전문 번역</li>
                  <li>2차 · NIH 소아 용어 표준화</li>
                  <li>3차 · 검색 표현 재구성 → 재검색</li>
                </ol>
              </div>
            </div>
          </div>

          {/* 4. Judge 통과 vs 3회 미달 2갈래 분기 */}
          <div className="grid w-full max-w-[740px] grid-cols-1 gap-4 pt-3 md:grid-cols-12">
            {/* 통과 경로 (좌측 8칸 → 답변 생성 + Slack 분기까지 이어짐) */}
            <div className="flex flex-col items-center md:col-span-8">
              <span className="rounded-full bg-[#dff3e4] px-3 py-0.5 text-[12px] font-bold text-[#1d6b3c] dark:bg-[#163123] dark:text-[#7ee2a8]">
                0.7 이상 통과 · 환자 기록(Neo4j) 합류
              </span>
              <div className="h-3 w-0.5 bg-[#3e9b64]" />

              <div className="w-full rounded-2xl border border-[#b7dfc3] bg-[#eefaf1] px-4 py-3 text-center dark:border-[#264b35] dark:bg-[#13241b]">
                <p className="inline-flex items-center gap-1.5 text-[14.5px] font-extrabold text-[#184c2c] dark:text-[#9be7b9]">
                  <CheckCircle2 className="h-4 w-4" />
                  근거·출처 통합 답변 생성 (GPT-4)
                </p>
              </div>

              <VerticalConnector label="Slack 공유 요청 판단" />

              {/* 하단 조건 분기: 화면 출력 vs Slack MCP 전송 */}
              <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#dcdcd4] bg-white px-3.5 py-2.5 text-center dark:border-[#2a2e35] dark:bg-[#171a1f]">
                  <span className="text-[11px] font-bold text-[#6E7A84] dark:text-[#9aa0a8]">
                    일반 조회 질문
                  </span>
                  <p className="mt-0.5 text-[13.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                    Streamlit 답변 출력
                  </p>
                  <p className="text-[11.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
                    멀티턴 대화 이력 유지
                  </p>
                </div>

                <div className="rounded-xl border-2 border-dashed border-[#4682A9] bg-[#eef6fb] px-3.5 py-2.5 text-center dark:border-[#749BC2] dark:bg-[#162230]">
                  <span className="text-[11px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                    &ldquo;보내줘&rdquo; 공유 요청 시
                  </span>
                  <p className="mt-0.5 text-[13.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                    Slack MCP 자동 전송
                  </p>
                  <p className="text-[11.5px] text-[#2d6285] dark:text-[#91C8E4]">
                    수신자 ID 조회 → 담당자 멘션
                  </p>
                </div>
              </div>
            </div>

            {/* 3회 미달 경로 (우측 4칸: 환각 차단 안전 출구) */}
            <div className="flex flex-col items-center md:col-span-4">
              <span className="rounded-full bg-[#fde8e4] px-3 py-0.5 text-[12px] font-bold text-[#9e3422] dark:bg-[#381d19] dark:text-[#f7a89a]">
                3회 연속 0.7 미만
              </span>
              <div className="h-3 w-0.5 border-l-2 border-dashed border-[#cc6857]" />
              <div className="flex w-full flex-1 flex-col items-center justify-center rounded-2xl border border-[#f0c5bc] bg-[#fff4f2] px-4 py-4 text-center dark:border-[#4c2822] dark:bg-[#241614]">
                <ShieldAlert className="h-5 w-5 text-[#b93824] dark:text-[#f7a89a]" />
                <p className="mt-1.5 text-[14.5px] font-extrabold text-[#8a2c1c] dark:text-[#f7a89a]">
                  근거 부족 안내 · 환각 차단
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#9b4b3e] dark:text-[#d69185]">
                  추측 답변을 생성하지 않고 검색된 근거가 부족함을 솔직히 안내
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Project 01 · naverblog-mcp 전용:
   병렬 MCP 수집 + Claude↔Gemini 교차 검증 루프 + Canva/Playwright 발행 차단 안전 경계
===================================================================== */
function NaverBlogMcpGraph() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
          <GitBranch className="h-4 w-4" />
          멀티 에이전트 MCP 파이프라인 (병렬 수집 · 교차 검증 루프 · 발행 차단 경계)
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4682A9]" />
            병렬 수집 · 실행
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3 w-3 text-[#d97706]" />
            검증 · 재작성 루프
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-[#b93824]" />
            안전 경계
          </span>
        </div>
      </div>

      <div
        className="relative overflow-x-auto rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
        style={{
          backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="mx-auto flex max-w-[760px] flex-col items-center">
          {/* 1. 사용자 요청 */}
          <div className="flex items-center gap-2.5 rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white shadow-sm dark:bg-[#2a3b4e]">
            <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
            Claude Desktop 요청 (&ldquo;날짜·장소 사진으로 블로그 글 써줘&rdquo;)
          </div>

          <VerticalConnector label="FastMCP 39개 도구 (blog 프로필 34개) · 병렬 자료 수집" />

          {/* 2. 3종 병렬 MCP 수집 */}
          <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-[#c8dfec] bg-white p-3.5 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                Google Drive MCP
              </p>
              <p className="mt-0.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                사진 512px 1차 스캔
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                메뉴판·가격표 등 작은 글씨만 1024px 선택 확대 (토큰 -75%)
              </p>
            </div>

            <div className="rounded-2xl border border-[#c8dfec] bg-white p-3.5 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                Naver · Chrome MCP
              </p>
              <p className="mt-0.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                키워드·AI 브리핑 분석
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                키워드 10~15개 표 보고 · 상위 10개 글 &amp; 체험단 7곳 배너 수집
              </p>
            </div>

            <div className="rounded-2xl border border-[#c8dfec] bg-white p-3.5 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                YouTube 전략 캐시
              </p>
              <p className="mt-0.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                최신 운영 가이드 반영
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                3일 주기 자동 갱신된 youtube_guide.md(부록 C) 우선 반영
              </p>
            </div>
          </div>

          <VerticalConnector label="지휘자(Claude) ↔ 단일 집필자(Gemini 4 Neon) 오케스트레이션" />

          {/* 3. 멀티 에이전트 집필 & 교차 검증 루프 */}
          <div className="w-full rounded-2xl border border-[#d6e6f0] bg-white/85 p-4 dark:border-[#283c52] dark:bg-[#151a22]">
            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <div className="flex h-full flex-col justify-center rounded-2xl border-2 border-[#4682A9] bg-[#eef6fb] px-4 py-3.5 text-center dark:border-[#749BC2] dark:bg-[#162230]">
                <p className="font-mono-code text-[11.5px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                  SUB-AGENT · SINGLE WRITER
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                  격리 토의 → Gemini 4 Neon 단일 집필
                </p>
                <p className="mt-1 text-[12px] leading-snug text-[#4b5863] dark:text-[#b2b7be]">
                  협찬·비협찬 제목 이원화 합의 후 서론~결론 일괄 작성 (최대 2회)
                </p>
              </div>

              <div className="flex flex-row items-center justify-center gap-3 px-1 md:flex-col md:gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#e8f2f8] px-2.5 py-1 text-[11.5px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                  <span>초안 검수</span>
                  <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 md:block" />
                  <ArrowDown className="h-3.5 w-3.5 shrink-0 md:hidden" />
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-[#fef3c7] px-2.5 py-1 text-[11.5px] font-extrabold whitespace-nowrap text-[#b45309] dark:bg-[#332712] dark:text-[#fbbf24]">
                  <ArrowLeft className="hidden h-3.5 w-3.5 shrink-0 md:block" />
                  <ArrowUp className="h-3.5 w-3.5 shrink-0 md:hidden" />
                  <span>수정 토의·재집필</span>
                </div>
              </div>

              <div className="flex h-full flex-col justify-center rounded-2xl border-2 border-[#1F2D3A] bg-[#181c24] px-4 py-3.5 text-left text-white dark:border-[#749BC2]">
                <p className="font-mono-code text-[11.5px] font-bold text-[#91C8E4]">
                  CODE CONTRACT · CLAUDE
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold">
                  기계적 코드 검증 &amp; 최종 검토
                </p>
                <ul className="mt-1.5 space-y-0.5 text-[12px] text-[#d8dee9]">
                  <li>• 표절 85%+ · 사진 캡션 · 협찬 배너 · fill 3줄 검사</li>
                  <li>• token_ledger로 도구·이미지 토큰 실측 기록</li>
                </ul>
              </div>
            </div>
          </div>

          <VerticalConnector label="검증 통과 · 채널별 안전 후처리" />

          {/* 4. 병렬 마무리: Canva 썸네일 & Playwright 임시저장(발행 차단) & Instagram 로컬 스테이징 */}
          <div className="grid w-full grid-cols-1 gap-3.5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                Canva MCP
              </p>
              <p className="mt-0.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                반반 6안 · 120초 터널 제작
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                2~4장 개별 에셋 업로드·외부 레퍼런스 10건 → 썸네일/ 저장
              </p>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-[#cc6857] bg-[#fff8f6] p-4 text-center shadow-sm dark:border-[#7f362c] dark:bg-[#221614]">
              <p className="inline-flex items-center gap-1 rounded-full bg-[#fde8e4] px-2.5 py-0.5 font-mono-code text-[10.5px] font-extrabold text-[#9e3422] dark:bg-[#381d19] dark:text-[#f7a89a]">
                <Lock className="h-3 w-3" />
                발행 이중 차단
              </p>
              <p className="mt-1.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                Playwright 네이버 임시저장
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#7a3c32] dark:text-[#d69185]">
                dry_run 검증 후 임시저장 완료(saved)까지만 자동 실행
              </p>
            </div>

            <div className="rounded-2xl border border-[#d6c8ec] bg-[#faf7fd] p-4 text-center shadow-sm dark:border-[#3c2d52] dark:bg-[#1a1624]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#6e46a9] dark:text-[#c4a6f2]">
                Instagram /insta (선택)
              </p>
              <p className="mt-0.5 text-[14px] font-extrabold text-[#1F2D3A] dark:text-white">
                격리 로컬 렌더 · 스테이징
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#b2a8c2]">
                5종 로테이션·해시태그 5개·EXIF 제거 → _insta_ready/ 저장
              </p>
            </div>
          </div>

          <VerticalConnector />

          {/* 5. Human-in-the-Loop 최종 승인 */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#b7dfc3] bg-[#eefaf1] px-5 py-2.5 text-center text-[14px] font-extrabold text-[#184c2c] dark:border-[#264b35] dark:bg-[#13241b] dark:text-[#9be7b9]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            V-Model 4계층 무결성 검증 (L1~L4 · 자동 21종 PASS) → 사람이 검수 후 직접 발행·게시
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Project 03 · 금융야호! 전용:
   질문 의도 7가지 요소 추출·교정 + 의존성 기반 병렬·순차 스케줄러 + 3종 DB & 2단 NL2SQL 보완
===================================================================== */
function YahoGraph() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
          <GitBranch className="h-4 w-4" />
          Hybrid DB Query Agent 흐름도 (질문 의도 교정 · 단계별 병렬 조회 · 2단 NL2SQL 보완)
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4682A9]" />
            독립 조회 병렬 실행
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3 w-3 text-[#d97706]" />
            실패 시 LLM 5단계 보완
          </span>
        </div>
      </div>

      <div
        className="relative overflow-x-auto rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
        style={{
          backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="mx-auto flex max-w-[760px] flex-col items-center">
          {/* 1. 복합 금융 질문 입력 */}
          <div className="flex items-center gap-2.5 rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white shadow-sm dark:bg-[#2a3b4e]">
            <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
            복합 금융 질문 입력 (수치 · 지분 관계 · 위험요인 혼합)
          </div>

          <VerticalConnector />

          {/* 2. 질문 의도 7가지 요소 구조화 → LLM-as-a-Judge 원문 대조 교정 */}
          <div className="grid w-full grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="flex flex-col justify-center rounded-2xl border border-[#dcdcd4] bg-white px-4 py-3.5 text-center shadow-sm dark:border-[#2a2e35] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                질문 의도 분해 · DB 스키마 독립
              </p>
              <p className="mt-0.5 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                7가지 질문 요소로 구조화
              </p>
              <p className="mt-1 text-[11.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
                목적 · 상품군 · 대상 · 필터 조건 · 관계 · 정렬 · 답변 형식
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-1">
              <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                원문 대조
              </span>
              <ArrowRight className="mt-1 hidden h-4 w-4 text-[#4682A9] md:block" />
              <ArrowDown className="mt-1 h-4 w-4 text-[#4682A9] md:hidden" />
            </div>

            <div className="flex flex-col justify-center rounded-2xl border-2 border-[#4682A9] bg-[#eef6fb] px-4 py-3.5 text-center shadow-sm dark:border-[#749BC2] dark:bg-[#162230]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                LLM-AS-A-JUDGE · 조건 교정
              </p>
              <p className="mt-0.5 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                누락 조건 자동 복구
              </p>
              <p className="mt-1 text-[12px] text-[#2d6285] dark:text-[#91C8E4]">
                1차 추출에서 빠진 &lsquo;장내&rsquo; 등 핵심 필터 조건 복원
              </p>
            </div>
          </div>

          <VerticalConnector />

          {/* 3. 의존성 기반 실행 스케줄러 */}
          <div className="w-full max-w-[600px] rounded-2xl border-2 border-[#1F2D3A] bg-[#181c24] px-5 py-3 text-center text-white shadow-sm dark:border-[#749BC2]">
            <p className="font-mono-code text-[11.5px] font-bold text-[#91C8E4]">
              단계별 병렬·순차 실행 스케줄러
            </p>
            <p className="mt-0.5 text-[15px] font-extrabold">
              DB 간 선후 의존성 분석 → 독립 조회는 동시 실행 · 연계 조회는 순차 전달
            </p>
          </div>

          <VerticalConnector label="1단계 병렬 조회 ⇄ 2단계 선행 결과 연계" />

          {/* 4. 3종 DB 조회 (가운데 RDB 내부에 2단 NL2SQL Fallback 분기 시각화) */}
          <div className="grid w-full grid-cols-1 items-stretch gap-3 md:grid-cols-12">
            {/* GraphDB */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm md:col-span-3 dark:border-[#283c52] dark:bg-[#171a1f]">
              <div>
                <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  GraphDB
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                  기업 지분·관계 조회
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  4개 금융상품군 온톨로지 기반 자회사·편입 관계 탐색
                </p>
              </div>
              <span className="mt-3 inline-block rounded-lg bg-[#f4f3ec] px-2 py-1 text-[11px] font-semibold text-[#5E6B76] dark:bg-[#12151a] dark:text-[#9aa0a8]">
                선행 엔티티 → RDB 전달
              </span>
            </div>

            {/* RDB: 2단 NL2SQL 내부 Fallback 흐름 */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#4682A9] bg-white p-4 shadow-sm md:col-span-6 dark:border-[#749BC2] dark:bg-[#171a1f]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  RDB · 2단 NL2SQL 엔진
                </span>
                <span className="rounded-full bg-[#dff3e4] px-2 py-0.5 font-mono-code text-[11px] font-extrabold text-[#1d6b3c] dark:bg-[#163123] dark:text-[#7ee2a8]">
                  28 / 30건
                </span>
              </div>

              <div className="mt-2.5 space-y-2">
                <div className="rounded-xl border border-[#d6e6f0] bg-[#eef6fb] px-3 py-2 text-center dark:border-[#283c52] dark:bg-[#162230]">
                  <p className="text-[13px] font-extrabold text-[#1F2D3A] dark:text-white">
                    1차 · 규칙 기반 컴파일러 우선 실행
                  </p>
                  <p className="text-[11.5px] text-[#2d6285] dark:text-[#91C8E4]">
                    정형 SQL 고속 생성 · 성공 시 즉시 반환
                  </p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold text-[#b45309] dark:text-[#fbbf24]">
                  <ArrowDown className="h-3.5 w-3.5" />
                  <span>컴파일 실패 시 (에러 로그 + 실제 컬럼 목록 첨부)</span>
                </div>

                <div className="rounded-xl border-2 border-dashed border-[#d97706]/70 bg-[#fffbeb] px-3 py-2 text-center dark:border-[#f59e0b]/50 dark:bg-[#241d11]">
                  <p className="text-[13px] font-extrabold text-[#1F2D3A] dark:text-white">
                    2차 · LLM 5단계 보완 (Fallback)
                  </p>
                  <p className="text-[11.5px] text-[#7c5310] dark:text-[#e6c384]">
                    테이블 매핑 → 컬럼 선택 → 초안 → SQL → 에러 재시도
                  </p>
                </div>
              </div>
            </div>

            {/* VectorDB */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm md:col-span-3 dark:border-[#283c52] dark:bg-[#171a1f]">
              <div>
                <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                  VectorDB
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                  투자설명서 근거 검색
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-[#5E6B76] dark:text-[#9aa0a8]">
                  대상 상품의 핵심 위험요인·투자 약관 원문 발췌
                </p>
              </div>
              <span className="mt-3 inline-block rounded-lg bg-[#f4f3ec] px-2 py-1 text-[11px] font-semibold text-[#5E6B76] dark:bg-[#12151a] dark:text-[#9aa0a8]">
                원문 근거 청크 확보
              </span>
            </div>
          </div>

          <VerticalConnector />

          {/* 5. 최종 종합 답변 */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#b7dfc3] bg-[#eefaf1] px-5 py-2.5 text-center text-[14px] font-extrabold text-[#184c2c] dark:border-[#264b35] dark:bg-[#13241b] dark:text-[#9be7b9]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            3종 DB 결과(수치 · 관계 · 투자설명서 원문) 종합 → 근거 기반 금융 답변 생성
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Project 04 · FIN문철 : 투자대법관 전용:
   5개 Task 선분류 + 전문 도구 13개 & Redis 캐시 + 모호한 질문 되묻기 분기
===================================================================== */
function FinMuncheolGraph() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
          <GitBranch className="h-4 w-4" />
          Decision Task 주식 비서 흐름도 (5개 Task 선분류 · Redis 캐시 · 모호성 되묻기)
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4682A9]" />
            정량 도구 실행
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5 text-[#d97706]" />
            모호 질문 되묻기
          </span>
        </div>
      </div>

      <div
        className="relative overflow-x-auto rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
        style={{
          backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="mx-auto flex max-w-[760px] flex-col items-center">
          {/* 1. 입력 */}
          <div className="flex items-center gap-2.5 rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white shadow-sm dark:bg-[#2a3b4e]">
            <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
            투자자 자연어 질문 → FastAPI 엔드포인트 (Docker · NCloud)
          </div>

          <VerticalConnector />

          {/* 2. 5개 Task 선분류 라우터 */}
          <div className="w-full max-w-[660px] rounded-2xl border-2 border-[#4682A9] bg-white px-5 py-3.5 text-center shadow-sm dark:border-[#749BC2] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
              DECISION TASK ROUTER · HyperCLOVA X (4단 TASK_ROUTER_PROMPT)
            </p>
            <p className="mt-0.5 text-[15.5px] font-extrabold text-[#1F2D3A] dark:text-white">
              질문을 먼저 5개 Task로 분류해 도구 후보 축소 (13개 → 최대 8개)
            </p>
          </div>

          {/* 3. 정량 실행 경로(좌 8칸) vs 모호 질문 되묻기 분기(우 4칸) */}
          <div className="grid w-full grid-cols-1 gap-4 pt-4 md:grid-cols-12">
            {/* 왼쪽 8칸: Task 1, 2, 3, 5 정량 도구 실행 */}
            <div className="flex flex-col items-center md:col-span-8">
              <span className="rounded-full bg-[#e3eff6] px-3 py-0.5 text-[12px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                Task 1 · 2 · 3 · 5 (명확한 조회·조건·지표·판단 질문)
              </span>
              <div className="h-3 w-0.5 bg-[#749BC2]" />

              <div className="w-full rounded-2xl border border-[#d6e6f0] bg-white p-4 shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
                {/* 4개 Task 칩 */}
                <div className="grid grid-cols-2 gap-1.5 text-center text-[11.5px] font-bold">
                  <span className="rounded-lg bg-[#eef6fb] px-2 py-1 text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]">
                    T1 · 주가/지수 (8개)
                  </span>
                  <span className="rounded-lg bg-[#eef6fb] px-2 py-1 text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]">
                    T2 · 수치 조건 검색
                  </span>
                  <span className="rounded-lg bg-[#eef6fb] px-2 py-1 text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]">
                    T3 · RSI·볼린저 (5개)
                  </span>
                  <span className="rounded-lg bg-[#eef6fb] px-2 py-1 text-[#2d6285] dark:bg-[#162230] dark:text-[#91C8E4]">
                    T5 · 투자 판단 종합
                  </span>
                </div>

                {/* 도구 실행 ↔ Redis 캐시 */}
                <div className="mt-3 grid grid-cols-1 items-center gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                  <div className="rounded-xl border border-[#dcdcd4] bg-[#faf9f5] p-3 text-center dark:border-[#2a2e35] dark:bg-[#12151a]">
                    <p className="font-mono-code text-[11px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                      표준 Docstring 도구
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                      Python 전문 도구 호출
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
                      종목·날짜(YYYY-MM-DD) 검증 &amp; 지표 직접 계산
                    </p>
                  </div>

                  <div className="flex flex-row items-center justify-center gap-1 text-[11px] font-bold whitespace-nowrap text-[#4682A9] sm:flex-col dark:text-[#91C8E4]">
                    <ArrowRight className="hidden h-3.5 w-3.5 sm:block" />
                    <span>시세 조회</span>
                    <ArrowLeft className="hidden h-3.5 w-3.5 sm:block" />
                  </div>

                  <div className="rounded-xl border border-[#c8dfec] bg-[#181c24] p-3 text-center text-white dark:border-[#283c52]">
                    <p className="font-mono-code text-[11px] font-bold text-[#91C8E4]">
                      Redis Cache
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-extrabold">
                      19개월 시세 사전 적재
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#c9d3dd]">
                      2024.01~2025.07 · 외부 지연 차단
                    </p>
                  </div>
                </div>
              </div>

              <VerticalConnector />

              <div className="w-full rounded-2xl border border-[#b7dfc3] bg-[#eefaf1] px-4 py-3 text-center dark:border-[#264b35] dark:bg-[#13241b]">
                <p className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#184c2c] dark:text-[#9be7b9]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Python 계산 수치 근거 기반 최종 답변 · 판결문 반환
                </p>
              </div>
            </div>

            {/* 오른쪽 4칸: Task 4 모호한 질문 되묻기 게이트 */}
            <div className="flex flex-col items-center md:col-span-4">
              <span className="rounded-full bg-[#fef3c7] px-3 py-0.5 text-[12px] font-bold whitespace-nowrap text-[#b45309] dark:bg-[#332712] dark:text-[#fbbf24]">
                Task 4 · 기준 모호
              </span>
              <div className="h-3 w-0.5 border-l-2 border-dashed border-[#d97706]" />
              <div className="flex w-full flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d97706]/70 bg-[#fffbeb] p-4 text-center dark:border-[#f59e0b]/50 dark:bg-[#241d11]">
                <HelpCircle className="h-5 w-5 text-[#b45309] dark:text-[#fbbf24]" />
                <p className="mt-1.5 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                  기준 제시 후 되묻기
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#7c5310] dark:text-[#e6c384]">
                  &ldquo;최근 많이 오른 종목?&rdquo;처럼 기준이 없으면 임의로 답하지 않고 기간·등락률 기준을 제안해 재질의 유도
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Project 05 · Kard-Toon 전용:
   157개 카드 RAG+Reranker → ReAct 할인액 직접 계산 → 4컷 만화 & YOLO 빈 칸 말풍선 합성
===================================================================== */
function KardToonGraph() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono-code text-[13px] font-bold text-[#4682A9] dark:text-[#749BC2]">
          <GitBranch className="h-4 w-4" />
          추천·계산·생성 멀티모달 파이프라인 (RAG · ReAct 계산 루프 · YOLO 말풍선 합성)
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#6E7A84] dark:text-[#9aa0a8]">
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3 w-3 text-[#d97706]" />
            ReAct 할인액 계산
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-[#4682A9]" />
            생성형 AI + 비전 후처리
          </span>
        </div>
      </div>

      <div
        className="relative overflow-x-auto rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
        style={{
          backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="mx-auto flex max-w-[760px] flex-col items-center">
          {/* 1. 입력 */}
          <div className="flex items-center gap-2.5 rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white shadow-sm dark:bg-[#2a3b4e]">
            <span className="h-2 w-2 rounded-full bg-[#7dd3fc]" />
            고객 실제 소비 내역 · 보유 카드 데이터 입력
          </div>

          <VerticalConnector label="Stage 1 · 근거 기반 카드 추천 & 할인액 산출" />

          {/* 2. RAG 추천 → ReAct 계산 루프 */}
          <div className="grid w-full grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="flex flex-col justify-center rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                KB 카드 157개 RAG · RERANKER
              </p>
              <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                3단계 Prompt Chaining 추천
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                보유 카드 제외 · 업종별 소비 패턴에 맞는 최적 신규 카드 선별
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-1">
              <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                약관·소비액 전달
              </span>
              <ArrowRight className="mt-1 hidden h-4 w-4 text-[#4682A9] md:block" />
              <ArrowDown className="mt-1 h-4 w-4 text-[#4682A9] md:hidden" />
            </div>

            <div className="flex flex-col justify-center rounded-2xl border-2 border-[#1F2D3A] bg-[#181c24] p-4 text-left text-white shadow-sm dark:border-[#749BC2]">
              <p className="flex items-center gap-1.5 font-mono-code text-[11.5px] font-bold text-[#ebcb8b]">
                <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                ReAct 직접 계산 루프
              </p>
              <p className="mt-1 text-[14.5px] font-extrabold">
                Thought → Action → Observation
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#d8dee9]">
                교통·음식점 등 업종별 할인율과 총 예상 절약액을 단계별 산출 (약관 환각 차단)
              </p>
            </div>
          </div>

          <VerticalConnector label="Stage 2 · 개인화 4컷 만화 생성 & 비전 후처리" />

          {/* 3. Stable Diffusion 4컷 생성 → YOLO 얼굴 회피 말풍선 합성 */}
          <div className="grid w-full grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="flex flex-col justify-center rounded-2xl border border-[#c8dfec] bg-white p-4 text-center shadow-sm dark:border-[#283c52] dark:bg-[#171a1f]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#4682A9] dark:text-[#91C8E4]">
                FEW-SHOT STORYBOARD · SD
              </p>
              <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                4컷 만화 이미지 생성
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#5E6B76] dark:text-[#9aa0a8]">
                도입·불편·추천·혜택 4컷 틀 고정 → Stable Diffusion 이미지 생성
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-1">
              <span className="rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
                4컷 이미지
              </span>
              <ArrowRight className="mt-1 hidden h-4 w-4 text-[#4682A9] md:block" />
              <ArrowDown className="mt-1 h-4 w-4 text-[#4682A9] md:hidden" />
            </div>

            <div className="flex flex-col justify-center rounded-2xl border-2 border-dashed border-[#4682A9] bg-[#eef6fb] p-4 text-left dark:border-[#749BC2] dark:bg-[#162230]">
              <p className="font-mono-code text-[11.5px] font-bold text-[#2d6285] dark:text-[#91C8E4]">
                YOLO FACE DETECTION · 후처리
              </p>
              <p className="mt-1 text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
                얼굴 회피 빈 칸 말풍선 자동 배치
              </p>
              <p className="mt-1 text-[12px] leading-snug text-[#34414C] dark:text-[#c9ccd1]">
                ① 얼굴 좌표 탐지 → ② 4등분 빈 영역 선택 → ③ 대사 말풍선 자동 합성
              </p>
            </div>
          </div>

          <VerticalConnector />

          {/* 4. 관리자 웹 검수 & 발송 */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#b7dfc3] bg-[#eefaf1] px-5 py-2.5 text-center text-[14px] font-extrabold text-[#184c2c] dark:border-[#264b35] dark:bg-[#13241b] dark:text-[#9be7b9]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            FastAPI 관리자 웹 검수 (할인 계산 근거 + 4컷 만화) → 맞춤 광고 발송
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   일반 프로젝트용: 원형 노드 + 연결 선로(Track) 시각 그래프
===================================================================== */
function GenericNodeTrack({ steps }: { steps: string[] }) {
  return (
    <div
      className="rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
      style={{
        backgroundImage: "radial-gradient(rgba(70,130,169,0.14) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <ol className="relative space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[17px] before:w-0.5 before:bg-gradient-to-b before:from-[#4682A9] before:via-[#749BC2] before:to-[#4682A9]/40">
        {steps.map((step, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === steps.length - 1;
          return (
            <li key={idx} className="relative flex items-center gap-4 pl-1">
              <span
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono-code text-[12.5px] font-extrabold shadow-sm ${
                  isFirst
                    ? "bg-[#1F2D3A] text-white dark:bg-[#749BC2] dark:text-[#0f1114]"
                    : isLast
                      ? "bg-[#4682A9] text-white"
                      : "border-2 border-[#4682A9] bg-white text-[#2d6285] dark:border-[#749BC2] dark:bg-[#171a1f] dark:text-[#91C8E4]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 rounded-xl border border-[#e2e1d9] bg-white px-4 py-2.5 text-[15px] font-bold text-[#1F2D3A] shadow-[0_2px_8px_-6px_rgba(31,45,58,0.2)] dark:border-[#2a2e35] dark:bg-[#171a1f] dark:text-[#eceee9]">
                {step}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function VerticalConnector({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="h-3 w-0.5 bg-[#749BC2]" />
      {label && (
        <span className="my-0.5 rounded-full bg-[#e8f2f8] px-2.5 py-0.5 text-[12px] font-bold text-[#2d6285] dark:bg-[#1a2b3d] dark:text-[#91C8E4]">
          {label}
        </span>
      )}
      <ArrowDown className="h-4 w-4 text-[#4682A9] dark:text-[#749BC2]" />
    </div>
  );
}
