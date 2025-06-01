import { scrollToSection } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ScrollButtonProps {
  targetId: string;
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'glass' | 'nav';
}

export function ScrollButton({ 
  targetId, 
  children, 
  className, 
  variant = 'primary' 
}: ScrollButtonProps) {
  const variants = {
    primary: "px-8 py-4 bg-primary-gradient text-neutral-100 font-semibold rounded-lg shadow-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300",
    glass: "px-8 py-4 glass-button text-neutral-100 font-semibold rounded-lg hover:text-white transition-all duration-300",
    nav: "relative px-4 py-2 text-neutral-300 hover:text-primary-blue transition-all duration-300 font-medium group rounded-lg"
  };

  return (
    <button
      onClick={() => scrollToSection(targetId)}
      className={cn(variants[variant], className)}
    >
      {variant === 'nav' && (
        <>
          <span className="relative z-10">{children}</span>
          <div className="absolute inset-0 glass-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
        </>
      )}
      {variant !== 'nav' && children}
    </button>
  );
} 