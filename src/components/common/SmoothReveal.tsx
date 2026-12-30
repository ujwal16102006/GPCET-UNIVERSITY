'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SmoothRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Zero-dependency IntersectionObserver reveal for silky scroll entrances.
 * Respects prefers-reduced-motion via CSS.
 */
export function SmoothReveal({
  children,
  delay = 0,
  className = '',
}: SmoothRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`gpu-reveal ${visible ? 'gpu-reveal-in' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
