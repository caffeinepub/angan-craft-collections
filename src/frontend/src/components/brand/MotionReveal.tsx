import { type ReactNode } from 'react';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
}

export default function MotionReveal({ children, className = '' }: MotionRevealProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`${isVisible ? 'animate-fade-in' : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}
