import { PortfolioItem } from "./types";

/**
 * =====================================================================
 * ✏️ [직접 수정하는 곳] 프로젝트 5건 (Projects)
 * - 각 프로젝트 상세 페이지는 아래 7단계 순서로 표시됩니다.
 *   01 핵심 요약 → 02 배경 → 03 나의 역할 → 04 세부 구현 및 트러블슈팅
 *   → 05 파이프라인 → (06 성과 측정: 비워두면 자동 생략) → 07 기대 효과
 * - 현재 5개 프로젝트의 `performanceMetrics`는 일부러 비워두었습니다([]).
 *   추후 정량 성과를 채워주시면 해당 섹션이 자동으로 나타납니다!
 * =====================================================================
 */

export const projects: PortfolioItem[] = [
  /* =====================================================================
     PROJECT 01 · naverblog-mcp
  ===================================================================== */
  {
    // ✏️ [상단 헤더 & Overview 메타 카드] 제목/기간/인원/기여도/스택 수정
    slug: "naverblog-mcp",
    number: "01",
    category: "projects",
    assetFolder: "projects/01-naverblog-mcp",
    title: "naverblog-mcp",
    subtitle: "Claude Desktop에서 쓰는 네이버 블로그·인스타 자동화 로컬 MCP 서버",
    organization: "개인 Side Project (진행 중)",
    period: "진행 중 (기능 추가 중)",
    team: "1명 (개인)",
    contribution: "100%",
    techStack: ["Python", "FastMCP", "Playwright", "Claude Desktop", "Gemini", "Canva MCP", "Pillow"],
    badge: "MCP Server",
    githubUrl: "https://github.com/yoonwanggyu/naverblog-mcp",
    liveUrl: "https://blog.naver.com/wangseong230518",
    liveLabel: "실제 운영 블로그",
    extraLiveLinks: [
      {
        url: "https://www.instagram.com/wangseong.zip/",
        label: "실제 운영 인스타",
      },
    ],

    // ✏️ [상단 핵심 지표 카드 3개] Overview 메타 카드 바로 아래 표시
    metrics: [
      { value: "39개", label: "로컬 MCP 도구", sublabel: "결정론적 33개 · 프로필 분리(34/6)" },
      { value: "7종", label: "외부 서비스·채널 연동", sublabel: "Drive·네이버·검색·YT·Canva·Gemini·인스타" },
      { value: "4계층", label: "V-모델 무결성 테스트", sublabel: "L1~L4 · 자동 테스트 21종 PASS" },
    ],

    // ✏️ [01. 핵심 요약]
    oneLineSummary:
      "Google Drive, Chrome(네이버), 웹 검색, YouTube, Canva, Gemini, Instagram 로컬 스테이징 등 ==외부 서비스·채널 7가지를 로컬 MCP 서버(도구 39개) 하나로 묶어== 자료 조사부터 초안·썸네일·네이버 임시저장·인스타 캐러셀 제작까지 자동화하되, ==블로그 발행 이중 차단과 인스타 수동 업로드 경계로 안전하게== 쓸 수 있게 만든 Claude Desktop용 콘텐츠 자동화 도구입니다.",
    coreValues: [
      {
        title: "외부 서비스·채널 7가지 통합",
        description:
          "사진 정리, 키워드·AI 브리핑 조사, 영상 요약, Canva 썸네일, 네이버 임시저장, 인스타 캐러셀까지 여러 창을 오가며 하던 일을 ==Claude Desktop 대화창 하나로 모았습니다==.",
      },
      {
        title: "결정론적 코드와 안전 경계 분리",
        description:
          "39개 도구 중 ==33개를 LLM 없는 결정론적 코드로 고정==하고, 블로그는 ==발행 버튼 이중 차단(임시저장까지만)==, 인스타는 ==로그인·업로드 없는 로컬 스테이징==으로 실수를 원천 차단했습니다.",
      },
      {
        title: "V-모델 4계층 & Clean-Context 검증",
        description:
          "AI의 자체 테스트를 그대로 믿지 않고 ==독립 세션 리뷰어와 L1~L4 무결성 테스트(자동 21종 PASS · 실장애 픽스처 18종)==를 도입해 실제 브라우저·네트워크 오류를 구조적으로 잡았습니다.",
      },
    ],

    // ✏️ [02. 배경]
    backgroundBullets: [
      "블로그 글과 인스타 캐러셀을 함께 운영하려면 사진 정리, 키워드·YouTube 자료 조사, 초안 작성, 썸네일·카드뉴스 디자인, 에디터 임시저장까지 매번 같은 작업을 손으로 반복해야 했습니다.",
      "처음에는 AI가 스스로 만든 단위·통합 테스트만 통과하면 끝난 줄 알았지만, 실제로 네이버·체험단 브라우저를 띄워 써 보면 협찬 배너 누락, DOM 개편, 터널·네트워크 오류 등 실사용 장애가 계속 생겼습니다.",
    ],
    asIsToBe: [
      {
        item: "자료 조사·초안·썸네일·인스타",
        asIs: "Drive·YouTube·Canva·브라우저·디자인 툴을 번갈아 열며 매번 손으로 조사하고 편집",
        toBe: "Claude Desktop에서 ==MCP 도구 39개(blog 34·youtube 6 분리)==로 임시저장·인스타 로컬 스테이징까지 일관 처리",
      },
      {
        item: "발행 안전성",
        asIs: "브라우저 자동화가 덜 다듬어진 글을 바로 올리거나 배너·협찬 표기를 빼먹을 위험이 있음",
        toBe: "==블로그 발행 버튼 코드 이중 차단 · 인스타 로그인/업로드 배제== → 사람이 확인 후 직접 발행·게시",
      },
      {
        item: "테스트·코드 신뢰성",
        asIs: "AI 자체 테스트(단위·Mock)만으로는 실제 브라우저·외부 사이트에서 생기는 오류를 잡기 어려움",
        toBe: "==Clean-Context 리뷰어 + V-모델 4계층(L1~L4)·실장애 픽스처==로 회귀 오류를 구조적으로 차단",
      },
    ],

    // ✏️ [03. 나의 역할]
    roleDetails: [
      {
        tag: "MCP 서버 · 프로필 설계",
        description:
          "==Python FastMCP로 로컬 MCP 서버(도구 39개 · 슬래시 프롬프트 4개)==를 구현하고, ==39개 중 33개를 결정론적 코드로 분리==하는 한편 단일 코드베이스에서 blog(34개)·youtube(6개) 프로필을 분리해 고정 토큰을 절감했습니다.",
      },
      {
        tag: "멀티 에이전트 오케스트레이션",
        description:
          "실사용에서는 ==Claude(지휘) · 컨텍스트 격리 토의 · Gemini 4 Neon(단일 집필자 고정)==으로 문체 충돌을 막고, 개발 단계에서는 구현 대화 기록을 차단한 ==Clean-Context 리뷰어==로 객관적 코드 검토 흐름을 구축했습니다.",
      },
      {
        tag: "안전 경계 · V-모델 검증",
        description:
          "Playwright 네이버 에디터의 ==발행 버튼 이중 차단==과 ==인스타 격리 로컬 렌더(_insta_ready/)==로 안전 경계를 세우고, ==V-모델 4계층 무결성 테스트(자동 21종 PASS · 실장애 익명화 픽스처 18종)==를 구축했습니다.",
      },
    ],

    // ✏️ [04. 세부 구현 및 트러블슈팅]
    deepDives: [
      {
        title: "01. AI Agent 역할 분리와 안전한 실행 경계 — 결정론적 코드 33개 · 발행 이중 차단",
        problem:
          "무조건 LLM 에이전트 수를 늘리면 조정 비용과 문체 충돌이 커졌고, AI가 Playwright로 브라우저를 조작하다 덜 확인된 초안을 바로 발행하거나 맛·분위기를 지어내거나 협찬 배너를 빠뜨릴 위험이 있었습니다.",
        solution:
          "규칙으로 풀 수 있는 ==39개 중 33개 도구는 LLM 없는 결정론적 코드로 고정==하고, 집필은 ==Gemini 4 Neon 단일 작성자==·주관 평가는 fill 빈칸으로 분리했습니다. 네이버 에디터는 ==가드 스크립트와 safe_click() 두 겹으로 발행을 차단==해 임시저장까지만 허용하고, 인스타도 ==외부 요청을 차단한 비영구 headless Chromium 로컬 스테이징(_insta_ready/)==까지만 제한했습니다.",
        result:
          "표절(85%+)·협찬 누락·사진 캡션 문구를 서버 코드 계약으로 걸러 내면서, ==반복 작업은 끝까지 자동화하되 최종 발행 결정은 사람이 직접 내리는 안전한 운영 구조==를 만들었습니다.",
      },
      {
        title: "02. AI의 결과를 그대로 믿지 않는 검증 — Clean-Context 리뷰 & V-모델 4계층 무결성 테스트",
        problem:
          "AI 코딩 에이전트가 스스로 만든 단위·Mock 테스트를 모두 통과시켜도 실제 네이버·체험단 환경에서는 강남맛집 비활성 탭 배너 누락, cloudflared 죽은 터널 침묵 반환, NAT64 IPv6 SSRF 오탐 등 실사용 장애가 반복되었습니다.",
        solution:
          "AI의 자기 점검을 그대로 믿지 않고 ① 구현 대화 히스토리를 끊은 독립 세션 ==Clean-Context 리뷰어==가 설계안과 git diff를 검토하되, 리뷰 제안도 직접 타당성을 재검토해 진짜 결함만 반영했고 ② ==V-모델 4계층(L1 단위·L2 통합·L3 계약/실장애 익명화 픽스처·L4 사람 체크리스트)==으로 장애를 먼저 실패 재현(Failure-First)한 뒤 수정하게 강제했습니다.",
        result:
          "협찬 배너·네이버 Fender/SDS DOM 개편·터널 도달성 등 실사용 장애를 ==익명화 픽스처 18종으로 승격해 영구 회귀를 차단==했고, ==자동 테스트 21종 전부 통과(PASS 21 / FAIL 0)==와 L4 사람 검수 리포트로 실환경 신뢰성을 확보했습니다.",
        imageName: "integrity-testing-workflow",
      },
      {
        title: "03. 토큰 사용량 폭증 해결 — 원인을 숫자로 측정해 작업 환경(Harness) 최적화",
        problem:
          "블로그 글 1편을 쓸 때마다 Claude 사용량이 너무 빨리 바닥났습니다. 어디서 토큰이 새는지 직접 측정해 보니 ① 블로그 글을 쓸 때도 안 쓰는 유튜브 도구 설명까지 합쳐 매 턴 69,777자를 반복해서 읽고 있었고, ② 사진 25장을 처음부터 고해상도(1024px)로 보내 사진만으로 약 26,000토큰을 쓰고 있었으며, ③ 실제 글은 Gemini가 쓰는데 지휘만 하는 Claude에게 12,949자짜리 가이드 전문을 매번 넘기고, ④ 90초 걸리는 작업을 10초마다 확인하느라 앞선 대화 전체를 8~9번씩 다시 읽고 있었습니다.",
        solution:
          "감으로 고치지 않고 먼저 ==도구·이미지·리뷰별 소모량을 기록하는 토큰 원장(token_ledger)==을 만들었습니다. 그다음 ① 코드는 하나로 유지하되 ==MCP 서버 창구를 블로그용(34개)·유튜브용(6개)으로 분리==하고 지침을 압축했으며, ② 사진은 처음에 512px로 가볍게 훑고 작은 글씨만 1024px로 다시 확대해 보게 바꿨습니다. 또한 ③ Claude에게는 핵심 규칙 요약(1,285자)만 전달하고, ④ 상태 확인 주기를 10초에서 45초로 늘렸습니다.",
        result:
          "==사진 1장당 토큰 75% 절감, 스타일 가이드 전달량 90.1% 감소==, 고정 지침 부담 25.2% 감소(유튜브 전용 서버는 ==86.5% 감소==), 불필요한 상태 확인 왕복 약 75% 감소라는 뚜렷한 효과를 얻었고 ==V-모델 자동 테스트 21종도 모두 통과==했습니다.",
        visualId: "naverblog-token",
      },
    ],

    // ⚠️ [05. 파이프라인] 섹션 표시 여부용 — 실제 도식 문구는 src/components/PipelineGraph.tsx (NaverBlogMcpGraph)에서 수정하세요!
    pipelineSteps: [
      "주제·사진 불러오기 (Google Drive)",
      "네이버 키워드·AI 브리핑·YouTube 전략 수집 (MCP)",
      "격리 토의 ↔ Gemini 4 Neon 1·2차 단일 집필",
      "코드 계약 검증 & Canva 썸네일 제작 (120초 터널)",
      "Playwright 네이버 임시저장 (발행 이중 차단) · 선택 /insta 로컬 스테이징",
      "V-모델 4계층 무결성 리포트 확인 후 사람이 직접 발행·게시",
    ],

    // ✏️ [05-B. 파이프라인 아래: 사진과 함께 보는 주요 기능 상세]
    featureShowcasesTitle: "주요 기능 및 동작 구조",
    featureShowcasesDesc:
      "실제 블로그 글쓰기 자동화부터 멀티 에이전트 역할 분리, 유튜브 수익화 전략 자동 동기화, 인스타 캐러셀 로컬 스테이징까지 핵심 동작 흐름입니다.",
    featureShowcases: [
      {
        badge: "FEATURE 01 · 글쓰기 자동화",
        title: "요청 한 번으로 자료 수집부터 네이버 임시저장·Canva 썸네일까지",
        imageName: "blog-request-workflow",
        summary:
          "\"날짜·장소 사진으로 블로그 글 써줘\"라고 요청하면 자료·키워드 조사, 전략 토의(최대 2R), Gemini 4 Neon 1·2차 단일 집필, Canva 썸네일 제작, 네이버 블로그 안전 임시저장까지 6단계로 이어집니다.",
        bullets: [
          "네이버 키워드 10~15개 사전 검색(AI 브리핑·블로그 탭 상위 10개) 결과를 표로 먼저 보고하고, ==협찬(3단 파이프 순수 검색 키워드)과 비협찬(추천 키워드 + 실경험 되묻기)으로 제목 전략을 이원화==합니다.",
          "1차 원고에서 타인·AI 출처 표절(85% 이상), 사진 캡션 중계, 협찬 배너 누락 같은 치명 오류를 자동 검사하고 주관 평가는 fill 추천 문구 3줄로 분리한 뒤, 문제가 없으면 dry_run 점검 후 곧바로 임시저장합니다.",
          "대표사진을 지정하면 ==반반 6안(선호 3 + 역동·다중사진 3, 재추천 시 외부 레퍼런스 10건 검색)== 비교 시트를 보여 주고, 120초 일회용 터널(GPS 제거·2~4장 개별 에셋)로 Canva MCP 제작·최종 검토 후 글 폴더 썸네일/에 저장합니다.",
        ],
      },
      {
        badge: "FEATURE 02 · 멀티 에이전트 구조",
        title: "실사용 런타임과 개발·리뷰 단계를 분리한 AI 에이전트 오케스트레이션",
        imageName: "agent-orchestration-architecture",
        summary:
          "글을 쓰는 실행 단계에서는 ==Claude가 지휘자, Gemini 4 Neon이 단일 집필자==로 역할을 나누고, 코드를 고칠 때는 ==구현 대화 기록을 차단한 독립 리뷰어==가 객관적으로 검증합니다.",
        bullets: [
          "실사용 시 Claude Desktop이 ==결정론적 코드 도구 33개(전체 39개 중, LLM 0)==·토의/압축 Agent(새 세션·도구 차단 컨텍스트 격리)·Single Writer(서론~결론 통째 집필)를 조율하고, ==기계적 코드 계약 검증과 사람 최종 승인(Human-in-the-Loop)==을 거쳐 안전하게 저장합니다.",
          "개발·유지보수 단계에서는 구현 담당(Driver 1명)의 대화 히스토리를 완전히 가린 ==Clean-Context 리뷰어(읽기 전용)==가 설계안과 git diff·CLAUDE.md만 보고 APPROVE/REVISE(최대 2R)를 판정해 확증 편향과 회귀 버그를 막습니다.",
        ],
      },
      {
        badge: "FEATURE 03 · 유튜브 전략 동기화",
        title: "최신 블로그 수익화·운영 트렌드를 자동 수집·요약해 글쓰기에 반영",
        imageName: "youtube-sync-workflow",
        summary:
          "약 3일마다 예약 실행(또는 \"/sync-youtube\" 입력)으로 관심 유튜브 채널의 새 영상을 모아, 홍보·잡담을 걸러내고 블로그 운영·수익화 핵심 전략만 자동 갱신합니다.",
        bullets: [
          "신규 채널은 1년 백필·이후 3개월 증분 수집하며, 새 영상이 11편 이상이면 백그라운드 병렬 수집 후 Gemini Map 압축(7일 캐시)으로 분기하고 10편 이하는 자막 원문을 바로 전달합니다.",
          "Claude와 Gemini가 최대 3라운드 Reduce 토의로 핵심 전략과 최근 이슈를 선별해 120자·형식 검증 및 중복·오래된 순 정리 후 youtube_guide.md(최대 20개)와 youtube_issues.md(최대 12개)에 자동 반영합니다.",
          "갱신 결과는 macOS 알림으로 보고하며, 다음 블로그 글을 쓸 때 최신 가이드(부록 C)가 자동으로 우선 반영됩니다.",
        ],
      },
      {
        badge: "FEATURE 04 · 인스타 게시물 만들기 (/insta)",
        title: "블로그 사실 기반 캡션과 5종 로테이션 디자인으로 인스타 캐러셀 로컬 스테이징",
        imageName: "instagram-post-workflow",
        summary:
          "블로그 임시저장 뒤 원할 때 \"/insta\"를 실행하면, Google Drive 인스타/<장소>/ 사진(최대 20장)으로 디자인 선택부터 캡션·1080×1350 캐러셀 렌더까지 ==로그인·업로드 없이 _insta_ready/에 로컬 스테이징==합니다.",
        bullets: [
          "30일 주기 디자인 트렌드 노트를 확인한 뒤, 최근 3개 게시물과 겹치지 않는 ==디자인 5종 로테이션 후보 3안==을 실제 사진 표지 비교 시트로 띄워 사용자가 직접 고르게 합니다(reroll 재추천 지원).",
          "캡션은 같은 대화의 블로그 최종 원고 사실(메뉴·가격·위치·시간·주차)만으로 새로 쓰고, ==해시태그 정확히 5개 고정·협찬 앞 두 줄 표기·'내돈내산' 차단==을 저장 전 코드 린트로 강제합니다.",
          "네이버 프로필을 쓰지 않는 ==비영구 headless Chromium(가상 호스트 외 외부 요청 전면 차단)==으로 EXIF·GPS를 제거한 1080×1350 JPEG·preview_grid.jpg·caption.txt를 _insta_ready/에 저장(이전본은 _insta_ready_이전/ 1세대 보관)해 휴대폰 앱에서 직접 게시합니다.",
        ],
      },
    ],

    // ✏️ [06. 성과 측정 — 추후 정량 결과를 채우시면 섹션이 자동으로 표시됩니다!]
    // 예시: { value: "약 60%", label: "초안 직접 수정 시간 감소", sublabel: "실사용 기준" }
    performanceMetrics: [],
    performanceNote: "",

    // ✏️ [07. 현재 한계 및 고치는 중] — 줄바꿈(\n)으로 구분하면 카드가 자동으로 나뉘어 표시됩니다!
    retrospective: {
      sectionTitle: "현재 한계 및 고치는 중",
      sectionSubtitle: "직접 운영하며 발견한 한계와 현재 보완 중인 과제",
      limitationLabel: "현재 한계 및 고치는 중",
      limitation:
        "Playwright로 네이버 스마트에디터 DOM에 직접 의존하고 있어, ==에디터 UI가 개편되면 셀렉터가 깨져 임시저장이 중단될 위험==이 있습니다. 이를 보완하기 위해 다중 셀렉터 폴백과 UI 변경을 조기에 감지하는 ==정기 스모크 테스트==를 추가하고 있습니다.\n현재 로컬 Mac과 Claude Desktop 단일 환경(stdio MCP)에 묶여 있어 ==외부나 모바일에서는 원격으로 실행하기 어렵습니다==. 핵심 도구 계층을 분리해 ==원격 MCP(Streamable HTTP) 전환과 중단 지점 재개(체크포인트) 구조==로 확장하는 작업을 진행 중입니다.",
    },
  },

  /* =====================================================================
     PROJECT 02 · SomaChat
  ===================================================================== */
  {
    // ✏️ [상단 헤더 & Overview 메타 카드]
    slug: "somachat",
    number: "02",
    category: "projects",
    assetFolder: "projects/02-somachat",
    title: "SomaChat",
    subtitle: "서울대병원 BMI Lab과 만든 환자 기록·의학 문헌 통합 Agentic RAG 기반 서비스",
    organization: "빅데이터 연합 동아리 BOAZ × 서울대학교병원 BMI Lab",
    period: "2025.02 ~ 2025.08",
    team: "5명",
    contribution: "40%",
    techStack: ["LangGraph", "GPT API", "Neo4j", "PineconeDB", "Tool Calling", "LLM-as-a-Judge", "Slack MCP", "Streamlit"],
    badge: "의료 AI Agent",
    githubUrl: "https://github.com/yoonwanggyu/Pediatric_Anesthesia_Agent",

    // ✏️ [상단 핵심 지표 카드 3개]
    metrics: [
      { value: "25 / 30건", label: "평가 질문 정답", sublabel: "기존 13건 대비 대폭 개선" },
      { value: "0.7 기준", label: "LLM-as-a-Judge", sublabel: "사실 일치 가중치 0.5 · 최대 3회 재검색" },
      { value: "2.6만 건", label: "의학 문헌 VectorDB", sublabel: "PubMed 초록 + 논문 95건" },
    ],

    // ✏️ [01. 핵심 요약]
    oneLineSummary:
      "소아마취 의료진이 한국어로 질문하면 환자 기록과 영문 의학 문헌(PubMed 초록 2.6만 건 + 논문 95건)을 ==4가지 경로로 나누어 찾고, LLM-as-a-Judge 점수로 검증==한 뒤 ==Slack MCP로 담당 의료진에게 바로 공유==하는 Agentic RAG 시스템입니다.",
    coreValues: [
      {
        title: "환자·문헌 4경로 맞춤 라우팅",
        description:
          "이름이나 ID로 특정된 환자만 Neo4j로 보내는 규칙과 ==Few-shot 라우터==를 두어, 엉뚱한 DB를 조회하는 실수를 줄였습니다.",
      },
      {
        title: "사실 일치 중심 채점·재검색",
        description:
          "관련성(0.2)·==사실 일치(0.5)==·완전성(0.3) 점수가 0.7 아래면 ==NIH 소아 의학 용어로 질문을 바꿔 최대 3번까지 다시 찾습니다==.",
      },
      {
        title: "MCP 통일 & Slack 바로 공유",
        description:
          "==검색 도구와 Slack을 모두 MCP로 통일 연결==해, 채팅창에서 확인한 결과를 곧바로 담당 간호사·의료진 멘션으로 보낼 수 있습니다.",
      },
    ],

    // ✏️ [02. 배경]
    backgroundBullets: [
      "==국내 소아 전담 마취과 전문의가 24명에 불과==해, 복잡한 임상 케이스가 발생하면 의료진이 타 병원 자문이나 제한된 자료에 의존해야 했고, 이로 인한 정보 접근 지연과 업무 과중이 곧바로 ==환자 안전을 위협하는 구조적 문제==로 이어졌습니다.",
      "진료 현장에서는 환자 임상 기록과 최신 영문 의학 논문을 함께 대조해야 했지만, 한국어 질문으로 영문 문헌을 검색할 때 의학 용어가 어긋나 검색이 빗나가기 쉬웠고, 기존 단일 RAG는 근거가 부족해도 그럴듯한 오답을 생성해 ==의료 현장에서 신뢰하기 어려운 한계==가 있었습니다.",
      "또한 분초를 다투는 바쁜 진료·수술 준비 환경에서 어렵게 자료를 찾더라도, 의료진이 ==내용을 직접 복사해 메신저에서 담당자를 찾아 붙여넣어 전달해야 하는 수작업 병목==이 반복되어 실시간 팀 협업 흐름이 끊어졌습니다.",
    ],
    asIsToBe: [
      {
        item: "환자·문헌 함께 찾기",
        asIs: "환자 기록과 PubMed 논문을 따로 찾아 직접 대조해야 함",
        toBe: "라우터가 질문 성격을 4경로로 나눠 Neo4j와 PineconeDB를 자동으로 이어 조회",
      },
      {
        item: "한→영 의학 용어 검색",
        asIs: "단순 번역으로 검색이 빗나가도 오답이 그대로 출력됨",
        toBe: "LLM-as-a-Judge 0.7 미만이면 NIH 소아 용어 표준화 등 3단계로 다시 검색",
      },
      {
        item: "의료진 간 결과 공유",
        asIs: "챗봇 답을 복사해 메신저에서 담당자를 찾아 따로 보내야 함",
        toBe: "Slack MCP로 '간호사한테 보내줘'라고 하면 채널에 담당자 멘션으로 바로 전달",
      },
    ],

    // ✏️ [03. 나의 역할]
    roleDetails: [
      {
        tag: "질문·MCP 기획",
        description:
          "소아마취 의료진이 자주 묻는 질문 유형을 정리하고, ==환자·문헌 검색 도구와 Slack 공유 기능을 모두 MCP 방식으로 통일==하자고 제안해 설계했습니다.",
      },
      {
        tag: "4경로 Router Agent",
        description:
          "환자·질병·혼합 질문을 == 환자 기록 단독 조회, 의학 문헌 단독 조회, 병렬 조회, 순차 조회 4가지 경로로 나누는 Few-shot JSON 라우터==를 구현했습니다.",
      },
      {
        tag: "채점·재검색 루프",
        description:
          "==사실 일치 비중을 0.5로 높인 가중 점수가 0.7 미만이면 3단계 영문 의학 질의 재작성으로 최대 3회 다시 찾고==, 끝내 못 찾으면 근거가 없다고 솔직히 알리는 루프를 만들었습니다.",
      },
      {
        tag: "Slack MCP 연동",
        description:
          "공유 요청을 감지하면 받는 사람 ID를 찾아 ==#소아마취 채널에 멘션과 함께 보내주는 노드==를 구현했습니다.",
      },
    ],

    // ✏️ [04. 세부 구현 및 트러블슈팅]
    deepDives: [
      {
        title: "01. 환자·질병·혼합 질문 4경로 라우팅",
        problem:
          "'3세 환자'처럼 특정되지 않은 표현을 환자 DB 조회로 잘못 분류하거나, 환자 진단명을 먼저 확인하지 않고 문헌만 바로 찾아 맥락이 빠지는 문제가 있었습니다.",
        solution:
          "==이름이나 ID로 특정된 환자만 Neo4j로 보내는 규칙==을 세우고, 경로별 예시를 담은 ==Few-shot JSON 라우터==로 필요한 DB만 정확히 호출하게 했습니다.",
        result:
          "질문 성격에 맞춰 ==환자 기록 단독 조회, 의학 문헌 단독 조회, 병렬 조회, 순차 조회 4가지 경로==로 알맞게 조회가 동작했습니다.",
        visualId: "somachat-router",
      },
      {
        title: "02. LLM-as-a-Judge 채점과 3단계 질의 재작성 루프",
        problem:
          "한국어를 영문 의학 용어로 옮길 때 단어가 어긋나 엉뚱한 논문이 나와도 AI가 유창하게 오답을 만들어 냈습니다.",
        solution:
          "RAGAS 평가 지표를 기반으로 의료 도메인에서 치명적인 환각을 막기 위해 ==사실 일치 비중을 0.5로 높인 가중 점수==(관련성 0.2·사실 일치 0.5·완전성 0.3)가 0.7 미만이면 ==1차 전문 번역 → 2차 NIH 소아 용어 표준화 → 3차 검색 표현 재구성 순으로 최대 3회 다시 찾고==, 3번 다 미달이면 근거 부족을 그대로 알렸습니다.",
        result:
          "Naive RAG 대비 서울대병원 BMI Lab 연구원이 검토한 ==평가 질문 30건에서 정답이 13건에서 25건으로 크게 올랐습니다==.",
        visualId: "somachat-judge",
      },
      {
        title: "03. Slack MCP 연동과 담당자 자동 전달",
        problem:
          "의료진이 찾은 내용을 동료에게 넘기려면 직접 복사해 메신저로 보내야 했고, 외부 도구가 늘어날수록 연결 코드가 제각각 복잡해졌습니다.",
        solution:
          "==검색 도구와 Slack을 MCP로 통일==해 관리하기 쉽게 만들고, 전송 요청 감지 → 담당자 ID 조회 → 채널 멘션 전송 흐름을 LangGraph 노드로 붙였습니다.",
        result:
          "챗봇 화면에서 ==바로 담당 간호사나 의료진에게 검증된 내용을 공유==할 수 있는 프로토타입을 완성했습니다.",
      },
    ],

    // ⚠️ [05. 파이프라인] 섹션 표시 여부용 — 실제 도식 문구는 src/components/PipelineGraph.tsx (SomaChatGraph)에서 수정하세요!
    pipelineSteps: [
      "의료진 한국어 질문 입력",
      "4경로 Router Agent 분기",
      "Neo4j 환자 기록 / PineconeDB 의학 문헌 MCP 검색",
      "LLM-as-a-Judge 가중 채점 (0.7 기준)",
      "미달 시 3단계 영문 의학 질의 재작성 (최대 3회)",
      "근거 기반 답변 생성 (미달 시 근거 부족 안내)",
      "Slack MCP 담당자 멘션 자동 공유",
    ],

    // ✏️ [06. 성과 측정 — 추후 정량 결과를 채우시면 섹션이 자동으로 표시됩니다!]
    // 예시: { value: "25 / 30건", label: "평가 질문 정답", sublabel: "기존 13건 → 25건 향상" }
    performanceMetrics: [],
    performanceNote: "",

    // ✏️ [07. 한계 및 회고] — 줄바꿈(\n)으로 구분하면 번호(01, 02…)가 자동으로 붙습니다!
    retrospective: {
      sectionTitle: "한계 및 회고",
      sectionSubtitle: "당시 한계와 지금의 나라면 바꿀 방향",
      limitationLabel: "한계",
      limitation:
        "실제 병원 환자 기록은 외부 반출이 불가해 가상 페르소나 데이터로 검증하면서 외부 GPT API를 그대로 사용했으나, ==실제 병원의 망분리·개인정보(PHI) 보안 환경은 아키텍처에 반영하지 못했습니다==.\nLLM-as-a-Judge 채점과 최대 3회 질의 재작성·재검색 루프를 직렬로 거치다 보니 ==응답 지연이 길어져 분초를 다투는 임상 현장에 그대로 투입하기에는 부담==이 있었습니다.",
      ifNowLabel: "지금의 나라면",
      ifNow:
        "사내 망분리 환경을 구축한 인턴 경험을 살려 외부 API 대신 ==온프레미스 로컬 LLM(Ollama·vLLM) 기반으로 전환==하고, 환자 식별 정보 마스킹 계층을 앞단에 두어 실제 병원 보안 요건을 충족했을 것입니다.\n소아마취처럼 전문 용어가 명확한 도메인은 ==합성 질의-근거 데이터(Synthetic QA)를 생성해 도메인 특화 임베딩 모델을 파인튜닝==해 1차 검색 정확도 자체를 끌어올려 재검색 횟수와 지연을 줄였을 것입니다.\n또한 Neo4j를 단순 노드 연결이 아닌 ==의료 온톨로지(환자–기저질환–약물–금기사항–처치) 스키마로 정교화==해, 복합 임상 질문에서도 탐색 경로를 구조적으로 보장했을 것입니다.",
    },
  },

  /* =====================================================================
     PROJECT 03 · 금융야호!
  ===================================================================== */
  {
    // ✏️ [상단 헤더 & Overview 메타 카드]
    slug: "geumyung-yaho",
    number: "03",
    category: "projects",
    assetFolder: "projects/03-geumyung-yaho",
    title: "금융야호!",
    subtitle: "복합 금융 질문을 의도 단위로 구조화해 세 DB를 함께 조회하는 Hybrid DB Query Agent",
    organization: "제10회 미래에셋증권 AI Festival",
    period: "2026.08 ~ 2026.09",
    team: "3명",
    contribution: "40%",
    techStack: ["HyperCLOVA X", "LangGraph", "RDB (NL2SQL)", "GraphDB", "VectorDB", "Ontology", "LLM-as-a-Judge"],
    badge: "금융 AI Agent",
    githubUrl: "https://github.com/yoonwanggyu/2026_10th_MIRAE-ASSET_AI-Festival",

    // ✏️ [상단 핵심 지표 카드 3개]
    metrics: [
      { value: "28 / 30건", label: "결합 SQL 정답", sublabel: "컴파일러 + LLM 2단 보완" },
      { value: "+13건", label: "정답 수 증가", sublabel: "컴파일러 단독 15건 → 28건" },
      { value: "5.3만 행", label: "3종 DB 구축", sublabel: "4개 금융상품군 통합" },
    ],

    // ✏️ [01. 핵심 요약]
    oneLineSummary:
      "수치 조건(RDB), 기업 지분·관계(GraphDB), 투자설명서 근거(VectorDB)가 한 문장에 섞인 복합 금융 질문을 ==DB 컬럼과 분리된 7가지 질문 요소로 먼저 정리·검증==한 뒤, ==규칙 컴파일러와 LLM 5단계 보완을 결합한 2단 NL2SQL==로 세 DB를 자동 스케줄링해 조회하는 Hybrid DB Query Agent입니다.",
    coreValues: [
      {
        title: "DB 구조와 분리된 질문 의도 구조화",
        description:
          "[IRNet (Guo et al., ACL 2019)](https://aclanthology.org/P19-1444/)의 중간표현 설계를 참고해 질문을 실제 컬럼명이 아닌 ==7가지 질문 요소로 먼저 정리==하고, 원문과 대조해 빠진 조건을 채워 넣었습니다.",
      },
      {
        title: "컴파일러 + LLM 2단 NL2SQL",
        description:
          "정형 조회는 규칙 컴파일러로 빠르게 처리하고, ==실패한 질문만 단계별 LLM 보완으로 다시 풀어 속도와 정확도를 함께 챙겼습니다==.",
      },
      {
        title: "의존성 기반 병렬·순차 조회",
        description:
          "RDB·GraphDB·VectorDB 중 ==서로 기다릴 필요 없는 조회는 동시에 실행==하고, 앞선 결과가 필요한 단계만 순서대로 이어 답변합니다.",
      },
    ],

    // ✏️ [02. 배경]
    backgroundBullets: [
      "'에코프로의 상장 자회사를 편입한 ETF 중 순자산이 가장 큰 상품의 위험요인은?'처럼 수치 조건(RDB)·기업 관계(GraphDB)·투자설명서(VectorDB)가 한 문장에 섞인 질문은 DB 하나로 답하기 어려웠습니다.",
      "LLM이 SQL을 한 번에 짜면 없는 컬럼 이름을 지어내는 실수가 생겼고, 규칙 기반 컴파일러만 쓰면 정형화된 질문 밖의 복합 질의 절반(15/30건)을 처리하지 못했습니다.",
    ],
    asIsToBe: [
      {
        item: "복합 금융 질문 해석",
        asIs: "LLM이 DB 컬럼에 바로 맞추다 '장내' 같은 핵심 조건을 빠뜨림",
        toBe: "7가지 질문 요소로 먼저 나눈 뒤 ==LLM-as-a-Judge가 원문과 대조해 빠진 조건을 복구==",
      },
      {
        item: "NL2SQL 정확도·속도",
        asIs: "컴파일러 단독(15/30건)과 LLM 단독(20/30건) 모두 아쉬움이 남음",
        toBe: "컴파일러로 먼저 풀고 실패한 건만 에러·컬럼 목록과 함께 ==LLM 5단계로 보완(28/30건)==",
      },
      {
        item: "DB 구조 변경 대응",
        asIs: "테이블이나 컬럼이 바뀌면 질문 분석 프롬프트까지 전부 고쳐야 함",
        toBe: "==질문 해석(중간 표현)과 실제 쿼리 생성을 분리==해 유지보수 부담을 줄임",
      },
    ],

    // ✏️ [03. 나의 역할]
    roleDetails: [
      {
        tag: "질문 의도 구조화·검증",
        description:
          "[IRNet (Guo et al., ACL 2019)](https://aclanthology.org/P19-1444/)과 [Break It Down (Wolfson et al., TACL 2020)](https://aclanthology.org/2020.tacl-1.13/)을 참고해, 복합 질문을 DB 구조와 무관한 ==7가지 요소(질문 목적·상품군·대상 기업/상품·필터 조건·기업 간 관계·정렬 기준·답변 형식)로 분해==하고 누락된 조건을 원문과 대조해 복구하는 검증 단계를 설계했습니다.",
      },
      {
        tag: "2단 NL2SQL 구현",
        description:
          "정형 질의는 규칙 컴파일러로 처리하고, 실패 시 [XiYan-SQL (Gao et al., 2025)](https://arxiv.org/abs/2507.04701)의 스키마 필터링, [DIN-SQL (Pourreza & Rafiei, NeurIPS 2023)](https://arxiv.org/abs/2304.11015)의 단계별 질의 분해, [CHASE-SQL (Pourreza et al., 2024)](https://arxiv.org/abs/2410.01943)의 오류 기반 쿼리 수정·재시도를 결합한 ==LLM 5단계 보완 파이프라인==을 구현했습니다.",
      },
      {
        tag: "DB 실행 스케줄링·온톨로지",
        description:
          "세 DB 간 선후 의존성을 분석해 독립 조회는 동시에 실행하고 연계 조회는 순차 실행하는 ==단계별 병렬·순차 실행 스케줄러==와 4개 금융상품군 온톨로지 구조를 설계했습니다.",
      },
    ],

    // ✏️ [04. 세부 구현 및 트러블슈팅]
    deepDives: [
      {
        title: "01. 질문 의도 7가지 요소 구조화와 누락 조건 자동 복구",
        problem:
          "여러 조건이 섞인 금융 질문을 LLM에 바로 넘기면 '장내' 같은 중요한 필터가 빠져도 알아채기 어렵고, DB 컬럼 이름이 바뀔 때마다 질문 분석 프롬프트가 어긋났습니다.",
        solution:
          "[IRNet (Guo et al., ACL 2019)](https://aclanthology.org/P19-1444/)과 [Break It Down (Wolfson et al., TACL 2020)](https://aclanthology.org/2020.tacl-1.13/)에서 착안해 컬럼명 대신 7가지 질문 요소로 1차 의도를 추출한 뒤, ==LLM-as-a-Judge가 원래 질문과 비교해 빠진 조건을 자동으로 채워 넣도록== 만들었습니다.",
        result:
          "1차에서 빠졌던 필터 조건을 검증 단계에서 되살렸고, ==DB 구조가 바뀌어도 질문 분석 단계는 건드리지 않아도 되는 구조==를 얻었습니다.",
        visualId: "yaho-intent",
      },
      {
        title: "02. 컴파일러 우선 + LLM 5단계 보완 2단 NL2SQL",
        problem:
          "팀 안에서도 빠르고 예측 가능한 규칙 컴파일러를 쓸지, 복잡한 질문에 강한 LLM SQL 생성을 쓸지 의견이 갈렸습니다.",
        solution:
          "예상 질문 30건으로 두 방식을 직접 비교(컴파일러 15건 vs LLM 20건)한 뒤, ==컴파일러를 먼저 돌리고 실패한 건만 에러 내용과 실제 컬럼 목록을 붙여 LLM 5단계로 넘겼습니다==. 이때 필요한 테이블·컬럼만 추리는 [XiYan-SQL (2025)](https://arxiv.org/abs/2507.04701), 단계별 분해 생성의 [DIN-SQL (NeurIPS 2023)](https://arxiv.org/abs/2304.11015), 실행 오류 기반 재시도의 [CHASE-SQL (2024)](https://arxiv.org/abs/2410.01943) 설계를 반영했습니다.",
        result:
          "안정적인 속도와 복잡한 질문 대응력을 모두 챙겨 ==30건 중 28건에서 정확한 SQL을 만들어 냈습니다==.",
        visualId: "yaho-nl2sql",
      },
    ],

    // ⚠️ [05. 파이프라인] 섹션 표시 여부용 — 실제 도식 문구는 src/components/PipelineGraph.tsx (YahoGraph)에서 수정하세요!
    pipelineSteps: [
      "복합 금융 질문 입력",
      "7가지 질문 요소로 의도 구조화 (DB 스키마 독립)",
      "LLM-as-a-Judge 원문 대조·누락 조건 교정",
      "DB 간 의존성 분석 및 병렬·순차 실행 계획 수립",
      "RDB(2단 NL2SQL) · GraphDB · VectorDB 병렬·연계 조회",
      "3종 DB 결과 종합 & 근거 기반 금융 답변 생성",
    ],

    // ✏️ [06. 성과 측정 — 추후 정량 결과를 채우시면 섹션이 자동으로 표시됩니다!]
    // 예시: { value: "28 / 30건", label: "결합 NL2SQL 정답", sublabel: "컴파일러 단독 15건 대비 +13건" }
    performanceMetrics: [],
    performanceNote: "",

    // ✏️ [07. 한계 및 회고] — 줄바꿈(\n)으로 구분하면 번호(01, 02…)가 자동으로 붙습니다!
    retrospective: {
      sectionTitle: "한계 및 회고",
      sectionSubtitle: "당시 한계와 지금의 나라면 바꿀 방향",
      limitationLabel: "한계",
      limitation:
        "대회 기간 내 5.3만 행 정적 스냅샷 DB와 평가 질문 30건 기준으로 검증했기 때문에, ==신규 시세·공시가 매일 유입되는 일일 증분 적재(ETL)나 다수 동시 요청 시의 지연·비용 최적화==까지는 다루지 못했습니다.\n의도 검증(LLM-as-a-Judge)과 5단계 LLM SQL 보완을 순차 실행하는 구조 특성상, ==복합 질의 1건당 LLM 호출 횟수와 토큰 소모가 늘어나는 트레이드오프==가 있었습니다.",
      ifNowLabel: "지금의 나라면",
      ifNow:
        "자주 들어오는 금융 질의 패턴과 검증된 SQL을 ==시맨틱 캐시·Few-shot 예시 저장소로 축적==해 반복 호출 비용과 지연을 줄이고, SQL 실행 결과가 0건이거나 이상치일 때 조건을 자동 점검하는 후처리 검증과 ==일일 증분 적재(ETL) 파이프라인==까지 함께 설계했을 것입니다.\n에이전트 실행 환경을 체계적으로 제어하는 ==Harness Engineering을 도입해 단계별 토큰·지연 계측, 질문별 필요한 스키마만 동적 주입하는 컨텍스트 관리, 자동 회귀 평가셋==으로 모델·프롬프트 변경 시 품질 저하를 정량적으로 통제했을 것입니다.",
    },
  },

  /* =====================================================================
     PROJECT 04 · FIN문철 : 투자대법관
  ===================================================================== */
  {
    // ✏️ [상단 헤더 & Overview 메타 카드]
    slug: "fin-muncheol",
    number: "04",
    category: "projects",
    assetFolder: "projects/04-fin-muncheol",
    title: "FIN문철 : 투자대법관",
    subtitle: "질문을 5개 Task로 분류해 업무별 도구 13개를 호출하는 주식 비서 Agent",
    organization: "제9회 미래에셋증권 AI Festival",
    period: "2025.06 ~ 2025.07",
    team: "3명",
    contribution: "40%",
    techStack: ["HyperCLOVA X", "LangGraph", "LangChain", "Tool Calling", "FastAPI", "Redis", "Docker", "NCloud"],
    badge: "금융 AI Agent",
    githubUrl: "https://github.com/yoonwanggyu/MIRAE_ASSET_AI-Festival",

    // ✏️ [상단 핵심 지표 카드 3개]
    metrics: [
      { value: "13개", label: "Task별 전문 도구", sublabel: "5개 Task 유형 분류 처리" },
      { value: "19개월", label: "Redis 사전 적재", sublabel: "2024.01 ~ 2025.07 시세" },
      { value: "NCloud", label: "실서비스 API 배포", sublabel: "FastAPI · Docker 구성" },
    ],

    // ✏️ [01. 핵심 요약]
    oneLineSummary:
      "종가 조회부터 RSI·볼린저밴드 기술적 지표 계산, 기준이 모호한 투자 질문 되묻기까지 ==질문을 먼저 5개 Task로 나눠 도구 후보를 줄이고==, ==19개월치 시세를 Redis에 미리 올려 NCloud에 FastAPI·Docker로 배포==한 주식 비서 AI Agent입니다.",
    coreValues: [
      {
        title: "5개 Task 선분류로 도구 오호출 줄이기",
        description:
          "도구 13개를 한꺼번에 보여주지 않고 ==먼저 5개 Task로 분류==해, AI가 최대 8개 후보 안에서만 고르도록 범위를 좁혔습니다.",
      },
      {
        title: "계산은 파이썬에, 모호한 질문은 되묻기",
        description:
          "==RSI·볼린저밴드 같은 지표 계산은 전부 파이썬 코드에 맡기고==, 기준이 없는 질문은 기준을 제안하며 되묻게 해 오답을 막았습니다.",
      },
      {
        title: "Redis 사전 적재 & NCloud 실배포",
        description:
          "==19개월치 시세를 Redis에 미리 넣어 두고 FastAPI·Docker로 NCloud에 배포==해, 실시간 평가 요청에도 안정적으로 답했습니다.",
      },
    ],

    // ✏️ [02. 배경]
    backgroundBullets: [
      "주식 질문은 ==단순 시세 조회, 조건 검색, 기술적 지표 계산, '지금 사도 될까?' 같은 추상적인 질문까지== 성격이 제각각이라 도구 10개 이상을 한 번에 넘기면 AI가 엉뚱한 도구를 고르는 일이 잦았습니다.",
      "'최근', '많이 오른 종목'처럼 ==기준이 모호한 질문에 AI가 마음대로 기준을 정해 답하거나, RSI 같은 지표 숫자를 임의로 계산해== 틀리는 문제를 해결해야 했습니다.",
    ],
    asIsToBe: [
      {
        item: "여러 도구 중 정확한 선택",
        asIs: "13개 도구를 한 번에 연결하면 엉뚱한 도구 호출과 날짜 형식 오류가 잦음",
        toBe: "5개 Task로 먼저 분류한 뒤 해당 도구(최대 8개)와 상세한 설명만 연결",
      },
      {
        item: "모호한 질문·지표 계산",
        asIs: "기준 없는 질문에 임의로 답하거나 AI가 기술적 지표 수치를 추측",
        toBe: "모호한 질문은 기준을 제안하며 되묻게 하고, 모든 지표 계산은 파이썬 도구로 수행",
      },
      {
        item: "실시간 API 응답 속도",
        asIs: "질문마다 외부 시세를 새로 불러오면 응답이 느려지거나 시간 초과 발생",
        toBe: "19개월치 시세를 Redis에 미리 넣어 FastAPI·Docker NCloud API로 빠르게 응답",
      },
    ],

    // ✏️ [03. 나의 역할]
    roleDetails: [
      {
        tag: "Decision Task 설계",
        description:
          "질문을 ==5개 Task(시세 조회, 수치 조건 검색, 기술적 지표, 모호한 질문 되묻기, 투자 판단)로 나누는 4단 구조 TASK_ROUTER_PROMPT==를 설계했습니다.",
      },
      {
        tag: "전문 도구 13개 구현",
        description:
          "==Task별 파이썬 도구 13개를 직접 만들고==, 종목명·날짜(YYYY-MM-DD)·항목 형식과 예시 질문까지 자세히 적은 ==표준 docstring을 맞췄습니다==.",
      },
      {
        tag: "Redis·NCloud 배포",
        description:
          "==19개월치 시세 데이터(2024.01~2025.07)를 Redis에 미리 적재==하고, FastAPI·Docker로 NCloud 실서비스 API를 띄우는 작업에 참여했습니다.",
      },
    ],

    // ✏️ [04. 세부 구현 및 트러블슈팅]
    deepDives: [
      {
        title: "01. 5개 Task 선분류 및 표준 Docstring 기반 도구 호출 설계",
        problem:
          "도구 13개를 한 에이전트에 모두 연결하자 비슷한 시세·지표 도구끼리 헷갈려 엉뚱한 도구를 호출하거나 종목명·날짜·연산자 형식이 자주 깨졌습니다.",
        solution:
          "ROLE·Task 정의·Few-shot 예시(2~7개)·출력 제약으로 구성한 ==4단 질문 분류 프롬프트로 먼저 5개 Task로 나눠 후보 도구를 최대 8개로 줄이고==, 모든 도구 설명서에 인자 허용값·날짜 형식(YYYY-MM-DD)·대표 예시 질문을 표준화했습니다.",
        result:
          "==분류된 Task 범위 안에서만 HyperCLOVA X가 도구를 고르고 정확한 인자를 추출==하게 됐으며, 설명서를 구체화할수록 도구 선택 안정성이 뚜렷하게 높아졌습니다.",
        visualId: "fin-task",
      },
      {
        title: "02. 파이썬(Pandas·NumPy) 기반 기술적 지표 5종 및 복합 조건 직접 계산",
        problem:
          "LLM에게 RSI·볼린저밴드·이동평균 이격률이나 전일 대비 등락률을 직접 계산하게 하면 수치를 임의로 지어내거나, 휴장일·0 나눗셈·복합 조건 결합에서 오류가 발생했습니다.",
        solution:
          "==RSI(14일 EWM)·골든/데드크로스·이평선 이격률·볼린저밴드(20일 MA ± 2σ)·거래량 급증과 Task 2 복합 조건 교집합 스크리닝==을 모두 Pandas·NumPy 파이썬 도구로 구현하고, Redis 19개월 시세 캐시·yfinance 폴백·한국 공휴일 방어 로직을 결합했습니다.",
        result:
          "==지표 수치는 LLM이 임의로 만들지 못하게 원천 차단==하고, 실제 시세로 계산한 정확한 근거 수치와 함께 최종 답변을 반환할 수 있었습니다.",
        visualId: "fin-indicators",
      },
    ],

    // ⚠️ [05. 파이프라인] 섹션 표시 여부용 — 실제 도식 문구는 src/components/PipelineGraph.tsx (FinMuncheolGraph)에서 수정하세요!
    pipelineSteps: [
      "투자자 자연어 질문 (FastAPI)",
      "5개 Task 유형 먼저 분류 (HyperCLOVA X)",
      "해당 Task 전용 도구 선택 (13개 중 후보 축소)",
      "Redis 19개월 시세 조회 & 파이썬 지표 계산",
      "모호한 질문은 기준 제시 후 되묻기 (Task 4)",
      "정량 수치 근거와 함께 최종 답변 반환 (NCloud)",
    ],

    // ✏️ [06. 성과 측정 — 추후 정량 결과를 채우시면 섹션이 자동으로 표시됩니다!]
    performanceMetrics: [],
    performanceNote: "",

    // ✏️ [07. 한계 및 회고] — 줄바꿈(\n)으로 구분하면 번호(01, 02…)가 자동으로 붙습니다!
    retrospective: {
      sectionTitle: "한계 및 회고",
      sectionSubtitle: "당시 한계와 지금의 나라면 바꿀 방향",
      limitationLabel: "한계",
      limitation:
        "시세 비교·조건 필터·기술적 지표마다 13개 전용 도구의 고정 계산 로직을 전부 개별 하드코딩하다 보니, ==새로운 지표를 추가하거나 'RSI 30 이하 + 거래량 급증 + 투자 판단'처럼 여러 Task가 섞인 복합 질문에는 유연하게 대응하기 어려웠습니다==.\n질문당 단일 5-Task 경로만 타는 정적 라우터 구조였고, Redis 캐시(19개월) 역시 고정 적재 방식이라 ==장 마감 후 실시간 데이터 자동 갱신과 도구별 회귀 검증 자동화==까지는 다루지 못했습니다.",
      ifNowLabel: "지금의 나라면",
      ifNow:
        "고정 도구 13개를 단일 라우터에 매달기보다, ==오케스트레이터(지휘자)가 복합 질문을 세부 작업으로 분해해 시세 조회·지표 계산·공시 분석 서브 에이전트(Sub-agent)에 병렬 위임==하고 결과를 종합하는 멀티 에이전트 오케스트레이션 구조로 재설계했을 것입니다.\n에이전트가 자율적으로 계산을 조합하되 수치 환각을 막기 위해, ==Harness Engineering 관점에서 격리된 Python 계산 샌드박스, 도구 입출력 스키마 자동 검증, 장 마감 배치 적재와 회귀 테스트셋==을 결합해 확장성과 정확도를 동시에 확보했을 것입니다.",
    },
  },

  /* =====================================================================
     PROJECT 05 · Kard-Toon
  ===================================================================== */
  {
    // ✏️ [상단 헤더 & Overview 메타 카드]
    slug: "kard-toon",
    number: "05",
    category: "projects",
    assetFolder: "projects/05-kard-toon",
    title: "Kard-Toon",
    subtitle: "소비 내역 기반 근거 있는 카드 추천과 생성형 AI 4컷 만화 광고",
    organization: "제6회 KB국민은행 AI Challenge",
    period: "2024.07 ~ 2024.08",
    team: "3명",
    contribution: "40%",
    techStack: ["LLM", "RAG", "ReAct", "Reranker", "Stable Diffusion", "YOLO Face Detection", "FastAPI"],
    badge: "최우수상 (KB국민은행상)",
    awardRibbon: {
      topArc: "KB AI CHALLENGE",
      titleKo: "최우수상",
      subtitleEn: "GRAND PRIZE",
      pillText: "제6회 KB국민은행 AI Challenge 최우수상",
    },
    githubUrl: "https://github.com/yoonwanggyu/KB-AI-Challenge",

    // ✏️ [상단 핵심 지표 카드 3개]
    metrics: [
      { value: "최우수상", label: "KB국민은행 AI Challenge", sublabel: "KB국민은행상 수상" },
      { value: "157개", label: "KB 카드 RAG DB", sublabel: "보유 카드 제외 비교 추천" },
      { value: "3단계", label: "추천 체인 + Reranker", sublabel: "ReAct 할인액 직접 계산" },
    ],

    // ✏️ [01. 핵심 요약]
    oneLineSummary:
      "고객의 실제 소비 내역을 바탕으로 KB 카드 157개 중 가장 알맞은 카드를 ==RAG+Reranker로 고르고, ReAct 방식으로 예상 할인 금액을 직접 계산해 근거를 남긴 뒤== ==Stable Diffusion과 YOLO 얼굴 인식으로 4컷 만화 광고까지 자동으로 만들어 주는== AI 마케팅 도구입니다.",
    coreValues: [
      {
        title: "ReAct로 할인 금액 직접 계산",
        description:
          "==Thought → Action → Observation 단계==를 거쳐 업종별 실제 소비액과 할인율을 직접 계산해, 없는 혜택을 지어내는 문제를 막았습니다.",
      },
      {
        title: "긴 안내 문자 대신 4컷 만화",
        description:
          "읽기 지루한 긴 문자 대신 ==Few-shot 스토리보드와 Stable Diffusion==으로 고객 성향에 맞춘 4컷 만화 광고를 자동으로 만들었습니다.",
      },
      {
        title: "YOLO 얼굴 회피 말풍선 배치",
        description:
          "==YOLO 얼굴 감지로 캐릭터 얼굴이 없는 빈 칸을 찾아 말풍선을 자동 배치==해, 그림을 가리지 않고 깔끔하게 읽히도록 했습니다.",
      },
    ],

    // ✏️ [02. 배경]
    backgroundBullets: [
      "자료 조사 결과 금융소비자의 65.8%가 추천 금융상품을 믿지 못했고, 가장 큰 이유가 '추천 기준이 불분명해서(53.7%)'였습니다.",
      "KB고객으로서 카드 혜택은 긴 글자 문자로만 와서 한눈에 이해하기 어렵고, 실제 추천 받은 카드를 사용했을 때 받을 수 있는 혜택을 직접 계산해야 했기에 결과적으로 추천 받은 카드를 사용하지 않았습니다.",
    ],
    asIsToBe: [
      {
        item: "카드 추천 신뢰성",
        asIs: "왜 이 카드를 추천했는지, 실제로 얼마나 아끼는지 근거가 뚜렷하지 않음",
        toBe: "보유 카드와 비교해 업종별 예상 할인 금액을 ReAct로 직접 계산해 보여줌",
      },
      {
        item: "혜택 전달 방식",
        asIs: "읽기 힘든 긴 텍스트 문자 · 광고 1건 제작에 평균 7주 소요",
        toBe: "고객 소비 성향에 맞춘 4컷 만화 광고와 계산 근거를 FastAPI 웹에서 바로 생성",
      },
      {
        item: "만화 가독성",
        asIs: "고정된 위치에 말풍선을 올리면 캐릭터 얼굴을 가리는 경우가 잦음",
        toBe: "YOLO 얼굴 인식으로 얼굴이 없는 빈 영역을 찾아 말풍선을 자동 배치",
      },
    ],

    // ✏️ [03. 나의 역할]
    roleDetails: [
      {
        tag: "아이디어 기획",
        description:
          "긴 카드 안내 문자를 읽기 불편했던 경험에서 출발해 ==‘소비 근거를 담은 4컷 만화 광고’ 콘셉트를 기획하고 제안==했습니다.",
      },
      {
        tag: "RAG 추천 · ReAct 계산",
        description:
          "==KB 카드 157개 RAG 검색 + 3단계 Prompt Chaining + Reranker 추천 흐름==과, 예상 할인 금액을 단계별로 계산하는 ==ReAct 프롬프트==를 구현했습니다.",
      },
      {
        tag: "4컷 만화 · YOLO 배치",
        description:
          "Few-shot 4컷 스토리보드 기반 Stable Diffusion 이미지 생성과 ==YOLO 얼굴 감지를 활용한 빈 칸 말풍선 자동 배치==를 구현했습니다.",
      },
    ],

    // ✏️ [04. 세부 구현 및 트러블슈팅]
    deepDives: [
      {
        title: "01. RAG + Reranker 카드 추천과 ReAct 할인액 직접 계산",
        problem:
          "LLM에게 광고 문구를 바로 쓰게 하면 약관에 없는 할인율을 지어내거나 총 할인 금액을 틀리게 적는 일이 생겼습니다.",
        solution:
          "고객 소비 내역과 보유 카드 혜택을 RAG로 불러와 3단계 체인·Reranker로 카드를 고른 뒤, ==ReAct(Thought→Action→Observation)로 업종별 할인액과 합계를 하나씩 계산==하게 했습니다.",
        result:
          "실제 소비 내역 기준 ==교통·음식점별 할인 금액과 총 절약액을 투명한 계산 과정과 함께== 보여줄 수 있었습니다.",
        visualId: "kardtoon-react",
      },
      {
        title: "02. Stable Diffusion 4컷 만화 생성 & YOLO 말풍선 자동 배치",
        problem:
          "프롬프트를 자유롭게 만들면 혜택과 상관없는 장면이 나오고, 정해진 자리에 말풍선을 올리면 캐릭터 얼굴을 가려 광고 완성도가 떨어졌습니다.",
        solution:
          "4컷 스토리보드(도입-불편-추천-혜택) 틀을 Few-shot으로 고정하고, 만들어진 컷마다 ==YOLO 얼굴 감지 모델로 4등분 영역 중 얼굴이 없는 빈 칸을 찾아 말풍선을 배치==했습니다.",
        result:
          "고객 성향에 맞춘 읽기 편한 4컷 만화 광고를 ==관리자 웹에서 확인하고 발송까지 이어지는 형태로 완성==했습니다.",
        visualId: "kardtoon-yolo",
      },
    ],

    // ⚠️ [05. 파이프라인] 섹션 표시 여부용 — 실제 도식 문구는 src/components/PipelineGraph.tsx (KardToonGraph)에서 수정하세요!
    pipelineSteps: [
      "고객 소비 내역·보유 카드 확인",
      "KB 카드 157개 RAG + 3단계 체인·Reranker 추천",
      "ReAct 업종별 예상 할인 금액 직접 계산",
      "Few-shot 4컷 스토리보드 & 대사 작성",
      "Stable Diffusion 4컷 만화 이미지 생성",
      "YOLO 얼굴 인식으로 빈 칸에 말풍선 자동 배치",
      "FastAPI 관리자 웹에서 검수 후 발송",
    ],

    // ✏️ [06. 성과 측정 — 추후 정량 결과를 채우시면 섹션이 자동으로 표시됩니다!]
    performanceMetrics: [],
    performanceNote: "",

    // ✏️ [07. 한계 및 회고] — 줄바꿈(\n)으로 구분하면 번호(01, 02…)가 자동으로 붙습니다!
    retrospective: {
      sectionTitle: "한계 및 회고",
      sectionSubtitle: "당시 한계와 지금의 나라면 바꿀 방향",
      limitationLabel: "한계",
      limitation:
        "서울시 카드 소비 데이터를 기반으로 구축했으나 실제 은행 고객 로그 대신 ==가상 페르소나를 사용하면서 가맹점·업종 카테고리가 깔끔하게 분류되지 않는 한계==가 있었고, 다양한 소비 패턴을 검증할 정량 테스트셋이 부족했습니다.\nReAct 체인에서 할인액 계산을 LLM 추론에 부분 의존해 ==전월 실적·월 할인 한도 같은 복잡한 카드 약관 조건을 안정적으로 처리하기 어려웠고==, 4컷 이미지 생성 지연과 컷 간 캐릭터 일관성 유지가 실서비스 적용의 병목이었습니다.",
      ifNowLabel: "지금의 나라면",
      ifNow:
        "결제 내역을 ==표준 업종 분류 체계(MCC·카드사 업종 온톨로지)로 먼저 정규화하는 전처리 파이프라인==을 두고, 다양한 소비 시나리오 합성 데이터로 ==카테고리 분류·카드 추천·할인 계산 정확도를 단계별 자동 평가셋으로 검증==했을 것입니다.\n할인액·전월 실적·월 한도 계산은 LLM 추론에서 완전히 분리해 ==결정론적 Python 규칙 엔진 도구(Tool Calling)로 고정==하고, ==LangGraph 상태 그래프와 비동기 이미지 생성 큐==로 추천→계산→4컷 생성→YOLO 말풍선 검수 단계를 분리해 정확도와 응답 속도를 함께 끌어올렸을 것입니다.",
    },
  },
];
