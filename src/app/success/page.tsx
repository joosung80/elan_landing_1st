'use client';

import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-center items-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* 성공 아이콘 */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto bg-primary-gradient rounded-full flex items-center justify-center shadow-2xl">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          {/* 배경 그라디언트 효과 */}
          <div className="w-32 h-32 mx-auto bg-primary-gradient opacity-20 rounded-full blur-3xl -mt-28 -z-10"></div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-neutral-100 mb-6">
          문의가 성공적으로 전송되었습니다!
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 mb-8 leading-relaxed">
          소중한 문의를 보내주셔서 감사합니다.<br />
          빠른 시일 내에 답변드리겠습니다.
        </p>

        <div className="space-y-4">
          <div className="glass rounded-lg p-6 text-left">
            <h3 className="text-primary-blue font-semibold mb-3">다음 단계</h3>
            <ul className="space-y-2 text-neutral-300 text-sm">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-blue rounded-full mr-3"></div>
                영업일 기준 24시간 내 이메일로 답변드립니다
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-blue rounded-full mr-3"></div>
                필요시 추가 상담을 위한 미팅을 제안드릴 수 있습니다
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-blue rounded-full mr-3"></div>
                맞춤형 AI 솔루션 제안서를 준비해드립니다
              </li>
            </ul>
          </div>

          <Link 
            href="/"
            className="inline-block px-8 py-3 bg-primary-gradient text-neutral-100 font-semibold rounded-lg shadow-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
} 