import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 스크롤 유틸리티 함수
export const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// 이메일 유효성 검사
export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// 폼 데이터 타입
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// 폼 에러 타입
export interface FormErrors {
  [key: string]: string;
}
