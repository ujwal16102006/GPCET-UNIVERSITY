'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { imageAssets } from '@/data/imageAssets';
import { navLinks } from '@/data/siteData';
import { SearchModal } from '@/components/navigation/SearchModal';

/**
 * Seamless single-row sticky header:
 * - Uploaded logo mark blends directly into the navbar (no box or border around it)
 * - Smooth height/backdrop refinement on scroll
 * - Sliding orange underline micro-interaction on nav links
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-surface/95 backdrop-blur-md shadow-[0_6px_24px_rgba(11,35,59,0.06)]'
            : 'bg-surface'
        }`}
      >
        {/* Signature terracotta top stripe */}
        <div className="h-[5px] w-full bg-brand-orange" aria-hidden="true" />

        <div
          className={`page-wrap flex items-center justify-between gap-4 border-b transition-all duration-300 ${
            scrolled
              ? 'h-[82px] border-border-light'
              : 'h-[98px] border-border-light/60'
          }`}
        >
          {/* Left: Prominent Seamless Logo Mark + Bold Attractive University Name */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3.5 sm:gap-4"
            aria-label="G Pullaiah University Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageAssets.branding.logoMark.src}
              alt={imageAssets.branding.logoMark.alt}
              width={92}
              height={63}
              className={`block w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-11 sm:h-[52px]' : 'h-12 sm:h-[62px]'
              }`}
            />
            <span
              className="hidden h-12 w-[2px] bg-gradient-to-b from-brand-blue via-brand-gold to-brand-orange sm:inline-block"
              aria-hidden="true"
            />
            <span className="flex flex-col leading-none">
              <span
                className={`font-extrabold tracking-[-0.025em] text-brand-blue transition-all duration-300 group-hover:text-brand-blue-dark ${
                  scrolled ? 'text-[21px] sm:text-[26px]' : 'text-[22px] sm:text-[31px]'
                }`}
              >
                G PULLAIAH
              </span>
              <span className="mt-1 flex items-center gap-2">
                <span
                  className={`font-bold tracking-[0.28em] text-brand-navy transition-all duration-300 ${
                    scrolled ? 'text-[11px] sm:text-[13px]' : 'text-[12px] sm:text-[15px]'
                  }`}
                >
                  UNIVERSITY
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-brand-gold sm:inline-block" aria-hidden="true" />
                <span className="hidden text-[10px] font-semibold tracking-[0.14em] text-neutral-500 xl:inline-block">
                  KURNOOL
                </span>
              </span>
            </span>
          </Link>

          {/* Right: Clean single row links + solid blue Admissions CTA */}
          <div className="flex items-center gap-1 lg:gap-4 xl:gap-5">
            <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:gap-5 lg:flex">
              {navLinks.map((item) => {
                const active =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={active}
                    className={`nav-link-line text-[14px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'text-brand-orange'
                        : 'text-brand-blue hover:text-brand-orange'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/admissions"
              className="btn-smooth hidden bg-brand-blue px-4 py-2 text-[13px] font-medium text-white hover:bg-brand-blue-dark sm:inline-block"
            >
              Admissions
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="flex h-9 w-9 items-center justify-center text-brand-blue transition-all duration-200 hover:scale-105 hover:text-brand-orange"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center text-brand-blue transition-colors hover:text-brand-orange lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu with smooth reveal */}
        <div
          className={`overflow-hidden border-b bg-white transition-all duration-300 ease-out lg:hidden ${
            mobileOpen ? 'max-h-[480px] border-border-light opacity-100' : 'max-h-0 border-transparent opacity-0'
          }`}
        >
          <div className="page-wrap flex flex-col gap-1 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-neutral-100 py-2.5 text-sm font-medium text-brand-blue transition-colors last:border-0 hover:pl-1 hover:text-brand-orange"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admissions"
              className="btn-smooth mt-3 bg-brand-blue py-3 text-center text-sm font-medium text-white hover:bg-brand-blue-dark"
            >
              Admissions / Apply Now
            </Link>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
