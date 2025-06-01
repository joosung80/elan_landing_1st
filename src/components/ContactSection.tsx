'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ContactFormData, FormErrors, validateEmail } from '@/lib/utils';
import { GlassCard } from '@/components/ui/glass-card';

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  
  const router = useRouter();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '이름을 입력해주세요.';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = '이메일을 입력해주세요.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = '올바른 이메일 형식을 입력해주세요.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const timestamp = new Date().toISOString();
      
      const response = await fetch('https://hook.us2.make.com/q04k1kshw95iob697pv9rtj37cc59a89', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp,
        }),
      });

      if (response.ok) {
        router.push('/success');
      } else {
        throw new Error('전송에 실패했습니다.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setErrors({ submit: '전송 중 오류가 발생했습니다. 다시 시도해주세요.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // 입력 시 해당 필드의 에러 제거
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-neutral-950 relative overflow-hidden">
      {/* 배경 글래스 효과 */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 glass-light rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 glass-light rounded-full opacity-15 blur-2xl"></div>
      </div>
      
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <GlassCard variant="gradient" className="rounded-2xl p-8 mb-8 inline-block">
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-100 mb-6">
              문의하기
            </h2>
            <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              AI 혁신의 여정을 함께 시작해보세요. 궁금한 점이나 협업 제안을 언제든 보내주세요.
            </p>
          </GlassCard>
        </div>

        <GlassCard variant="heavy" className="rounded-xl p-8 md:p-12 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
                이름 *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full py-3 px-4 glass-input text-neutral-100 rounded-lg transition-all duration-300 placeholder-neutral-500 ${
                  errors.name ? 'border-system-error' : ''
                }`}
                placeholder="성함을 입력해주세요"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-system-error">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                이메일 *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full py-3 px-4 glass-input text-neutral-100 rounded-lg transition-all duration-300 placeholder-neutral-500 ${
                  errors.email ? 'border-system-error' : ''
                }`}
                placeholder="이메일 주소를 입력해주세요"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-system-error">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">
                문의 내용 (선택)
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full py-3 px-4 glass-input text-neutral-100 rounded-lg transition-all duration-300 placeholder-neutral-500 resize-none"
                placeholder="궁금한 점이나 요청사항을 자유롭게 작성해주세요"
              />
            </div>

            {errors.submit && (
              <GlassCard variant="light" className="p-4 border border-system-error/20 rounded-lg">
                <p className="text-system-error text-sm">{errors.submit}</p>
              </GlassCard>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex-1 py-4 px-6 bg-primary-gradient text-neutral-100 font-semibold rounded-lg shadow-lg transition-all duration-300 ${
                  isSubmitting 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:opacity-90 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 focus:ring-primary-blue'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    전송 중...
                  </div>
                ) : (
                  '메시지 전송'
                )}
              </button>
              
              <button
                type="button"
                onClick={resetForm}
                className="sm:w-auto px-6 py-4 glass-button text-neutral-100 font-semibold rounded-lg hover:text-white transition-all duration-300"
              >
                초기화
              </button>
            </div>
          </form>
        </GlassCard>
        
        {/* 추가 연락처 정보 */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <GlassCard variant="light" hover className="rounded-xl p-6 text-center">
            <div className="text-primary-blue mb-4">
              <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-100 mb-2">이메일 문의</h3>
            <p className="text-neutral-400 text-sm">빠른 답변을 원하시면 이메일로 연락주세요</p>
          </GlassCard>
          
          <GlassCard variant="light" hover className="rounded-xl p-6 text-center">
            <div className="text-primary-blue mb-4">
              <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-100 mb-2">YouTube 채널</h3>
            <p className="text-neutral-400 text-sm">실무 AI 활용법을 영상으로 확인하세요</p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
} 