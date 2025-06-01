'use client';

export default function ServicesSection() {
  const services = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "AI 전략 컨설팅",
      description: "귀사의 비즈니스에 최적화된 AI 도입 전략을 수립하고 실행을 지원합니다."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "맞춤형 AI 교육",
      description: "개인과 기업의 수준에 맞는 생성형 AI 활용 교육 프로그램을 제공합니다."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "AI 솔루션 개발",
      description: "비즈니스 요구사항에 맞는 맞춤형 AI 솔루션을 설계하고 구현합니다."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "데이터 분석 & 인사이트",
      description: "AI 기반 데이터 분석을 통해 비즈니스 인사이트와 예측 모델을 제공합니다."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "AI 워크숍 & 세미나",
      description: "최신 AI 트렌드와 실무 활용법을 배우는 전문 워크숍과 세미나를 진행합니다."
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-neutral-950 relative overflow-hidden">
      {/* 배경 글래스 효과 */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 glass-light rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 glass-light rounded-full opacity-15 blur-2xl"></div>
      </div>
      
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          {/* 제목을 글래스 카드로 감싸기 */}
          <div className="glass-gradient rounded-2xl p-8 mb-8 inline-block">
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-100 mb-6">
              제공 서비스
            </h2>
            <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
              ELANVITAL AI는 생성형 AI의 혁신적인 활용을 통해 개인과 기업의 성장을 지원합니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-8 shadow-2xl hover:border-primary-blue/50 transition-all duration-300 transform hover:-translate-y-2 glass-hover group relative overflow-hidden"
            >
              {/* 글래스 shimmer 효과 */}
              <div className="absolute inset-0 glass-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="mb-6 text-primary-blue group-hover:text-primary-purple transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-100 mb-4 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* 추가 CTA 버튼 */}
        <div className="text-center mt-16">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="glass-button px-8 py-4 text-lg font-semibold rounded-lg hover:text-white transition-all duration-300"
          >
            서비스 문의하기
          </button>
        </div>
      </div>
    </section>
  );
} 