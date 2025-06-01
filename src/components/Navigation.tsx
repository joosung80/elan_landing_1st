'use client';

import { useState, useEffect } from 'react';
import { scrollToSection } from '@/lib/utils';
import { ScrollButton } from '@/components/ui/scroll-button';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${
      isScrolled ? 'glass-nav' : 'bg-transparent'
    }`}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <button 
          onClick={() => scrollToSection('hero')}
          className="text-2xl font-bold text-neutral-100 hover:text-primary-blue transition-colors relative group"
        >
          <span className="relative z-10">ELANVITAL AI</span>
          <div className="absolute inset-0 glass-light rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -m-2"></div>
        </button>
        
        <div className="hidden md:flex space-x-2">
          <ScrollButton targetId="services" variant="nav">서비스</ScrollButton>
          <ScrollButton targetId="founder" variant="nav">창업자</ScrollButton>
          <ScrollButton targetId="content" variant="nav">콘텐츠</ScrollButton>
          <ScrollButton targetId="contact" variant="glass" className="px-4 py-2 font-medium rounded-lg">
            문의하기
          </ScrollButton>
        </div>

        {/* 모바일 메뉴 */}
        <div className="md:hidden flex space-x-1">
          <ScrollButton targetId="services" variant="nav" className="px-3 py-2 text-sm">
            서비스
          </ScrollButton>
          <ScrollButton targetId="founder" variant="nav" className="px-3 py-2 text-sm">
            창업자
          </ScrollButton>
          <ScrollButton targetId="contact" variant="glass" className="px-3 py-2 text-sm rounded-lg">
            문의
          </ScrollButton>
        </div>
      </div>
    </nav>
  );
} 