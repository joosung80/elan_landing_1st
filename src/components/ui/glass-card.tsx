import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'light' | 'heavy' | 'gradient' | 'nav';
  hover?: boolean;
}

export function GlassCard({ 
  children, 
  className, 
  variant = 'light', 
  hover = false 
}: GlassCardProps) {
  const baseClasses = "backdrop-blur-sm border border-white/10";
  
  const variants = {
    light: "bg-white/5",
    heavy: "bg-white/10",
    gradient: "bg-gradient-to-br from-white/10 to-white/5",
    nav: "bg-black/20 backdrop-blur-md"
  };

  const hoverClasses = hover ? "hover:bg-white/15 hover:border-white/20 transition-all duration-300" : "";

  return (
    <div className={cn(
      baseClasses,
      variants[variant],
      hoverClasses,
      className
    )}>
      {children}
    </div>
  );
} 