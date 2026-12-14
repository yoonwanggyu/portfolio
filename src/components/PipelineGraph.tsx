"use client";

import { ArrowDown, ArrowRight, CheckCircle2, CornerDownRight, GitBranch, RotateCcw, Workflow } from "lucide-react";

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
      ) : slug === "somachat" ? (
        <SomaChatGraph />
      ) : slug === "geumyung-yaho" ? (
        <YahoGraph />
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
          LangGraph 실행 흐름도 (조건부 분기 · 근거 검증)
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
                NODE 03 · call_tool
              </p>
              <p className="mt-0.5 text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
                교육 / 보안 DB 선택
              </p>
              <div className="mt-2 flex justify-center gap-1.5 text-[12.5px] font-semibold">
                <span className="rounded-md bg-[#f1f0e8] px-2.5 py-0.5 text-[#1F2D3A] dark:bg-[#22262e] dark:text-[#eceee9]">
                  교육 DB
                </span>
                <span className="rounded-md bg-[#f1f0e8] px-2.5 py-0.5 text-[#1F2D3A] dark:bg-[#22262e] dark:text-[#eceee9]">
                  보안 DB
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
                KURE-v1 검색 → Rerank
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
   SomaChat 전용: 4경로 분기 + Judge 0.7 재검색 루프 그래프
===================================================================== */
function SomaChatGraph() {
  return (
    <div
      className="rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
      style={{
        backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="mx-auto flex max-w-[740px] flex-col items-center">
        <div className="rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white">
          의료진 한국어 질문 입력
        </div>
        <VerticalConnector />

        <div className="w-full max-w-[520px] rounded-2xl border-2 border-[#4682A9] bg-white px-5 py-3 text-center dark:border-[#749BC2] dark:bg-[#171a1f]">
          <p className="text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
            4경로 Router Agent (Few-shot JSON)
          </p>
          <p className="mt-1 text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">
            neo4j_only · vector_db_only · parallel · sequential
          </p>
        </div>

        <VerticalConnector />

        <div className="grid w-full max-w-[560px] grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#dcdcd4] bg-white px-4 py-3 text-center dark:border-[#2a2e35] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9]">Neo4j MCP</p>
            <p className="mt-0.5 text-[14.5px] font-bold text-[#1F2D3A] dark:text-white">
              환자 기록 조회
            </p>
          </div>
          <div className="rounded-xl border border-[#dcdcd4] bg-white px-4 py-3 text-center dark:border-[#2a2e35] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9]">PineconeDB MCP</p>
            <p className="mt-0.5 text-[14.5px] font-bold text-[#1F2D3A] dark:text-white">
              PubMed 영문 문헌 검색
            </p>
          </div>
        </div>

        <VerticalConnector />

        {/* Judge 루프 */}
        <div className="w-full max-w-[580px] rounded-2xl border-2 border-[#4682A9] bg-[#eef6fb] px-5 py-3.5 text-center dark:border-[#749BC2] dark:bg-[#162230]">
          <p className="text-[15px] font-extrabold text-[#1F2D3A] dark:text-white">
            LLM-as-a-Judge 가중 채점 (기준 0.7 이상 통과)
          </p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2d6285] dark:text-[#91C8E4]">
            <RotateCcw className="h-3.5 w-3.5" />
            0.7 미만 시 3단계 영문 의학 질의 재작성 후 최대 3회 재검색
          </p>
        </div>

        <VerticalConnector />

        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b7dfc3] bg-[#eefaf1] px-4 py-2 text-[14px] font-bold text-[#184c2c] dark:border-[#264b35] dark:bg-[#13241b] dark:text-[#9be7b9]">
            <CheckCircle2 className="h-4 w-4" />
            근거 기반 답변 생성 (3회 미달 시 근거 부족 안내)
          </div>
          <ArrowRight className="hidden h-4 w-4 text-[#4682A9] sm:block" />
          <div className="rounded-full bg-[#4682A9] px-4 py-2 text-[14px] font-bold text-white">
            Slack MCP 담당자 멘션 전달
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   금융야호! 전용: 7개 Intent 교정 + Wave Dispatch 3종 DB 병렬 그래프
===================================================================== */
function YahoGraph() {
  return (
    <div
      className="rounded-2xl border border-[#e6e5dd] bg-[#faf9f5] p-5 sm:p-6 dark:border-[#262a32] dark:bg-[#11141a]"
      style={{
        backgroundImage: "radial-gradient(rgba(70,130,169,0.16) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="mx-auto flex max-w-[740px] flex-col items-center">
        <div className="rounded-full bg-[#1F2D3A] px-5 py-2 text-[14.5px] font-bold text-white">
          복합 금융 질문 입력
        </div>
        <VerticalConnector />

        <div className="grid w-full max-w-[640px] grid-cols-1 items-center gap-3 sm:grid-cols-11">
          <div className="rounded-xl border border-[#dcdcd4] bg-white px-4 py-3 text-center sm:col-span-5 dark:border-[#2a2e35] dark:bg-[#171a1f]">
            <p className="text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
              7개 개념 키 분해
            </p>
            <p className="mt-0.5 text-[13px] text-[#5E6B76] dark:text-[#9aa0a8]">
              스키마와 분리된 JSON Intent
            </p>
          </div>
          <div className="flex justify-center sm:col-span-1">
            <ArrowRight className="hidden h-5 w-5 text-[#4682A9] sm:block" />
            <ArrowDown className="h-5 w-5 text-[#4682A9] sm:hidden" />
          </div>
          <div className="rounded-xl border-2 border-[#4682A9] bg-[#eef6fb] px-4 py-3 text-center sm:col-span-5 dark:border-[#749BC2] dark:bg-[#162230]">
            <p className="text-[14.5px] font-extrabold text-[#1F2D3A] dark:text-white">
              LLM-as-a-Judge 교정
            </p>
            <p className="mt-0.5 text-[13px] text-[#2d6285] dark:text-[#91C8E4]">
              원문 대조로 누락 조건 복구
            </p>
          </div>
        </div>

        <VerticalConnector label="Wave Dispatch (병렬 실행)" />

        <div className="grid w-full max-w-[680px] grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#c8dfec] bg-white px-4 py-3 text-center dark:border-[#283c52] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9]">RDB</p>
            <p className="mt-0.5 text-[14.5px] font-bold text-[#1F2D3A] dark:text-white">
              2단 NL2SQL 조회
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
              컴파일러 → 실패 시 LLM
            </p>
          </div>
          <div className="rounded-xl border border-[#c8dfec] bg-white px-4 py-3 text-center dark:border-[#283c52] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9]">GraphDB</p>
            <p className="mt-0.5 text-[14.5px] font-bold text-[#1F2D3A] dark:text-white">
              기업 지분·관계 조회
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
              4개 상품군 온톨로지
            </p>
          </div>
          <div className="rounded-xl border border-[#c8dfec] bg-white px-4 py-3 text-center dark:border-[#283c52] dark:bg-[#171a1f]">
            <p className="font-mono-code text-[12px] font-bold text-[#4682A9]">VectorDB</p>
            <p className="mt-0.5 text-[14.5px] font-bold text-[#1F2D3A] dark:text-white">
              투자설명서 근거 검색
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#5E6B76] dark:text-[#9aa0a8]">
              위험요인·약관 발췌
            </p>
          </div>
        </div>

        <VerticalConnector />

        <div className="rounded-full bg-[#4682A9] px-5 py-2 text-[14.5px] font-bold text-white">
          3종 DB 결과 종합 &amp; 근거 기반 금융 답변 생성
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
