import {
  ActivityItem,
  AwardItem,
  CertificationItem,
  EducationItem,
} from "./types";

/**
 * =====================================================================
 * ✏️ [직접 수정하는 곳] 학력(Education), 수상(Awards), 자격(Certifications), 대외활동
 * - 수상(awards)과 자격(certifications)이 완전히 분리되어 있습니다.
 * =====================================================================
 */

// ✏️ 학력사항
export const educations: EducationItem[] = [
  {
    period: "2021.03 ~ 2027.02",
    school: "단국대학교",
    major: "응용통계학과",
    note: "학사편입 · 졸업예정",
  },
  {
    period: "2019.03 ~ 2021.02",
    school: "우송대학교",
    major: "글로벌의료서비스경영학과",
  },
  {
    period: "2016.03 ~ 2019.02",
    school: "대전중앙고등학교",
    major: "졸업",
  },
];

// ✏️ 수상 실적 (수상만 따로 관리)
export const awards: AwardItem[] = [
  {
    date: "2026.11",
    title: "SW중심대학 캡스톤 페스티벌 우수상",
    issuer: "단국대학교 SW중심대학사업단",
    description: "한국어 합성 데이터 기반 LLM-as-a-Judge의 평가자별 선호 누출 추정",
  },
  {
    date: "2024.08",
    title: "제6회 KB국민은행 AI Challenge 최우수상 (KB국민은행상)",
    issuer: "KB국민은행",
    description: "Kard-Toon: 소비 내역 기반 카드 추천 및 생성형 AI 4컷 만화 광고",
  },
];

// ✏️ 자격 및 어학 (자격만 따로 관리)
export const certifications: CertificationItem[] = [
  {
    date: "2026.07",
    title: "TOEIC 850",
    category: "어학",
  },
  {
    date: "2024.09",
    title: "SQLD (SQL 개발자)",
    category: "자격",
    note: "한국데이터산업진흥원",
  },
  {
    date: "2023.09",
    title: "ADsP (데이터분석 준전문가)",
    category: "자격",
    note: "한국데이터산업진흥원",
  },
];

// ✏️ 대외활동
export const activities: ActivityItem[] = [
  {
    period: "2026.04 ~ 2026.07",
    title: "단국 SW가치확산 서포터즈",
  },
  {
    period: "2024.07 ~ 2025.07",
    title: "빅데이터 연합 동아리 BOAZ 23기",
  },
  {
    period: "2024.02 ~ 2024.08",
    title: "Alpaco 딥러닝 부트캠프 9기",
  },
  {
    period: "2023.02 ~ 2023.07",
    title: "신한은행 대학생 홍보대사 38기",
  },
];

export interface JourneyMilestone {
  when: string;
  kind: "edu" | "activity" | "award" | "work" | "research" | "next";
  tag: string;
  title: string;
  note: string;
}

// ✏️ Profile 섹션 — 왼쪽에서 오른쪽으로 이어지는 '걸어온 길' 타임라인 (개별 항목 전체)
export const journeyPath: JourneyMilestone[] = [
  {
    when: "2016.03 – 2019.02",
    kind: "edu",
    tag: "학력",
    title: "대전중앙고등학교",
    note: "졸업",
  },
  {
    when: "2019.03 – 2021.02",
    kind: "edu",
    tag: "학력",
    title: "우송대학교",
    note: "글로벌의료서비스경영학과",
  },
  {
    when: "2021.03 – 2027.02",
    kind: "edu",
    tag: "학력",
    title: "단국대학교 응용통계학과",
    note: "학사편입 · 졸업예정",
  },
  {
    when: "2023.02 – 2023.07",
    kind: "activity",
    tag: "대외활동",
    title: "신한은행 대학생 홍보대사 38기",
    note: "대외 커뮤니케이션 및 홍보 활동 수행",
  },
  {
    when: "2024.02 – 2024.08",
    kind: "activity",
    tag: "대외활동",
    title: "Alpaco 딥러닝 부트캠프 9기",
    note: "딥러닝·NLP 실전 프로젝트 집중 수행",
  },
  {
    when: "2024.07 – 2025.07",
    kind: "activity",
    tag: "대외활동",
    title: "빅데이터 연합 동아리 BOAZ 23기",
    note: "데이터 분석·AI 프로젝트 및 컨퍼런스 참여",
  },
  {
    when: "2024.08",
    kind: "award",
    tag: "수상",
    title: "제6회 KB국민은행 AI Challenge 최우수상",
    note: "KB국민은행상 · Kard-Toon (소비 내역 기반 카드 추천 및 AI 4컷 만화 광고)",
  },
  {
    when: "2024.12 – 2025.09",
    kind: "work",
    tag: "인턴",
    title: "PTKOREA · AI 엔지니어 인턴",
    note: "QA 자동화 플랫폼팀 · 로컬 LLM 기반 사내 문서 검색 Tool Calling AI Agent 개발·사내망 배포",
  },
  {
    when: "2025.10 – 현재",
    kind: "research",
    tag: "연구",
    title: "단국대학교 IRDM Lab",
    note: "학부 연구생 · Parametric RAG 및 LLM-as-a-Judge 신뢰성 연구",
  },
  {
    when: "2026.04 – 2026.07",
    kind: "activity",
    tag: "대외활동",
    title: "단국 SW가치확산 서포터즈",
    note: "SW 가치 확산 및 교육 활동 참여",
  },
  {
    when: "2026.11",
    kind: "award",
    tag: "수상",
    title: "SW중심대학 캡스톤 페스티벌 우수상",
    note: "단국대학교 SW중심대학사업단 · 한국어 LLM-as-a-Judge 선호 누출 추정 연구",
  },
  {
    when: "NOW",
    kind: "next",
    tag: "NEXT",
    title: "함께할 회사를 찾고 있습니다",
    note: "LLM·RAG·AI Agent로 AX를 실현하고, 지속적인 실사용까지 끝까지 책임지며 함께 성장할 팀을 찾고 있습니다.",
  },
];
