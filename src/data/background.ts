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
