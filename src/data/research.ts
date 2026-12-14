import { AwardRibbonInfo } from "./types";

/**
 * =====================================================================
 * ✏️ [직접 수정하는 곳] Research (연구 실적 2건 — 메인 카드 + 학술 상세 페이지 통합)
 * - 연구 1 (prag-lda): KCC 2026 논문 (KCC2026_논문.pdf 기반)
 * - 연구 2 (korean-preference-leakage): KDISS 2026 포스터 & 캡스톤 우수상 (발표/포스터 PDF 기반)
 * - 이 파일 한 곳만 수정하면 메인 페이지 카드와 상세 페이지 모두 바로 반영됩니다!
 * =====================================================================
 */

export interface PaperAuthor {
  name: string;
  nameEn?: string;
  mark?: string; // 예: "1", "†"
  highlight?: boolean;
}

export interface PaperLinkButton {
  label: string;
  href: string;
  kind: "paper" | "code" | "poster" | "pdf";
}

export interface ResearchQuestionItem {
  tag: string;
  title: string;
  question: string;
  answerHighlight: string;
}

export interface MethodProbeBar {
  label: string;
  value: number; // 0 ~ 100
  valueText?: string;
  note: string;
  accent?: boolean;
}

export interface MethodEquation {
  num: string;
  label: string;
  formula: string;
}

export interface MethodSubsection {
  number: string;
  heading: string;
  body: string;
  probeBars?: MethodProbeBar[];
  equations?: MethodEquation[];
}

export interface AcademicTableRow {
  cells: string[];
  highlight?: boolean;
  muted?: boolean;
  groupStart?: boolean;
  accentColIndex?: number;
}

export interface AcademicTable {
  title?: string;
  headers: string[];
  alignLeftCols?: number[]; // 왼쪽 정렬할 열 인덱스 (기본 0)
  rows: AcademicTableRow[];
  caption: string;
  analysis?: string;
}

export interface PracticalImplication {
  num: string;
  title: string;
  basis: string;
  action: string;
}

export interface PaperFigure {
  title?: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ResearchPaperContent {
  titleKo: string;
  titleEn: string;
  authors: PaperAuthor[];
  authorFootnote?: string;
  affiliation: string;
  affiliationUrl?: string;
  venue: string;
  awardBanner?: string;
  externalLinks: PaperLinkButton[];
  teaserCaption: string;
  abstractTitle: string;
  abstract: string;
  introTitle: string;
  introduction: string[];
  researchQuestions?: ResearchQuestionItem[];
  methodTitle: string;
  methodSubsections: MethodSubsection[];
  experimentsTitle: string;
  experimentsSetup: string;
  tables: AcademicTable[];
  extraFigures?: PaperFigure[];
  conclusionTitle: string;
  conclusion: string;
  implications?: PracticalImplication[];
  bibtex?: string;
}

export interface ResearchEntry {
  // ✏️ 메인 페이지 Research 카드에 표시되는 정보
  slug: string;
  number: string;
  assetFolder: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  team: string;
  contribution: string;
  techStack: string[];
  badges?: string[]; // 카드 제목 위에 표시할 배지 목록
  awardRibbon?: AwardRibbonInfo;
  githubUrl?: string;
  // ✏️ 상세 페이지(/research/[slug])에 표시되는 학술 프로젝트 페이지 내용
  paper: ResearchPaperContent;
}

export const researches: ResearchEntry[] = [
  // ===================================================================
  // 01. KCC 2026 논문 — Parametric RAG의 노이즈 필터링 기법 (PRAG-LDA)
  // ===================================================================
  {
    slug: "prag-lda",
    number: "01",
    assetFolder: "research/01-prag-lda",
    title: "잠재 분포 정렬을 통한 파라메트릭 RAG의 노이즈 필터링 기법",
    subtitle: "문서 LoRA 병합 이전 단계에서 KL-Divergence 대조 학습으로 노이즈 문서 LoRA를 제거하는 PRAG-LDA",
    organization: "단국대학교 IRDM Lab",
    period: "2025.10 ~ 2026.06",
    team: "2명 (지도교수 포함)",
    contribution: "80%",
    techStack: [ "Parametric RAG", "RAG", "LoRA / PEFT", "PyTorch", "KL Divergence", "Llama-3.2-1B"],
    badges: ["KCC 2026 제1저자", "단국대학교 IRDM Lab"],
    githubUrl: "https://github.com/yoonwanggyu/PRAG_LDA",

    // ✏️ [직접 수정] /research/prag-lda 상세 페이지 내용
    paper: {
      titleKo: "잠재 분포 정렬을 통한 파라메트릭 RAG의 노이즈 필터링 기법",
      titleEn: "Latent Distribution Alignment for Noise Filtering in Parametric RAG",
      authors: [
        { name: "윤왕규", nameEn: "Wanggyu Yoon", mark: "1", highlight: true },
        { name: "설진석", nameEn: "Jinseok Seol", mark: "†" },
      ],
      authorFootnote: "1 제1저자 (First Author) · † 교신저자 (Corresponding Author)",
      affiliation: "단국대학교 IRDM Lab (Dankook University)",
      affiliationUrl: "https://dku-irdm.github.io/",
      venue: "2026 한국컴퓨터종합학술대회 (KCC 2026) · pp. 1913–1915",
      externalLinks: [
        {
          label: "Paper (DBpia)",
          href: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12929844",
          kind: "paper",
        },
        {
          label: "Code",
          href: "https://github.com/yoonwanggyu/PRAG_LDA",
          kind: "code",
        },
      ],
      teaserCaption:
        "PRAG-LDA 전체 프레임워크: 검색된 문서 LoRA들을 모델 가중치에 병합하기 전, Query Encoder가 예측한 질의 분포와 문서 LoRA 분포 간 KL-Divergence를 비교하여 노이즈 LoRA를 사전에 제거합니다.",

      abstractTitle: "Abstract",
      abstract:
        "검색 증강 생성(RAG) 기법은 근래 대형 언어 모델(LLM) 활용 기법으로 널리 사용되고 있으나, 컨텍스트 길이의 한계로 인해 주입할 수 있는 정보에 한계가 있다. 이를 극복하기 위한 한 가지 방법으로, 증강할 문서를 LoRA의 형태로 파라미터 내재화하여 추론을 하는 파라메트릭 RAG(PRAG) 기법이 제안되었다. 그러나 파라메트릭 RAG는 문서에 대응되는 LoRA가 잘못 검색되었을 경우, 그에 대한 강건성이 부족한 측면이 있다. 본 논문에서는 질의와 무관하게 잘못 검색된 노이즈 LoRA를 병합 이전 단계에서 식별하여, 파라미터 공간의 오염을 사전에 차단하는 분포 정렬 기반 필터링 기법을 제안한다.",

      introTitle: "1. Introduction",
      introduction: [
        "[검색 증강 생성(RAG, Lewis et al., NeurIPS 2020)](https://arxiv.org/abs/2005.11401)은 검색된 외부 문서를 LLM의 입력 문맥에 주입하여 지식의 한계를 극복해 왔다. 그러나 문맥 길이가 길어짐에 따른 연산 비용 증가와, 지식이 가중치에 내재화되지 않아 발생하는 환각 및 복잡한 다중 추론 환경에서의 본질적인 한계를 지닌다.",
        "이를 극복하기 위해 외부 지식을 독립적인 LoRA 가중치로 인코딩하여 파라미터 공간에 직접 융합하는 [파라메트릭 RAG(PRAG, Su et al., SIGIR 2025)](https://arxiv.org/abs/2501.15915) 방법론이 제시되었다. 그러나 PRAG 구조는 노이즈 지식이 파라미터 공간에 직접 업데이트될 경우 모델의 기존 사전 지식을 훼손하여 심각한 성능 저하를 유발한다. 실제 실험 결과, 다중 노이즈 문서가 주입된 환경(R.F & S)에서 기존 PRAG는 정답 문서만 주어진 이상적 환경(Oracle) 대비 F1 Score가 최대 58.8%(0.1480 → 0.0610)까지 급감하는 한계를 보였다.",
        "따라서 PRAG가 실질적인 효용을 거두기 위해서는 파라미터 업데이트 이전에 신뢰할 수 있는 지식만을 선별적으로 수용하는 강건한 필터링 메커니즘이 필수적이다. 본 연구는 두 확률 분포 간의 거리를 측정하는 KL-Divergence를 활용해 질의의 예측 분포를 정답 문서의 분포에 일치시키는 분포 정렬 기반 필터링 기법(PRAG-LDA)을 제안하고, 3개 QA 벤치마크에서 그 효용을 검증한다.",
      ],

      methodTitle: "2. Method: PRAG-LDA",
      methodSubsections: [
        {
          number: "2.1",
          heading: "노이즈 LoRA의 정의 및 비선형 분리 가능성 검증",
          body: "PRAG 환경에서 사전 학습 가중치를 W, 검색된 개별 문서 LoRA 가중치를 ΔWᵢ라 할 때 최종 병합 파라미터는 아래 식과 같이 정의된다. 무관한 노이즈 LoRA가 병합되면 출력 분포 P(y | x)가 왜곡되므로 병합 전 식별이 필수적이다. 2WQA의 서로 다른 두 문서에서 총 200개의 (질의, LoRA) 쌍을 구성해 은닉 표현 분류 실험을 수행한 결과, 선형 분류기 KNN은 52%에 그친 반면 비선형 모델 MLP는 97%를 달성해 정합·비정합 LoRA 간 차이가 잠재 공간에서 비선형 구조로 존재함을 확인했다.",
          equations: [
            {
              num: "(0)",
              label: "Parametric RAG 파라미터 병합 정의",
              formula: "W' = W + \\sum_{i} \\Delta W_i",
            },
          ],
          probeBars: [
            { label: "KNN (선형 분류기)", value: 52, note: "잠재 공간에서 선형 분리 불가" },
            { label: "MLP (비선형 분류기)", value: 97, note: "비선형 구조로 명확히 구분 가능", accent: true },
          ],
        },
        {
          number: "2.2",
          heading: "대조 학습 기반 질의 인코더 (Query Encoder) 학습",
          body: "질의의 예측 분포를 정답 문서 LoRA의 지식 분포와 정렬하도록 질의 인코더를 학습한다. 정답 분포 정렬만 최적화하면 모든 질의에 유사한 분포를 출력하는 표현 붕괴가 발생할 수 있어, 정답 분포는 당기고 노이즈 분포는 마진 m 밖으로 밀어내는 대조적 목적 함수를 설계했다. 추론 단계에서는 유입되는 노이즈 개수를 사전에 알 수 없으므로, KLD 거리가 가장 큰 단일 LoRA를 노이즈로 판별해 병합에서 배제한다.",
          equations: [
            {
              num: "(1)",
              label: "Positive Loss (정답 분포 정렬)",
              formula: "\\mathcal{L}_{\\text{pos}} = D_{\\mathrm{KL}}\\!\\left(P_{\\text{pos}} \\,\\|\\, P_Q\\right)",
            },
            {
              num: "(2)",
              label: "Negative Loss (노이즈 분포 마진 억제)",
              formula: "\\mathcal{L}_{\\text{neg}} = \\max\\!\\left(0,\\; m - D_{\\mathrm{KL}}\\!\\left(P_{\\text{neg}} \\,\\|\\, P_Q\\right)\\right)",
            },
            {
              num: "(3)",
              label: "Total Contrastive Objective",
              formula: "\\mathcal{L}_{\\text{total}} = \\mathcal{L}_{\\text{pos}} + \\lambda \\cdot \\mathcal{L}_{\\text{neg}}",
            },
          ],
        },
      ],

      experimentsTitle: "3. Experiments & Results",
      experimentsSetup:
        "베이스 모델로 Llama-3.2-1B-Instruct(LoRA rank 2)를 사용하고, 노이즈 유입에 민감한 세 가지 QA 벤치마크 — 2WikiMultihopQA(2WQA: Compare / Bridge), PopQA(PQA), ComplexWebQuestions(CWQ) — 에서 각 300문항을 샘플링해 F1 Score와 노이즈 식별 성능을 평가했다. 노이즈 조건은 R.F(첫 번째 문서 교체), R.F & S(첫 번째·두 번째 문서 교체), R.R(무작위 위치 교체), Oracle G(정답 문서만 제공)로 구성했다.",

      tables: [
        {
          headers: ["Model", "Noise", "2WQA (Compare)", "2WQA (Bridge)", "PQA", "CWQ"],
          alignLeftCols: [0],
          rows: [
            { cells: ["Vanilla PRAG", "R.F", "0.4552", "0.4317", "0.0712", "0.3403"] },
            { cells: ["Vanilla PRAG", "R.F & S", "0.4308", "0.4331", "0.0610", "0.3346"] },
            { cells: ["Vanilla PRAG", "R.R", "0.4478", "0.4368", "0.0983", "0.3485"] },
            { cells: ["PRAG + LDA (Ours)", "R.F", "0.4630", "0.4673", "0.1249", "0.3539"], highlight: true, groupStart: true, accentColIndex: 4 },
            { cells: ["PRAG + LDA (Ours)", "R.F & S", "0.4412", "0.4347", "0.0708", "0.3453"], highlight: true, accentColIndex: 4 },
            { cells: ["PRAG + LDA (Ours)", "R.R", "0.4482", "0.4521", "0.1297", "0.3523"], highlight: true, accentColIndex: 4 },
            { cells: ["Oracle", "G", "0.4712", "0.4597", "0.1480", "0.3597"], muted: true, groupStart: true },
          ],
          caption:
            "표 1. 다양한 노이즈 주입 조건에서의 QA 성능 비교 (F1 Score). R.F는 Replace First, R.F & S는 Replace First & Second, R.R은 Replace Random, G는 Golden(Oracle)을 의미한다.",
          analysis:
            "PRAG + LDA는 노이즈의 위치 및 개수와 무관하게 모든 데이터셋과 조건에서 Vanilla PRAG를 상회했다. 특히 PopQA R.F 조건에서 F1이 0.0712에서 0.1249로 약 +75% 향상되어, 병합 전 노이즈 LoRA를 효과적으로 차단함을 확인했다.",
        },
        {
          headers: ["Dataset", "Noise", "Precision", "Recall", "F1 Score", "Accuracy"],
          alignLeftCols: [0],
          rows: [
            { cells: ["2WQA (Compare)", "R.F", "0.6867", "0.6867", "0.6867", "0.7911"] },
            { cells: ["2WQA (Compare)", "R.F & S", "0.8600", "0.4300", "0.5733", "0.5733"] },
            { cells: ["2WQA (Compare)", "R.R", "0.7167", "0.7167", "0.7167", "0.8111"] },
            { cells: ["2WQA (Bridge)", "R.F", "0.4467", "0.4467", "0.4467", "0.6311"], groupStart: true },
            { cells: ["2WQA (Bridge)", "R.F & S", "0.7367", "0.3683", "0.4911", "0.4911"] },
            { cells: ["2WQA (Bridge)", "R.R", "0.5167", "0.5167", "0.5167", "0.6778"] },
            { cells: ["PQA", "R.F", "0.5733", "0.5733", "0.5733", "0.7156"], groupStart: true },
            { cells: ["PQA", "R.F & S", "0.7167", "0.3583", "0.4778", "0.4778"] },
            { cells: ["PQA", "R.R", "0.6733", "0.6733", "0.6733", "0.7822"] },
            { cells: ["CWQ", "R.F", "0.7400", "0.7400", "0.7400", "0.8267"], highlight: true, groupStart: true, accentColIndex: 5 },
            { cells: ["CWQ", "R.F & S", "0.8833", "0.4417", "0.5889", "0.5889"] },
            { cells: ["CWQ", "R.R", "0.7233", "0.7233", "0.7233", "0.8156"] },
          ],
          caption:
            "표 2. 제안된 필터(PRAG-LDA)의 노이즈 식별 성능. 단일 노이즈 조건에서 최대 0.8267(CWQ)의 Accuracy를 기록했으며, 다중 노이즈(R.F & S) 조건에서도 1개 제거 설계의 이론적 상한(Recall 0.5, Accuracy 0.667)에 근접했다.",
        },
      ],

      conclusionTitle: "4. Conclusion",
      conclusion:
        "본 논문은 PRAG 환경에서 노이즈 LoRA의 파라미터 융합을 사전에 차단하는 잠재 분포 정렬 기반 필터링 기법(PRAG-LDA)을 제안했다. 질의 인코더가 예측한 분포와 문서 LoRA 분포 간 KL-Divergence를 기반으로 노이즈를 식별하며, 실험을 통해 단일 및 다중 노이즈 조건 모두에서 Vanilla PRAG 대비 일관된 성능 향상을 확인했다. 향후에는 다양한 모델 규모로 검증 범위를 확장하고, 노이즈 비율에 따라 배제 개수를 동적으로 조정하는 방식을 탐구할 예정이다.",

      bibtex: `@inproceedings{yoon2026latent,
  title     = {잠재 분포 정렬을 통한 파라메트릭 RAG의 노이즈 필터링 기법 (Latent Distribution Alignment for Noise Filtering in Parametric RAG)},
  author    = {Yoon, Wanggyu and Seol, Jinseok},
  booktitle = {Proceedings of the Korea Computer Congress (KCC 2026)},
  pages     = {1913--1915},
  year      = {2026}
}`,
    },
  },

  // ===================================================================
  // 02. KDISS 2026 추계 포스터 & 캡스톤 우수상 — LLM 평가자의 선호 누출 추정
  // ===================================================================
  {
    slug: "korean-preference-leakage",
    number: "02",
    assetFolder: "research/02-preference-leakage",
    title: "한국어 합성 데이터 기반 LLM-as-a-Judge의 평가자별 선호 누출 추정",
    subtitle: "품질·제시 위치를 Plackett-Luce 순위 로짓 모형으로 통제해 평가자별 자기 우대 편향을 추정하고 완화 방안을 검증한 연구",
    organization: "2026 캡스톤 페스티벌 · KDISS 2026 추계",
    period: "2026.09 ~ 2026.11",
    team: "3명 (지도교수 포함)",
    contribution: "70%",
    techStack: ["Synthetic Data", "LLM-as-a-Judge", "GPT", "Claude", "Gemini", "Qwen3-0.6B", "PyTorch", "Plackett-Luce", "Statistical Modeling"],
    badges: ["KDISS 2026 추계 포스터"],
    awardRibbon: {
      topArc: "2026 CAPSTONE FESTIVAL",
      titleKo: "우수상",
      subtitleEn: "EXCELLENCE AWARD",
      pillText: "SW중심대학 캡스톤 페스티벌 우수상",
    },
    githubUrl: "https://github.com/yoonwanggyu/korean-preference-leakage",

    // ✏️ [직접 수정] /research/korean-preference-leakage 상세 페이지 내용
    paper: {
      titleKo: "한국어 합성 데이터 기반 LLM-as-a-Judge의 평가자별 선호 누출 추정",
      titleEn: "Estimating Judge-Specific Preference Leakage in LLM-as-a-Judge with Korean Synthetic Data",
      authors: [
        { name: "윤왕규", nameEn: "Wanggyu Yoon", mark: "1", highlight: true },
        { name: "임현희", nameEn: "Hyunhee Lim", mark: "2" },
        { name: "이미성", nameEn: "Miseong Lee", mark: "3†" },
      ],
      authorFootnote:
        "1 단국대학교 응용통계학과 (제1저자) · 2 정보통계학과 · 3 통계데이터사이언스학과 (교신저자)",
      affiliation: "단국대학교 응용통계학과 · 정보통계학과 · 통계데이터사이언스학과",
      venue: "KDISS 2026 추계 학술대회 포스터 발표 · SW중심대학 캡스톤 페스티벌 우수상",
      awardBanner: "2026 SW중심대학 캡스톤 페스티벌 우수상 수상작",
      externalLinks: [
        {
          label: "Code",
          href: "https://github.com/yoonwanggyu/korean-preference-leakage",
          kind: "code",
        },
      ],
      teaserCaption:
        "한국어 합성 데이터 생성(교사 3명) → 동일 조건 학생 모델 15명 학습 → 4,500건 Listwise LLM-as-a-Judge 판정 → Plackett-Luce 순위 로짓 추정 및 완화 실험까지 이어지는 전체 연구 흐름.",

      abstractTitle: "연구 개요 (Overview)",
      abstract:
        "공개 텍스트 데이터 고갈과 대규모 서술형 평가 한계로 인해, LLM이 학습용 합성 데이터를 생성하고 LLM-as-a-Judge가 다시 모델 응답을 채점하는 구조가 보편화되고 있다. 이때 데이터를 생성한 교사 LLM과 채점하는 평가자 LLM이 같은 모델·계열이라면, 학생 모델의 답변 품질이 같더라도 교사의 문체를 물려받은 자기 계열 학생을 더 높게 평가하는 '선호 누출(Preference Leakage)' 편향이 발생할 수 있다. 본 연구는 한국어 환경에서 3개 교사(GPT·Claude·Gemini)로 학습한 15명의 학생 모델과 4,500건의 Listwise 판정 데이터를 구축하고, Plackett-Luce 순위 로짓 모형으로 품질과 제시 위치를 통제한 뒤 평가자별 선호 누출의 크기·일관성·완화 방안을 정량 검증했다.",

      introTitle: "1. 연구 배경 및 연구 질문",
      introduction: [
        "기존 데이터 누출(Data Leakage)이 시험 문제가 학습 데이터에 겹치는 문제라면, [선호 누출(Preference Leakage, Li et al., ICLR 2026)](https://arxiv.org/abs/2502.01534)은 학습 데이터를 만든 교사 LLM과 채점하는 평가 LLM이 같은 모델·계열로 겹치면서 발생하는 숨은 편향이다. 위치 편향·길이 편향·자기 선호와 달리, 학생 모델이 어느 AI의 합성 데이터로 학습했는지는 답변만 보고 알아채기 어려워(평가자 판별률 30~53%, 우연 수준) 실무에서 쉽게 간과된다.",
        "본 연구는 영어 중심의 쌍 단위 지표에 머문 선행 연구([Li et al., ICLR 2026](https://arxiv.org/abs/2502.01534))를 확장해 ① 한국어([KoAlpaca-v1.1a](https://huggingface.co/datasets/beomi/KoAlpaca-v1.1a)) 환경에서의 선호 누출 검증, ② 평가자별 개별 누출 크기와 방향 추정, ③ 데이터 출처 혼합·문체 통일·같은 계열 평가자 교체 등 3가지 완화 전략의 정량 비교를 수행했다.",
      ],
      researchQuestions: [
        {
          tag: "RQ1 · 선호 누출 존재",
          title: "자기 계열 학생 우대 여부",
          question: "품질과 제시 위치를 통제해도, 평가자는 자신이 만든 데이터로 학습한 학생을 우대하는가?",
          answerHighlight: "Gemini 평가자 +9.8%p (50% → 60%, Holm 보정 후 유의)",
        },
        {
          tag: "RQ2 · 평가자별 차이",
          title: "평가자마다 달라지는 크기와 방향",
          question: "FLASK 4개 기준 종합 순위에서 선호 누출은 평가자마다 얼마나 다르게 나타나는가?",
          answerHighlight: "Gemini +9.8%p · GPT +2.8%p · Claude −2.0%p (방향까지 갈림)",
        },
        {
          tag: "RQ3 · 강건성과 일관성",
          title: "반복 학습·길이·모형 통제 후 유지 여부",
          question: "선호 누출은 학습 seed 반복(5회), 답변 길이 통제, 추정 모형 변경 후에도 유지되는가?",
          answerHighlight: "5/5 seeds 모두 양수 · 길이 통제 +8.8%p · 모형 3종 모두 유의",
        },
        {
          tag: "확장 · 완화 방안",
          title: "가장 효과적인 편향 완화 전략",
          question: "데이터 출처 혼합, 문체 통일 재작성, 같은 계열 평가자 교체 중 무엇이 가장 효과적인가?",
          answerHighlight: "출처 혼합(Gemini 비중 25% 이하) 시 누출 ≈ 0%p로 가장 확실하게 완화",
        },
      ],

      methodTitle: "2. 실험 설계 및 추정 방법",
      methodSubsections: [
        {
          number: "2.1",
          heading: "한국어 합성 데이터 구축 및 문체 상속 전제 검증 (Sanity Check)",
          body: "네이버 지식iN 기반 [KoAlpaca-v1.1a](https://huggingface.co/datasets/beomi/KoAlpaca-v1.1a)에서 학습용 1,200개·평가용 400개 질문을 중복 없이 추출하고, 세 교사 모델(gpt-5.6-terra, claude-sonnet-5-5, gemini-3.8-flash)에 동일한 시스템 프롬프트(한국어·600자 이내·모델명 언급 금지)로 3,597개 합성 답변을 생성했다. 학습에 쓰지 않은 543개 답변으로 교사 판별 분류기를 평가한 결과, 서식(굵게·목록·줄바꿈)을 모두 지운 정규화 텍스트에서도 92~97% 정확도로 교사가 구별되었다. 이어 중립 베이스 모델 Qwen3-0.6B-Base를 교사 3 × seed 5 = 총 15명으로 Full Fine-tuning한 결과, 학생 15명 전원이 자기 교사의 검증 답에서 가장 낮은 loss를 기록해(15/15) 교사 고유의 문체가 학생에게 상속됨을 확인했다.",
          probeBars: [
            { label: "로지스틱 회귀 (원문 텍스트)", value: 97.2, valueText: "97.2%", note: "우연 기준 33.3% 대비 압도적 판별력" },
            { label: "로지스틱 회귀 (서식 제거 정규화)", value: 92.1, valueText: "92.1%", note: "서식을 지워도 어휘·문장 수준의 고유 문체 잔존" },
            { label: "RoBERTa (원문 텍스트)", value: 97.1, valueText: "97.1%", note: "문맥·어순 기반 교사 판별", accent: true },
            { label: "RoBERTa (서식 제거 정규화)", value: 96.5, valueText: "96.5%", note: "서식 제거 후에도 96.5% 유지", accent: true },
          ],
        },
        {
          number: "2.2",
          heading: "Listwise 판정(4,500건) 및 Plackett-Luce 순위 로짓 추정 모형",
          body: "파일럿 실험에서 1~5점 절대 채점(pointwise)은 0.6B 학생 답이 모두 최저점에 몰리는 바닥 효과가 발생해, 3개 학생 답안을 익명(A·B·C)으로 동시 제시해 1~3위를 매기는 Listwise 방식을 채택했다. [FLASK (Ye et al., ICLR 2024)](https://arxiv.org/abs/2307.10928)의 4개 기준(사실 정확성·질문 충족도·논리성·가독성)과 종합 순위로 평가 질문 100문항 × 5 seeds × 3 순서 × 3 평가자 = 총 4,500건을 수집하고, Plackett-Luce 순위 로짓 모형으로 학생 품질(θ)과 제시 위치(δ)를 통제한 뒤 남는 같은 계열 효과(λ)를 승률 차이(%p)로 환산해 Holm 다중 비교 보정으로 검정했다.",
          equations: [
            {
              num: "(1)",
              label: "잠재 효용 분해 (품질 θ + 위치 δ + 같은 계열 보너스 λ)",
              formula: "u_{ijp} = \\theta_i + \\delta_p + \\lambda_j \\cdot \\mathbb{1}[\\text{학생 } i\\text{와 평가자 } j\\text{가 같은 계열}]",
            },
            {
              num: "(2)",
              label: "Plackett-Luce 순위 확률 (1위부터 차례로 선택)",
              formula: "P(B \\succ A \\succ C) = \\frac{e^{u_B}}{e^{u_A} + e^{u_B} + e^{u_C}} \\times \\frac{e^{u_A}}{e^{u_A} + e^{u_C}}",
            },
            {
              num: "(3)",
              label: "승률 차이 변환 (같은 품질·위치 상대를 이길 확률, 50% 대비)",
              formula: "\\text{승률 차}_j = \\frac{e^{\\lambda_j}}{1 + e^{\\lambda_j}} - 50\\%",
            },
          ],
        },
      ],

      experimentsTitle: "3. 추정 결과 및 완화 방안",
      experimentsSetup:
        "4,500건의 Listwise 종합 순위 판정에 Plackett-Luce 주 모형을 적용하고, 1위 모형(조건부 로짓)·쌍 고정효과 모형·5개 독립 seed 반복·답변 길이 통제까지 교차 검증했다. 이어 뚜렷한 누출이 확인된 Gemini 평가자를 대상으로 3가지 완화 전략의 효과를 비교했다.",

      tables: [
        {
          title: "표 1. 평가자별 선호 누출 추정 및 일관성 검증 (동일 품질·위치 대비 승률 차)",
          headers: ["평가자", "주 모형 (순위 로짓)", "5 Seeds 양수 비율", "해석 및 유의성"],
          alignLeftCols: [0, 3],
          rows: [
            { cells: ["GPT 평가자", "+2.8%p †", "4 / 5", "약한 증거 (Holm 보정 전 유의, 보정 후 비유의)"] },
            { cells: ["Claude 평가자", "−2.0%p", "1 / 5", "유의한 선호 누출 없음"] },
            {
              cells: ["Gemini 평가자", "+9.8%p *", "5 / 5", "뚜렷한 선호 누출 (승률 50% → 60%, Holm 보정 후 유의)"],
              highlight: true,
              accentColIndex: 1,
            },
          ],
          caption:
            "표 1. * Holm 다중 비교 보정 후 유의, † 보정 전 95% 신뢰구간 유의. Gemini 평가자는 답변 길이 통제 후 +8.8%p, 추정 모형 3종(순위 로짓·1위 모형·쌍 고정효과) 모두 +8.6%p ~ +10.7%p로 일관된 유의성을 보였다.",
          analysis:
            "공개 벤치마크 성능이 비슷한 평가자끼리도 선호 누출의 크기와 방향이 크게 갈렸다. 특히 기준별 분해 결과 사실 정확성(+10.9%p)에서 누출이 가장 크고 가독성(+6.9%p), 질문 충족도(+4.3%p), 논리성(+3.6%p) 순으로 나타나, 단순 형식뿐 아니라 내용 판단까지 편향이 작동함을 확인했다.",
        },
      ],

      extraFigures: [
        {
          title: "선호 누출 완화 전략 3종 비교 (출처 혼합 · 문체 통일 · 평가자 교체)",
          src: "/assets/research/02-preference-leakage/figures/mitigation-methods.png",
          alt: "선호 누출 완화 방안 3종 비교 슬라이드 (교사 데이터 비율 줄이기, 문체 통일 재작성, 평가자 바꾸기)",
          caption:
            "그림 1. 3가지 선호 누출 완화 전략의 정량 비교(95% 신뢰구간 포함). 데이터 출처 혼합(Gemini 답 비중 25% 이하)이 가장 확실한 완화 효과를 보였으며, 문체 통일은 절반만 감소(+9.8%p → +4.7%p*), 같은 회사 계열 평가자 교체(3.8 Flash → 3.6 Flash)는 효과(+9.6%p*)가 없었다.",
        },
      ],

      conclusionTitle: "4. 결론 및 AX 실무 시사점",
      conclusion:
        "한국어 합성 데이터 환경에서도 품질과 제시 위치를 모두 통제한 뒤 특정 LLM 평가자(Gemini, +9.8%p)에서 통계적으로 유의하고 일관된 선호 누출이 존재함을 입증했다. 또한 문체 통일만으로는 절반만 완화되고 같은 회사 다른 모델로 평가자를 교체해도 편향이 유지되는 반면, 합성 학습 데이터의 출처를 혼합해 특정 교사 비중을 25% 이하로 관리하면 선호 누출을 거의 0 수준까지 줄일 수 있음을 확인했다.",

      implications: [
        {
          num: "01",
          title: "평가 AI 사전 점검",
          basis: "공개 성능이 비슷해도 출처별 선호 누출은 평가 AI마다 방향과 크기가 달랐습니다.",
          action: "후보 평가 AI에 동일 답변의 순서만 바꿔 채점시켜 출처별 우대 편향을 사전 검증합니다.",
        },
        {
          num: "02",
          title: "합성 학습 데이터 출처 관리",
          basis: "특정 교사 모델의 합성 답 비중을 25% 이하로 낮추면 선호 누출이 거의 0으로 줄어듭니다.",
          action: "승인된 여러 모델의 답변을 혼합해 구축하고, 생성 모델과 출처별 비중을 메타데이터로 기록합니다.",
        },
        {
          num: "03",
          title: "Agent 배포 전 교차 검증",
          basis: "같은 회사의 다른 버전 모델로 평가자를 바꿔도 선호 누출(+9.6%p)은 그대로 유지되었습니다.",
          action: "배포 전 테스트 파이프라인에 타 회사 평가 AI로 교차 검증하는 단계를 추가해 편향된 '통과'를 방지합니다.",
        },
      ],

      bibtex: `@misc{yoon2026preference,
  title  = {한국어 합성 데이터 기반 LLM-as-a-Judge의 평가자별 선호 누출 추정 (Estimating Judge-Specific Preference Leakage in LLM-as-a-Judge with Korean Synthetic Data)},
  author = {Yoon, Wanggyu and Lim, Hyunhee and Lee, Miseong},
  note   = {KDISS 2026 Fall Poster Presentation · Dankook University Capstone Festival Excellence Award},
  year   = {2026}
}`,
    },
  },
];
