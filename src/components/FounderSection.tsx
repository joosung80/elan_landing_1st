'use client';

export default function FounderSection() {
  return (
    <section id="founder" className="py-16 md:py-24 bg-neutral-900">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-100 mb-6">
            창업자 소개
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            AI 혁신의 최전선에서 미래를 설계하는 비전너리
          </p>
        </div>

        <div className="lg:flex items-center glass rounded-xl shadow-2xl overflow-hidden">
          <div className="lg:w-1/3 p-8 lg:p-12">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 mx-auto rounded-full overflow-hidden border-4 border-primary-blue/50 shadow-2xl">
                <img 
                  src="/images/founder-profile.jpg" 
                  alt="진주성 창업자" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 배경 그라디언트 효과 */}
              <div className="absolute -inset-4 bg-primary-gradient opacity-20 rounded-full blur-xl -z-10"></div>
            </div>
          </div>
          
          <div className="lg:w-2/3 p-8 lg:p-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-neutral-100 mb-2">
                  진주성 (Joo Sung Jin)
                </h3>
                <p className="text-xl text-primary-blue font-semibold mb-4">
                  ELANVITAL AI 대표 · AI 혁신 컨설턴트
                </p>
              </div>

              <div className="space-y-4 text-neutral-300 leading-relaxed">
                <p className="text-lg">
                  <span className="text-primary-blue font-semibold">"AI는 단순한 기술이 아닌, 인간의 잠재력을 극대화하는 도구입니다."</span>
                </p>
                
                <p>
                  10년 이상의 AI 연구개발 및 비즈니스 컨설팅 경험을 바탕으로, 생성형 AI의 실질적 활용 방안을 제시하고 있습니다. 
                  개인과 기업이 AI 기술을 통해 혁신적인 성장을 이룰 수 있도록 돕는 것을 사명으로 삼고 있습니다.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div>
                    <h4 className="text-primary-blue font-semibold mb-2">주요 경력</h4>
                    <ul className="space-y-1 text-sm text-neutral-400">
                      <li>• 글로벌 테크 기업 AI 연구소 수석 연구원</li>
                      <li>• 국내 주요 대기업 AI 전환 프로젝트 리드</li>
                      <li>• AI 스타트업 CTO 및 공동창업자</li>
                      <li>• 다수의 AI 관련 특허 보유</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-primary-blue font-semibold mb-2">전문 분야</h4>
                    <ul className="space-y-1 text-sm text-neutral-400">
                      <li>• 생성형 AI 및 LLM 활용 전략</li>
                      <li>• AI 기반 비즈니스 모델 설계</li>
                      <li>• 조직의 AI 전환 컨설팅</li>
                      <li>• AI 윤리 및 거버넌스</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-neutral-800/50 rounded-lg border border-neutral-700/50">
                  <h4 className="text-primary-blue font-semibold mb-3">비전</h4>
                  <p className="text-neutral-300 italic">
                    "모든 개인과 기업이 AI의 힘을 통해 자신만의 독특한 가치를 창출하고, 
                    더 나은 미래를 만들어갈 수 있는 세상을 꿈꿉니다. ELANVITAL AI는 그 여정의 든든한 파트너가 되겠습니다."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 