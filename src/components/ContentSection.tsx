'use client';

import { youtubeContentData, customerTargets, coreMessages } from '@/lib/data';
import { GlassCard } from '@/components/ui/glass-card';

export default function ContentSection() {
  return (
    <section id="content" className="py-16 md:py-24 bg-neutral-800 relative overflow-hidden">
      {/* 배경 글래스 효과 */}
      <div className="absolute inset-0">
        <div className="absolute top-32 right-20 w-80 h-80 glass-light rounded-full opacity-10 blur-2xl"></div>
        <div className="absolute bottom-32 left-20 w-64 h-64 glass-light rounded-full opacity-15 blur-xl"></div>
      </div>
      
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <GlassCard variant="gradient" className="rounded-2xl p-8 mb-8 inline-block">
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-100 mb-6">
              🔥 엘랑비탈 AI YouTube 채널 – 인기 콘텐츠 Top 5
            </h2>
            <p className="text-lg md:text-xl text-neutral-400 max-w-4xl mx-auto leading-relaxed">
              엘랑비탈 AI는 실무에 바로 적용 가능한 생성형 AI 활용법을 중심으로, 다양한 자동화 사례를 영상으로 공유합니다. 
              아래는 높은 조회수를 기록한 핵심 콘텐츠입니다.
            </p>
          </GlassCard>
        </div>

        <GlassCard variant="heavy" className="rounded-xl shadow-2xl overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="glass-nav">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-blue">순위</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-blue">영상 제목</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-blue">주요 내용 요약</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary-blue">조회수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-700/50">
                {youtubeContentData.map((content) => (
                  <tr key={content.rank} className="hover:bg-neutral-700/30 transition-all duration-300 group">
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-primary-blue text-white font-bold rounded-full text-sm group-hover:bg-primary-purple transition-colors duration-300">
                        {content.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <a 
                        href={content.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-neutral-100 hover:text-primary-blue transition-colors font-medium leading-relaxed group-hover:text-primary-purple"
                      >
                        {content.title}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-neutral-300 text-sm leading-relaxed max-w-md group-hover:text-neutral-200 transition-colors duration-300">
                      {content.summary}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-primary-blue font-semibold group-hover:text-primary-purple transition-colors duration-300">
                        {content.views}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <GlassCard variant="light" hover className="rounded-xl p-8">
            <h3 className="text-2xl font-bold text-neutral-100 mb-6">🌟 핵심 메시지</h3>
            <ul className="space-y-3 text-neutral-300">
              {coreMessages.map((message, index) => (
                <li key={index} className="flex items-start group">
                  <span className="text-primary-blue mr-2 group-hover:text-primary-purple transition-colors duration-300">•</span>
                  <span className="group-hover:text-neutral-200 transition-colors duration-300">{message}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard variant="light" hover className="rounded-xl p-8">
            <h3 className="text-2xl font-bold text-neutral-100 mb-6">🎯 대상 고객</h3>
            <div className="space-y-4">
              {customerTargets.map((target, index) => (
                <GlassCard key={index} variant="light" hover className="p-4 rounded-lg">
                  <h4 className="text-primary-blue font-semibold mb-2 group-hover:text-primary-purple transition-colors duration-300">
                    {target.title}
                  </h4>
                  <p className="text-neutral-300 text-sm group-hover:text-neutral-200 transition-colors duration-300">
                    {target.description}
                  </p>
                </GlassCard>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="text-center">
          <GlassCard variant="gradient" className="rounded-xl p-8 inline-block hover:scale-105 transition-transform duration-300">
            <h3 className="text-xl font-bold text-neutral-100 mb-4">
              AI 실무 자동화의 모든 것, 엘랑비탈 AI에서 확인하세요.
            </h3>
            <a 
              href="https://www.youtube.com/channel/UCxqwUr8Bu0HkQ-Z_D3u_9kQ" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-primary-gradient text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary-blue/25 transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              엘랑비탈 AI 유튜브 채널 바로가기
            </a>
          </GlassCard>
        </div>
      </div>
    </section>
  );
} 