// YouTube 콘텐츠 데이터
export interface ContentItem {
  rank: number;
  title: string;
  url: string;
  summary: string;
  views: string;
}

export const youtubeContentData: ContentItem[] = [
  {
    rank: 1,
    title: "누구나 따라하는 사진으로 AI 영상 만들기",
    url: "https://www.youtube.com/watch?v=t1u-aWQ8DM8",
    summary: "Pixverse, Suno, ChatGPT 조합으로 사진 기반 영상 생성 실습. 실전 워크플로우 공개.",
    views: "28,764"
  },
  {
    rank: 2,
    title: "AI 마스터의 지식관리 노하우 (Obsidian)",
    url: "https://www.youtube.com/watch?v=_jTOW-BzfSw",
    summary: "구요한과 함께하는 천만원 강의급 세컨드 브레인 전략.",
    views: "32,122"
  },
  {
    rank: 3,
    title: "AI 코딩의 혁신 (Cursor, Windsurf)",
    url: "https://www.youtube.com/watch?v=xMmlM351hq8",
    summary: "웹 복사, 문서작성 자동화. 실무 생산성 30~50배 향상.",
    views: "8,389"
  },
  {
    rank: 4,
    title: "웹 디자인 자동 생성 및 퍼블리싱 with Figma AI",
    url: "https://www.youtube.com/watch?v=lpfhZMeYWzM",
    summary: "Figma + Builder.io + Cursor + Lovable 등으로 디자인~코딩~배포까지 자동화.",
    views: "7,313"
  },
  {
    rank: 5,
    title: "AI와 PPT 자동화로 투자 기업 분석",
    url: "https://www.youtube.com/watch?v=Az3cDGM0-co",
    summary: "팔란티어 사례로 GAMMA + ChatGPT를 활용한 PPT 자동 생성 실습.",
    views: "1,357"
  }
];

// 고객 대상 데이터
export interface CustomerTarget {
  title: string;
  description: string;
}

export const customerTargets: CustomerTarget[] = [
  {
    title: "기업 대표 & 임원",
    description: "AI 도입을 통한 비즈니스 혁신과 생산성 향상"
  },
  {
    title: "크리에이터 & 마케터", 
    description: "콘텐츠 제작 자동화와 창작 워크플로우 최적화"
  },
  {
    title: "실무자 & 개발자",
    description: "업무 자동화와 개발 생산성 극대화"
  }
];

// 핵심 메시지 데이터
export const coreMessages: string[] = [
  "텍스트 한 줄, 사진 한 장으로도 영상·PPT·웹사이트까지 자동화 가능!",
  "누구나 따라 할 수 있도록 툴 설명부터 실제 적용 예시까지 영상으로 제공",
  "기업 대표, 크리에이터, 실무자 모두를 위한 실전형 콘텐츠 구성",
  "GPT, Figma, Notion, Cursor, Pixverse 등 다양한 최신 도구 실습 영상 다수 보유"
]; 