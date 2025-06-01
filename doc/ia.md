## ELANVITAL AI 웹사이트 정보 아키텍처 (IA) 설계 문서

**버전:** 1.0
**최종 업데이트:** 2025년 6월 1일
**작성자:** AI (Information Architecture & UX System Design Expert)

-----

### 목차

1.  [문서 개요](https://www.google.com/search?q=%231-%EB%AC%B8%EC%84%9C-%EA%B0%9C%EC%9A%94)
    1.1. [프로젝트 목적](https://www.google.com/search?q=%2311-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%EB%AA%A9%EC%A0%81)
    1.2. [주요 목표](https://www.google.com/search?q=%2312-%EC%A3%BC%EC%9A%94-%EB%AA%A9%ED%91%9C)
2.  [타겟 사용자](https://www.google.com/search?q=%232-%ED%83%80%EA%B2%9F-%EC%82%AC%EC%9A%A9%EC%9E%90)
3.  [콘텐츠 구조 및 사이트맵](https://www.google.com/search?q=%233-%EC%BD%98%ED%85%90%EC%B8%A0-%EA%B5%AC%EC%A1%B0-%EB%B0%8F-%EC%82%AC%EC%9D%B4%ED%8A%B8%EB%A7%B5)
    3.1. [전체 구조 (Single Page Layout)](https://www.google.com/search?q=%2331-%EC%A0%84%EC%B2%B4-%EA%B5%AC%EC%A1%B0-single-page-layout)
    3.2. [섹션별 상세 구조](https://www.google.com/search?q=%2332-%EC%84%B9%EC%85%98%EB%B3%84-%EC%83%81%EC%84%B8-%EA%B5%AC%EC%A1%B0)
4.  [페이지(섹션) 정의](https://www.google.com/search?q=%234-%ED%8E%98%EC%9D%B4%EC%A7%80%EC%84%B9%EC%85%98-%EC%A0%95%EC%9D%98)
    4.1. [메인 랜딩 페이지 (`/`)](https://www.google.com/search?q=%2341-%EB%A9%94%EC%9D%B8-%EB%9E%9C%EB%94%A9-%ED%8E%98%EC%9D%B4%EC%A7%80-)
    4.2. [문의 제출 완료 페이지 (`/success`)](https://www.google.com/search?q=%2342-%EB%AC%B8%EC%9D%98-%EC%A0%9C%EC%B6%9C-%EC%99%84%EB%A3%8C-%ED%8E%98%EC%9D%B4%EC%A7%80-success)
5.  [네비게이션 시스템](https://www.google.com/search?q=%235-%EB%84%A4%EB%B9%84%EA%B2%8C%EC%9D%B4%EC%85%98-%EC%8B%9C%EC%8A%A4%ED%85%9C)
    5.1. [최상단 네비게이션 (Topbar Navigation)](https://www.google.com/search?q=%2351-%EC%B5%9C%EC%83%81%EB%8B%A8-%EB%84%A4%EB%B9%84%EA%B2%8C%EC%9D%B4%EC%85%98-topbar-navigation)
    5.2. [푸터 (Footer)](https://www.google.com/search?q=%2352-%ED%91%B8%ED%84%B0-footer)
6.  [구조](https://www.google.com/search?q=%236-url-%EA%B5%AC%EC%A1%B0)
7.  [컴포넌트 계층 구조](https://www.google.com/search?q=%237-%EC%BB%B4%ED%8F%AC%EB%84%8C%ED%8A%B8-%EA%B3%84%EC%B8%B5-%EA%B5%AC%EC%A1%B0)
8.  [SEO 고려사항](https://www.google.com/search?q=%238-seo-%EA%B3%A0%EB%A0%A4%EC%82%AC%ED%95%AD)
9.  [반응형 디자인 고려사항 (모바일 우선)](https://www.google.com/search?q=%239-%EB%B0%98%EC%9D%91%ED%98%95-%EB%94%94%EC%9E%90%EC%9D%B8-%EA%B3%A0%EB%A0%A4%EC%82%AC%ED%95%AD-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EC%9A%B0%EC%84%A0)
10. [내부 및 외부 링크 정책](https://www.google.com/search?q=%2310-%EB%82%B4%EB%B6%80-%EB%B0%8F-%EC%99%B8%EB%B6%80-%EB%A7%81%ED%81%AC-%EC%A0%95%EC%B1%85)

-----

### 1\. 문서 개요

#### 1.1. 프로젝트 목적

본 문서는 "ELANVITAL AI" 브랜드의 공식 랜딩 페이지 구축을 위한 정보 아키텍처(IA)를 정의합니다. ELANVITAL AI는 생성형 AI 분야의 컨설팅 및 교육 브랜드로, 본 웹사이트는 브랜드와 서비스, 창업자를 소개하고 사용자 리드를 수집하는 것을 주목적으로 합니다.

#### 1.2. 주요 목표

  * **정보 전달:** ELANVITAL AI의 서비스와 창업자 정보를 명확하고 효과적으로 전달합니다.
  * **리드 수집:** 문의 양식을 통해 잠재 고객의 이름과 이메일 정보를 수집하여 Make.com 웹훅으로 전송합니다.
  * **브랜드 이미지 구축:** 우아하고 현대적인 디자인을 통해 전문적이고 신뢰감 있는 브랜드 이미지를 구축합니다.
  * **사용자 경험:** 모바일 우선 반응형 웹 디자인을 통해 모든 기기에서 일관되고 쾌적한 사용자 경험을 제공합니다.

### 2\. 타겟 사용자

  * 생성형 AI 도입 및 활용에 관심 있는 기업의 의사결정자 또는 실무 담당자
  * AI 관련 전문 지식 및 컨설팅이 필요한 개인 또는 연구자
  * 최신 AI 트렌드 및 교육 프로그램에 관심 있는 학생 및 일반인
  * ELANVITAL AI 브랜드 및 창업자 "진주성"에 대해 알고 싶은 잠재적 파트너 또는 투자자

### 3\. 콘텐츠 구조 및 사이트맵

#### 3.1. 전체 구조 (Single Page Layout)

웹사이트는 단일 페이지 레이아웃(Single Page Application - SPA feel)을 기본으로 하며, 사용자는 스크롤을 통해 각 섹션의 콘텐츠를 탐색합니다. 문의 양식 제출 후에는 별도의 `/success` 페이지로 이동하여 결과를 확인합니다.

```mermaid
graph TD
    A[/] --> B[헤더: 로고, 앵커 링크]
    A --> C[섹션1: 히어로]
    A --> D[섹션2: 서비스 소개]
    A --> E[섹션3: 창업자 소개]
    A --> F[섹션4: 리드 수집 폼]
    A --> G[푸터]

    F -- 제출 --> H[/success]
    H --> I[성공 메시지]
    I --> A_home[홈으로 돌아가기 링크: /]

    B --> C
    B --> D
    B --> E
    B --> F
```

#### 3.2. 섹션별 상세 구조

| 페이지/섹션 ID        | URL 경로 (앵커) | 주요 콘텐츠                                  | 컴포넌트 예시                                  | 비고                                  |
| :-------------------- | :-------------- | :------------------------------------------- | :--------------------------------------------- | :------------------------------------ |
| **메인 랜딩 페이지** | `/`             | 전체 섹션 포함                               |                                                |                                       |
| 헤더 (Topbar)         | -               | 로고, 앵커 네비게이션 링크                     | `Logo`, `NavigationLinks` (Services, Founder, Contact) | 페이지 상단 고정                      |
| 히어로 섹션           | `#hero`         | 브랜드명 (ELANVITAL AI), 슬로건 ("AI Everyday, Everywhere") | `Headline`, `Sub-headline`                       | 첫 화면, 브랜드 핵심 메시지 전달      |
| 서비스 소개 섹션      | `#services`     | 5가지 서비스 소개                            | `ServiceCard` x 5 (아이콘, 제목, 설명)         | 카드 레이아웃                         |
| 창업자 소개 섹션      | `#founder`      | 창업자 "진주성" 프로필 (사진, 약력, 성과)       | `ProfileImage`, `BioText`                      | 카드 컴포넌트 스타일                  |
| 리드 수집 폼 섹션     | `#contact`      | 사용자 이름/이메일 입력, 제출 버튼              | `InputField` (Name), `InputField` (Email), `SubmitButton` | Make.com 웹훅 연동                 |
| 푸터                  | -               | 저작권 정보, 연락처 (선택)                   | `CopyrightText`, `ContactLink`                 | 페이지 하단                           |
| **문의 제출 완료 페이지** | `/success`      | 문의 제출 성공 메시지, 홈으로 돌아가기 링크     | `SuccessMessage`, `HomeLink`                   | 폼 제출 후 리디렉션                   |

### 4\. 페이지(섹션) 정의

#### 4.1. 메인 랜딩 페이지 (`/`)

  * **목적:** ELANVITAL AI 브랜드, 서비스, 창업자를 종합적으로 소개하고 잠재 고객의 문의를 유도합니다.
  * **구조:**
    1.  **헤더 (Topbar Navigation):**
          * 콘텐츠: ELANVITAL AI 로고, 서비스 소개(\#services), 창업자 소개(\#founder), 문의하기(\#contact) 앵커 링크.
          * 기능: 로고 클릭 시 페이지 최상단(\#hero)으로 이동, 앵커 링크 클릭 시 해당 섹션으로 부드럽게 스크롤 이동.
    2.  **히어로 섹션 (`#hero`):**
          * 콘텐츠: 브랜드명 "ELANVITAL AI", 슬로건 "AI Everyday, Everywhere".
          * 기능: 브랜드의 첫인상과 핵심 가치를 전달.
    3.  **서비스 소개 섹션 (`#services`):**
          * 콘텐츠: 5가지 주요 서비스 항목 (각 항목은 아이콘, 서비스명, 간략한 설명으로 구성된 카드 형태).
          * 기능: ELANVITAL AI가 제공하는 구체적인 솔루션과 가치를 소개.
    4.  **창업자 소개 섹션 (`#founder`):**
          * 콘텐츠: 창업자 "진주성"의 사진, 직함, 주요 약력, 전문 분야, 성과, 비전 등.
          * 기능: 브랜드의 전문성과 신뢰도를 높이고, 인간적인 면모를 통해 친밀감 형성.
    5.  **리드 수집 폼 섹션 (`#contact`):**
          * 콘텐츠: "이름" 입력 필드, "이메일" 입력 필드, "문의 내용(선택)" 텍스트 영역, 개인정보 수집 동의 체크박스(필요시), "제출하기" 버튼.
          * 기능: 사용자로부터 문의 및 리드 정보를 수집하여 Make.com 웹훅으로 전송. 제출 성공 시 `/success` 페이지로 리디렉션.
    6.  **푸터 (Footer):**
          * 콘텐츠: 저작권 정보 (© [Year] ELANVITAL AI. All rights reserved.), (선택적) 간단한 연락처 또는 소셜 미디어 링크.
          * 기능: 법적 정보 및 추가 연락 채널 제공.

#### 4.2. 문의 제출 완료 페이지 (`/success`)

  * **URL:** `/success`
  * **목적:** 사용자가 리드 수집 폼을 성공적으로 제출했음을 확인시켜주고 긍정적인 경험을 마무리합니다.
  * **구조:**
    1.  **확인 메시지:**
          * 콘텐츠: "문의가 성공적으로 접수되었습니다." 와 같은 명확한 성공 메시지, (선택적) 추가 안내 (예: "빠른 시일 내에 답변드리겠습니다.").
          * 기능: 사용자에게 작업 완료에 대한 피드백 제공.
    2.  **홈으로 돌아가기 링크:**
          * 콘텐츠: "홈으로 돌아가기" 또는 "메인 페이지로" 버튼/링크.
          * 기능: 사용자가 메인 랜딩 페이지(`/`)로 쉽게 돌아갈 수 있도록 안내.

### 5\. 네비게이션 시스템

#### 5.1. 최상단 네비게이션 (Topbar Navigation)

  * **위치:** 페이지 상단에 고정 (스크롤 시에도 계속 보임).
  * **구성 요소:**
      * **ELANVITAL AI 로고:** 클릭 시 페이지의 최상단(\#hero)으로 이동.
      * **앵커 링크:**
          * "서비스 소개" (Our Services) → `#services` 섹션으로 스크롤.
          * "창업자 소개" (Founder) → `#founder` 섹션으로 스크롤.
          * "문의하기" (Contact) → `#contact` 섹션으로 스크롤.
  * **동작:** 클릭 시 해당 섹션으로 부드러운 스크롤(smooth scroll) 애니메이션 적용. 현재 활성화된 섹션을 시각적으로 표시하는 기능은 선택 사항 (Scrollspy).
  * **모바일:** 링크 개수가 적으므로 햄버거 메뉴 없이 텍스트 링크를 그대로 유지하거나, 아이콘 등으로 간소화하여 표시. 로고는 왼쪽에, 링크는 오른쪽에 배치.

#### 5.2. 푸터 (Footer)

  * **위치:** 페이지 최하단.
  * **구성 요소:**
      * 저작권 문구.
      * (선택) 개인정보처리방침, 이용약관 링크 (별도 페이지가 아닌 팝업 또는 모달로 처리 가능).
      * (선택) ELANVITAL AI의 대표 이메일 주소 또는 소셜 미디어 아이콘 링크.
  * **동작:** 주로 정보 제공의 역할.

### 6\. URL 구조

  * **`/`**: 메인 랜딩 페이지 (모든 주요 섹션 포함).
  * **`/#hero`**: 히어로 섹션의 앵커.
  * **`/#services`**: 서비스 소개 섹션의 앵커.
  * **`/#founder`**: 창업자 소개 섹션의 앵커.
  * **`/#contact`**: 리드 수집 폼 섹션의 앵커.
  * **`/success`**: 문의 양식 제출 성공 시 보여지는 확인 페이지.

### 7\. 컴포넌트 계층 구조 (요약)

```
Page (/)
  ├── Topbar
  │   ├── Logo (-> #hero)
  │   └── NavLinks
  │       ├── Link (-> #services)
  │       ├── Link (-> #founder)
  │       └── Link (-> #contact)
  ├── HeroSection (#hero)
  │   ├── BrandName
  │   └── Slogan
  ├── ServicesSection (#services)
  │   ├── SectionTitle
  │   └── ServiceCard[] (5개)
  │       ├── Icon
  │       ├── Title
  │       └── Description
  ├── FounderSection (#founder)
  │   ├── SectionTitle
  │   └── ProfileCard
  │       ├── Image
  │       └── Bio (Name, Credentials, Achievements)
  ├── FormSection (#contact)
  │   ├── SectionTitle
  │   └── LeadForm
  │       ├── NameInput
  │       ├── EmailInput
  │       ├── (Optional) MessageTextarea
  │       └── SubmitButton (-> /success or Make.com Webhook)
  └── Footer
      ├── Copyright
      └── (Optional) ContactInfo/SocialLinks

Page (/success)
  ├── SuccessMessage
  └── HomeLink (-> /)
```

### 8\. SEO 고려사항 (중간 우선순위)

  * **페이지 타이틀 (`<title>`):**
      * `/`: "ELANVITAL AI | 생성형 AI 컨설팅 및 교육 전문" (예시)
      * `/success`: "문의 완료 | ELANVITAL AI" (예시)
  * **메타 디스크립션 (`<meta name="description">`):**
      * `/`: ELANVITAL AI의 핵심 서비스와 가치를 요약하여 포함 (약 150자 내외). "진주성 대표의 생성형 AI 전문 컨설팅 및 교육 서비스. AI Everyday, Everywhere." (예시)
  * **헤딩 태그 (`<h1>`, `<h2>` 등):**
      * `<h1>`: 페이지의 핵심 주제 (예: 히어로 섹션의 슬로건 또는 브랜드명).
      * `<h2>`: 각 섹션의 제목 (예: 서비스 소개, 창업자 소개).
      * 콘텐츠의 논리적 구조에 맞춰 사용.
  * **키워드:** "생성형 AI", "AI 컨설팅", "AI 교육", "ELANVITAL AI", "진주성" 등 관련 키워드를 콘텐츠 내에 자연스럽게 배치.
  * **이미지 `alt` 태그:** 모든 이미지에 의미 있는 대체 텍스트 제공.
  * **모바일 친화성:** 반응형 디자인을 통해 모바일 사용성 확보.
  * **페이지 로딩 속도:** 이미지 최적화, 코드 경량화 등을 통해 로딩 속도 개선.
  * **구조화된 데이터 (Schema Markup):** Organization, Service, Person 등의 스키마를 적용하여 검색 엔진이 콘텐츠를 더 잘 이해하도록 돕는 것을 고려 (선택적 고급 기능).
  * `robots.txt` 및 `sitemap.xml` 파일 제공.

### 9\. 반응형 디자인 고려사항 (모바일 우선)

  * **모바일 (320px \~ 767px):**
      * **네비게이션:** 탑바에 로고와 주요 앵커 링크들을 간결하게 표시. 링크가 많아질 경우 햄버거 메뉴 고려.
      * **레이아웃:** 모든 섹션은 주로 1열 수직 스택 레이아웃.
      * **카드 컴포넌트 (서비스, 창업자 프로필):** 수직으로 쌓이며, 각 카드는 화면 너비에 맞춰 표시.
      * **텍스트:** 가독성을 고려한 충분한 크기의 폰트 사용.
      * **터치 영역:** 버튼 및 링크 등 인터랙티브 요소는 터치에 충분한 크기 확보.
  * **태블릿 (768px \~ 1023px):**
      * **네비게이션:** 탑바에 로고와 앵커 링크 전체 표시.
      * **레이아웃:** 서비스 소개 섹션의 카드는 2열 그리드로 변경 가능. 창업자 프로필은 이미지와 텍스트가 좌우로 배치될 수 있음.
      * **여백:** 모바일보다 넓은 여백을 사용하여 시각적 안정감 제공.
  * **데스크톱 (1024px 이상):**
      * **네비게이션:** 탑바에 로고와 앵커 링크 전체 표시.
      * **레이아웃:** 서비스 소개 섹션의 카드는 2\~3열 그리드. 창업자 프로필은 이미지와 텍스트가 명확히 구분되어 좌우 배치.
      * **가독성:** 콘텐츠의 최대 너비(max-width)를 설정하여 너무 넓게 퍼지지 않도록 함.

### 10\. 내부 및 외부 링크 정책

  * **내부 링크:**
      * **네비게이션 앵커 링크:** 동일 페이지 내 특정 섹션으로 스크롤 이동 (`#services`, `#founder`, `#contact`).
      * **로고 링크:** 페이지 최상단(`/#hero` 또는 `/`)으로 이동.
      * **`/success` 페이지의 "홈으로 돌아가기" 링크:** 메인 랜딩 페이지 (`/`)로 이동.
      * 모든 내부 링크는 현재 창에서 열림.
  * **외부 링크:**
      * **리드 수집 폼:** "제출하기" 버튼 클릭 시, 폼 데이터는 클라이언트 측에서 Make.com 웹훅 URL로 비동기적으로 전송. (엄밀히 말해 사용자가 직접 외부로 나가는 링크는 아니지만, 데이터 전송 관점에서 외부 연동)
      * **소셜 미디어 링크 (푸터, 선택 사항):** ELANVITAL AI의 공식 소셜 미디어 채널로 연결. 이 경우, 새 탭(`target="_blank" rel="noopener noreferrer"`)으로 열리도록 설정.
      * 기타 외부 리소스로 연결되는 링크가 있다면, 해당 링크의 목적과 사용자에게 미치는 영향을 고려하여 새 탭 열기 여부 결정. (본 프로젝트에서는 거의 없을 것으로 예상)