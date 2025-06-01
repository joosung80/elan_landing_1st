# ELANVITAL AI 랜딩 페이지

**AI EVERYDAY, EVERYWHERE**

ELANVITAL AI의 공식 랜딩 페이지입니다. 생성형 AI 컨설팅 및 교육 브랜드의 서비스와 창업자를 소개하고, 잠재 고객의 문의를 수집하는 현대적이고 우아한 웹사이트입니다.

## 🚀 주요 특징

- **미래지향적 다크 모드 디자인**: 글래스모피즘과 그라디언트를 활용한 프리미엄 UI/UX
- **완전 반응형**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화된 경험
- **Pretendard 폰트**: 한글 가독성을 위한 전용 폰트 적용
- **부드러운 스크롤 네비게이션**: 섹션 간 자연스러운 이동
- **Make.com 웹훅 연동**: 실시간 문의 데이터 수집
- **SEO 최적화**: 검색 엔진 최적화 및 소셜 미디어 메타태그

## 🛠 기술 스택

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Custom CSS
- **Font**: Pretendard (로컬 폰트)
- **Deployment**: Vercel (권장)
- **Form Handling**: Make.com Webhook

## 📁 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx          # 메타데이터 및 레이아웃
│   ├── page.tsx            # 메인 랜딩 페이지
│   ├── success/
│   │   └── page.tsx        # 문의 성공 페이지
│   └── globals.css         # 글로벌 스타일 및 폰트
├── components/
│   ├── Navigation.tsx      # 상단 네비게이션
│   ├── HeroSection.tsx     # 히어로 섹션
│   ├── ServicesSection.tsx # 서비스 소개
│   ├── FounderSection.tsx  # 창업자 소개
│   ├── ContactSection.tsx  # 문의 폼
│   └── Footer.tsx          # 푸터
public/
└── fonts/                  # Pretendard 폰트 파일들
```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary Gradient**: `#7F1DFF` → `#38BDF8`
- **Neutral Colors**: `#0A0A0A` (배경) ~ `#F5F5F5` (텍스트)
- **Accent Colors**: Vibrant Pink, Electric Blue
- **System Colors**: Success, Warning, Error, Info

### 타이포그래피
- **Primary Font**: Pretendard (한글/영문)
- **Font Weights**: 100 (Thin) ~ 900 (Black)
- **Responsive Scaling**: 모바일 우선 반응형 크기

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 브라우저에서 확인
[http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## 📝 주요 섹션

### 1. Hero Section (`#hero`)
- ELANVITAL AI 브랜드명과 슬로건
- 그라디언트 배경과 애니메이션 효과
- 메인 CTA 버튼

### 2. Services Section (`#services`)
- 5가지 주요 서비스 소개
- 글래스모피즘 카드 디자인
- 호버 인터랙션 효과

### 3. Founder Section (`#founder`)
- 창업자 진주성 프로필
- 경력, 전문분야, 비전 소개
- 프로페셔널 이미지와 상세 정보

### 4. Contact Section (`#contact`)
- 이름, 이메일, 문의내용 입력 폼
- 실시간 유효성 검사
- Make.com 웹훅 연동

### 5. Success Page (`/success`)
- 문의 제출 완료 확인
- 다음 단계 안내
- 홈으로 돌아가기 링크

## 🔧 설정 및 커스터마이징

### Make.com 웹훅 URL 변경
`src/components/ContactSection.tsx` 파일에서 웹훅 URL을 수정할 수 있습니다:

```typescript
const response = await fetch('YOUR_WEBHOOK_URL', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: formData.name,
    email: formData.email,
    message: formData.message,
    timestamp: new Date().toISOString(),
  }),
});
```

### 색상 시스템 수정
`tailwind.config.ts`에서 브랜드 색상을 변경할 수 있습니다.

### 폰트 변경
`src/app/globals.css`에서 폰트 설정을 수정할 수 있습니다.

## 📱 반응형 브레이크포인트

- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Wide**: 1440px+

## 🌐 배포

### Vercel 배포 (권장)
```bash
npm run build
vercel --prod
```

### 기타 플랫폼
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 📊 성능 최적화

- **이미지 최적화**: Next.js Image 컴포넌트 사용
- **폰트 최적화**: 로컬 폰트 파일 사용
- **CSS 최적화**: Tailwind CSS 퍼지 기능
- **번들 최적화**: Next.js 자동 코드 분할

## 🔍 SEO 기능

- 메타 태그 최적화
- Open Graph 태그
- Twitter Card 지원
- 구조화된 데이터 (JSON-LD)
- 사이트맵 자동 생성

## 📞 지원 및 문의

프로젝트 관련 문의사항이 있으시면 ELANVITAL AI로 연락주세요.

---

**Built with ❤️ by ELANVITAL AI**
