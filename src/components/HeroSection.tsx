'use client';

import { ScrollButton } from '@/components/ui/scroll-button';
import { GlassCard } from '@/components/ui/glass-card';

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-neutral-950"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-purple/20 via-transparent to-primary-blue/20"></div>
        
        {/* 추상적인 배경 요소들 */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-purple/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-blue/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* 추가 글래스 배경 요소들 */}
        <div className="absolute top-1/3 right-1/3 w-64 h-64 glass-light rounded-full opacity-30 animate-pulse delay-500"></div>
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 glass-light rounded-full opacity-20 animate-pulse delay-1500"></div>
      </div>

      <div className="relative z-20 max-w-4xl mx-auto">
        {/* 메인 콘텐츠를 감싸는 글래스 카드 */}
        <GlassCard variant="heavy" className="rounded-3xl p-8 md:p-12 mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
            <span className="gradient-text">ELANVITAL AI</span>
          </h1>
          
          <p className="text-xl md:text-3xl lg:text-4xl text-neutral-200 font-light mb-10 tracking-wider">
            AI EVERYDAY, EVERYWHERE
          </p>
          
          <p className="text-lg md:text-xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            생성형 AI의 무한한 가능성을 현실로 만들어가는 혁신적인 컨설팅과 교육을 제공합니다.
          </p>
        </GlassCard>
        
        {/* 글래스 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ScrollButton targetId="contact" variant="primary" className="text-lg hover-lift">
            지금 문의하기
          </ScrollButton>
          
          <ScrollButton targetId="services" variant="glass" className="text-lg">
            서비스 둘러보기
          </ScrollButton>
        </div>
      </div>

      {/* 스크롤 인디케이터 - 글래스 효과 추가 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="glass-light rounded-full p-3">
          <div className="w-6 h-10 border-2 border-neutral-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-neutral-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
} 