import type { ReactNode } from 'react';

interface FloatingCardProps {
  className?: string;
  children: ReactNode;
  /** Delay for the entrance animation (ms) */
  delay?: number;
}

/**
 * A glass-morphism panel for the hero composition.
 * Position it absolutely inside a .hero-composition wrapper.
 */
export function FloatingCard({ className = '', children, delay = 0 }: FloatingCardProps) {
  return (
    <div
      className={`floating-card ${className}`}
      style={delay ? { animationDelay: `${delay}ms`, transitionDelay: `${delay}ms` } : undefined}
      data-reveal
    >
      {children}
    </div>
  );
}

/** A small pill badge used to call out features near the phone */
export function FeaturePill({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span
      className={`feature-pill ${className}`}
      style={delay ? { animationDelay: `${delay}ms`, transitionDelay: `${delay}ms` } : undefined}
      data-reveal
    >
      {children}
    </span>
  );
}
