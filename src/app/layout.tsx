import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELANVITAL AI - AI EVERYDAY, EVERYWHERE",
  description: "생성형 AI의 무한한 가능성을 현실로 만들어가는 혁신적인 컨설팅과 교육을 제공합니다. AI 전략 컨설팅, 맞춤형 교육, 솔루션 개발까지 ELANVITAL AI와 함께하세요.",
  keywords: "AI, 인공지능, 생성형 AI, AI 컨설팅, AI 교육, 머신러닝, 딥러닝, AI 솔루션",
  authors: [{ name: "ELANVITAL AI" }],
  creator: "ELANVITAL AI",
  publisher: "ELANVITAL AI",
  openGraph: {
    title: "ELANVITAL AI - AI EVERYDAY, EVERYWHERE",
    description: "생성형 AI의 무한한 가능성을 현실로 만들어가는 혁신적인 컨설팅과 교육을 제공합니다.",
    url: "https://elanvital.ai",
    siteName: "ELANVITAL AI",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELANVITAL AI - AI EVERYDAY, EVERYWHERE",
    description: "생성형 AI의 무한한 가능성을 현실로 만들어가는 혁신적인 컨설팅과 교육을 제공합니다.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code', // 실제 구글 서치 콘솔 코드로 교체 필요
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased font-pretendard" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
