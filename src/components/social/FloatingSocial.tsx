'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { socialLinks } from '@/data/siteData';
import { SocialIcon } from '@/components/social/SocialIcons';

/**
 * Clean floating side-bottom controls:
 * - Vertical gold "Apply Now" tab on right edge (desktop)
 * - Compact floating social icon buttons (LinkedIn, YouTube, Instagram, WhatsApp)
 * - Smooth fade-in "Back to Top" button when scrolled down
 */
export function FloatingSocial() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waDigits = socialLinks.whatsappNumber.replace(/\D/g, '');
  const waUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent('Hello G Pullaiah Admissions Desk, I would like program and admission details.')}`
    : '/contact#enquiry';

  return (
    <>
      {/* Vertical right-edge Apply Now tab */}
      <Link
        href="/admissions"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 bg-brand-gold px-2 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-brand-gold-dark hover:pr-3 sm:block"
        style={{ writingMode: 'vertical-rl' }}
      >
        Apply Now
      </Link>

      {/* Bottom-right compact floating social buttons + smooth scroll-to-top */}
      <div
        className="fixed bottom-4 right-3 z-40 flex flex-col items-center gap-2 sm:bottom-5 sm:right-4 sm:gap-2.5"
        aria-label="Quick social links"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
          className={`flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy text-white shadow-md ring-1 ring-white/25 transition-all duration-300 hover:scale-110 hover:bg-brand-blue sm:h-10 sm:w-10 ${
            showTop
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>

        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-md transition-transform duration-200 hover:scale-110 sm:h-10 sm:w-10"
        >
          <SocialIcon platform="linkedin" className="h-4 w-4" />
        </a>

        <a
          href={socialLinks.youtube}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          title="YouTube"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF0000] text-white shadow-md transition-transform duration-200 hover:scale-110 sm:h-10 sm:w-10"
        >
          <SocialIcon platform="youtube" className="h-4 w-4" />
        </a>

        <a
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange text-white shadow-md transition-transform duration-200 hover:scale-110 sm:h-10 sm:w-10"
        >
          <SocialIcon platform="instagram" className="h-4 w-4" />
        </a>

        {waDigits ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp Admissions"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:scale-110 sm:h-11 sm:w-11"
          >
            <SocialIcon platform="whatsapp" className="h-5 w-5" />
          </a>
        ) : (
          <Link
            href={waUrl}
            aria-label="Enquire / WhatsApp"
            title="Admissions Enquiry"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:scale-110 sm:h-11 sm:w-11"
          >
            <SocialIcon platform="whatsapp" className="h-5 w-5" />
          </Link>
        )}
      </div>
    </>
  );
}
