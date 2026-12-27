import type { ReactNode } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.ts';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
}

export function ScrollReveal({ children, className = '' }: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'reveal-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
