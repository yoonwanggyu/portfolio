export interface SkillGroup {
  number: string;
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  school: string;
  major: string;
  note?: string;
}

export interface AwardItem {
  date: string;
  title: string;
  issuer?: string;
  description?: string;
}

export interface CertificationItem {
  date: string;
  title: string;
  category: "자격" | "어학";
  note?: string;
}

export interface ActivityItem {
  period: string;
  title: string;
  description?: string;
}

export interface KeyMetric {
  value: string;
  label: string;
  sublabel?: string;
}

export interface DetailSection {
  title: string;
  problem: string;
  solution: string;
  result: string;
  visualId?: string; // 트러블슈팅 이해를 돕는 시각화/다이어그램 키
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface AsIsToBeRow {
  item: string;
  asIs: string;
  toBe: string;
}

export interface RoleDetailItem {
  tag: string;
  description: string;
}

export interface SubTaskItem {
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  techStack: string[];
}

export interface FeatureShowcaseItem {
  badge: string;
  title: string;
  imageName: string; // public/assets/<assetFolder>/ 안의 파일명(확장자 제외, 예: "Agent_Orchestration")
  summary: string;
  bullets: string[];
}

export interface WorkTask {
  title: string;
  period?: string;
  summary: string;
  bullets: string[];
  tags?: string[];
}

export interface AwardRibbonInfo {
  topArc: string;
  titleKo: string;
  subtitleEn: string;
  pillText: string;
}

export interface ProjectRetrospective {
  sectionTitle: string; // 예: "현재 한계 및 고치는 중" 또는 "한계 및 회고"
  sectionSubtitle?: string; // 섹션 제목 옆 부제
  limitationLabel: string; // 왼쪽(또는 단독) 카드 뱃지 라벨 (예: "한계", "현재 한계 및 고치는 중")
  limitation: string; // ✏️ 직접 작성할 내용 (==강조==, 줄바꿈 지원)
  ifNowLabel?: string; // 오른쪽 카드 뱃지 라벨 (예: "지금의 나라면" — 생략 시 1단 카드로 표시)
  ifNow?: string; // ✏️ 직접 작성할 내용 (==강조==, 줄바꿈 지원)
}

export interface PortfolioItem {
  slug: string;
  detailHref?: string; // 다른 상세 페이지(예: /research/prag-lda)로 바로 연결할 때 사용
  hidePdfs?: boolean; // true이면 폴더 내 PDF를 상세 페이지에 노출하지 않음 (보안 문서 등)
  number: string;
  category: "experience" | "projects" | "research";
  assetFolder: string; // public/assets/ 하위 폴더 경로
  title: string;
  subtitle: string;
  organization: string;
  roleTitle?: string; // Experience 리스트에 표시할 직책
  period: string;
  team: string;
  contribution: string;
  techStack: string[];
  badge?: string;
  awardRibbon?: AwardRibbonInfo;
  githubUrl?: string;
  liveUrl?: string; // 실제 운영 중인 서비스/블로그 링크 (예: 네이버 블로그)
  liveLabel?: string; // 라이브 링크 표시 라벨 (기본값: "실제 운영 링크")
  paperInfo?: string;

  // ✏️ [상단 Overview 메타 카드 바로 아래] 핵심 요약 지표 (선택)
  metrics?: KeyMetric[];

  // ✏️ [본문 7단계 구조 — bj1093286 스타일]
  // 01. 핵심 요약 (한 줄 정의 · 핵심 가치)
  oneLineSummary?: string;
  coreValues?: CoreValueItem[];

  // 02. 배경 (추진 배경 · AS-IS → TO-BE)
  backgroundBullets?: string[];
  asIsToBe?: AsIsToBeRow[];

  // 03. 나의 역할
  roleDetails?: RoleDetailItem[];

  // 04. 세부 구현 및 트러블슈팅 (문제 · 해결 · 결과 + 시각화)
  deepDives?: DetailSection[];

  // 05. 파이프라인 (단계별 처리 흐름)
  pipelineSteps?: string[];

  // 05-B. 파이프라인 아래: 사진과 함께 보는 주요 기능 상세 (선택)
  featureShowcasesTitle?: string;
  featureShowcasesDesc?: string;
  featureShowcases?: FeatureShowcaseItem[];

  // 06. 성과 측정 (결과가 있을 때만 표시, 비워두면 자동 패스!)
  performanceMetrics?: KeyMetric[];
  performanceNote?: string;

  // 07. 기대 효과 (인턴 등 실제 운영 경험) 또는 한계 및 회고 (프로젝트)
  expectedEffect?: string;
  retrospective?: ProjectRetrospective;

  // ✏️ [인턴 등 메인 업무 외 서브 업무 3개 박스]
  subTasksSectionTitle?: string;
  subTasksSectionDesc?: string;
  subTasks?: SubTaskItem[];

  // (하위 호환용 선택 필드)
  overviewSummary?: string;
  workItems?: WorkTask[];
  roles?: string[];
  problemContext?: string[];
  solutionSummary?: string[];
  achievements?: string[];
}
