'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

/**
 * Floating page controls:
 * - Vertical gold "Apply Now" tab on the right edge (desktop)
 * - Smooth fade-in "Back to Top" button when scrolled down
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Link
        href="/admissions"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 bg-brand-gold px-[5px] py-3 text-[9.5px] font-medium uppercase tracking-[0.1em] text-white transition-all duration-300 hover:bg-brand-gold-dark hover:pr-2 sm:block"
        style={{ writingMode: 'vertical-rl' }}
      >
        Apply Now
      </Link>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed bottom-4 right-3 z-40 flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-white shadow-md ring-1 ring-white/25 transition-all duration-300 hover:scale-110 hover:bg-brand-blue sm:bottom-5 sm:right-4 ${
          showTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
    </>
  );
}
