import { CertificationItem, SkillGroup } from "./types";

/**
 * =====================================================================
 * ✏️ [직접 수정하는 곳] 표지(Hero), 사원증, Engineering Principles, Skills(어학·자격 포함), Contact
 * - 따옴표(" ") 안의 문장만 수정하고 저장하면 바로 화면에 반영됩니다.
 * =====================================================================
 */

export const profile = {
  nameKo: "윤왕규",
  nameEn: "Yoon Wang Gyu",
  role: "AI Engineer",
  birth: "2000.05.28",
  availabilityText: "Available",

  // ✏️ [01. 표지(Hero) 첫 페이지 문구]
  heroGreetingPrefix: "안녕하세요,",
  heroGreetingSuffix: "입니다",
  heroRoleSubtitle: "AI Engineer · LLM / RAG / AI Agent / MCP",

  // 형광펜 하이라이트가 들어가는 첫 핵심 문장
  heroHighlightSentence:
    "AI로 업무의 속도와 방식을 혁신해, 판단과 결정에 집중할 시간을 만드는 AI 엔지니어입니다.",
  // 첫 문장에 자연스럽게 이어지는 본문 설명
  heroLeadParagraph:
    "현업의 병목을 듣고, LLM·RAG·MCP 기반 AI Agent로 해법을 설계해, 실제 현장을 바꾸는 AX까지 연결합니다. 기업 인턴과 연구 프로젝트를 거치며 기술과 현업, PoC와 실사용 사이를 잇는 역할을 경험해 왔습니다.",

  // ✏️ [표지 오른쪽 목걸이 사원증(ID Badge) 정보]
  idBadge: {
    affiliationLabel: "현재",
    affiliationValue: "단국대 IRDM Lab",
    focusLabel: "전문 분야",
    focusValue: "RAG · AI Agent",
    idCode: "ID · AI-2026",
  },

  // ✏️ [02. Engineering Principles 섹션 — "How I build AI" 가로 3개 포스터 카드]
  principlesLabel: "// Engineering Principles",
  principlesTitle: "How I build AI",
  principlesSubtitle:
    "LLM/RAG 기반 에이전트를 설계·검증하고, Coding Agent로 개발하며 지켜온 세 가지 원칙입니다",

  engineeringPrinciples: [
    {
      en: "Agent & Tool Design",
      title: "실패 없이 동작하는 도구 설계",
      bullets: [
        "도구의 역할과 입출력 스키마를 명확히 정의해, 모델의 추론 모호성과 오호출을 줄입니다.",
        "LLM이 추론할 영역과 DB·코드로 정확히 처리할 영역을 나눠 오류와 환각을 줄입니다.",
        "새 도구를 만들 때는 기존 업무 흐름에 맞는 인터페이스를 선택해 개발합니다.",
      ],
    },
    {
      en: "Eval & Verification",
      title: "빈틈없이 확인하는 단계별 검증",
      bullets: [
        "RAG · 임베딩 모델별 Recall@K 비교로 검색 품질을 수치로 검증합니다.",
        "Agent Workflow · 검색 문서와 도구 선택의 적절성을 LLM-as-a-Judge 교차 평가로 평가합니다.",
        "Coding Agent · V-모델 테스트를 적용해 단위부터 실환경 동작까지 검증합니다.",
      ],
    },
    {
      en: "AI-Native AX",
      title: "AI로 가속하는 실전 AX 개발",
      bullets: [
        "반복 업무 감축과 지속적인 실사용 여부를 기준으로 AX의 우선순위를 정합니다.",
        "구현은 코딩 에이전트로 가속하되, 문제 정의와 구조 설계는 직접 주도합니다.",
        "복수 모델 교차 리뷰로 품질을 지키고, 현업 피드백을 빠르게 반영해 안착시킵니다.",
      ],
    },
  ],

  // ✏️ [각 섹션 제목 아래 한국어 한 줄 설명 모음 — 여기서 한 번에 수정하세요!]
  profileSubtitle:
    "학력부터 대외활동, 수상, 인턴과 연구까지 걸어온 길입니다.",
  skillsSubtitle:
    "LLM 서비스 개발부터 AI Agent·RAG 구현, AI 개발 도구 활용까지 주로 다루는 기술입니다",
  experienceSubtitle:
    "AI 시스템을 설계·배포한 실무 경험과, RAG·LLM의 신뢰성을 검증한 연구 경험입니다.",
  projectsSubtitle:
    "스크롤을 내리며 프로젝트를 차례로 확인하고, Details를 눌러 상세 구현을 확인하세요",
  researchSubtitle:
    "RAG 검색 품질과 LLM 평가의 신뢰성을 실험과 통계 모형으로 검증한 연구입니다",

  // ✏️ [09. Contact 섹션 왼쪽 문구 — 여기서 제목과 본문을 자유롭게 수정하세요!]
  contactTitleLine1: "현장의 문제를 푸는",
  contactTitleHighlight: "AI 서비스를 함께 만들고 싶습니다.",
  contactSubtitle:
    "인사 채용 제안, 프로젝트 또는 단순한 인사 ▶︎ 환영입니다🤗 언제든 연락주세요📮",

  // ✏️ [Contact 섹션] 연락처 및 외부 링크
  contact: {
    email: "yog3467@naver.com",
    // Formspree 폼 엔드포인트 (제출 시 yog3467@naver.com으로 자동 전달)
    formEndpoint: "https://formspree.io/f/mkjbbqgw",
    phone: "010-2825-9393",
    github: "https://github.com/yoonwanggyu",
    githubLabel: "github.com/yoonwanggyu",
    blog: "https://wanggyuuu.tistory.com",
    blogLabel: "wanggyuuu.tistory.com",
  },
};

/**
 * ✏️ [04. 주로 다루는 기술 / Core Skills]
 * - 각 카테고리의 description과 items 배열을 자유롭게 수정·추가하세요.
 */
export const skillGroups: SkillGroup[] = [
  {
    number: "01",
    category: "LLM 기반 서비스 개발 및 연구",
    description:
      "LLM API와 로컬 LLM 서빙, LoRA 연구·학습",
    items: [
      "Python",
      "PyTorch",
      "OpenAI API",
      "Claude API",
      "Gemini API",
      "Ollama (Local LLM)",
      "Transformers / PEFT (LoRA)",
      "FastAPI",
      "Streamlit",
      "Docker",
      "SQL / PostgreSQL",
    ],
  },
  {
    number: "02",
    category: "AI Agent 및 RAG 기반 서비스",
    description:
      "Agent 워크플로우, MCP 도구 설계, 멀티 DB 검색",
    items: [
      "LangGraph",
      "LangChain",
      "MCP (FastMCP)",
      "LLM-as-a-Judge",
      "VectorDB",
      "Neo4j",
      "Redis",
      "Reranker",
    ],
  },
  {
    number: "03",
    category: "AI 개발 도구 활용 경험",
    description:
      "AI 코딩 에이전트 및 MCP를 활용한 개발·테스트·업무 자동화 파이프라인 구축",
    items: [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Claude Desktop (MCP)",
      "Playwright",
      "Git / GitHub",
    ],
  },
];

/**
 * ✏️ [04-B. Skills 섹션 4번째 박스: 어학 · 자격증]
 * - 왼쪽 제목/설명과 오른쪽 어학·자격증 항목을 여기서 한 번에 수정하세요.
 * - category: "어학" → 첫 띄어쓰기 기준으로 앞(시험명)과 뒤(점수)가 분리되어 표시됩니다. (예: "TOEIC 850")
 * - category: "자격" → 괄호(...) 안의 텍스트가 부제로 표시됩니다. 괄호가 없으면 note가 부제로 표시됩니다.
 */
export const certificationsSection = {
  label: "Language & Certifications",
  title: "어학 · 자격증",
  description: "어학 역량과 데이터·SQL 자격",
};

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
