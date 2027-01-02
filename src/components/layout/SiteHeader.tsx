'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { imageAssets } from '@/data/imageAssets';
import { navLinks, schools } from '@/data/siteData';
import { SearchModal } from '@/components/navigation/SearchModal';

/**
 * Always-visible fixed navigation bar:
 * - Guaranteed to remain pinned at top during scroll on all browsers
 * - Smooth height refinement, frosted backdrop & shadow on scroll
 * - Animated Programs dropdown menu (hover, click & keyboard accessible)
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
    setProgramsOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);

      if (y <= 80 || mobileOpen || programsOpen || searchOpen) {
        setHidden(false);
      } else if (y > lastScrollY.current + 6 && y > 100) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, programsOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProgramsOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-surface/95 backdrop-blur-md shadow-[0_6px_22px_rgba(11,35,59,0.09)]'
            : 'bg-surface'
        }`}
      >
        {/* Signature terracotta top stripe (5px) */}
        <div className="h-[5px] w-full bg-brand-orange" aria-hidden="true" />

        <div
          className={`page-wrap-wide flex items-center justify-between gap-4 border-b transition-all duration-300 ${
            scrolled
              ? 'h-[64px] border-border-light'
              : 'h-[74px] border-border-light/70'
          }`}
        >
          {/* Left: Slightly larger Emblem + Refined Institutional Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
            aria-label="G Pullaiah University Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageAssets.branding.logoMark.src}
              alt={imageAssets.branding.logoMark.alt}
              width={73}
              height={50}
              className={`block w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-9 sm:h-[42px]' : 'h-10 sm:h-[50px]'
              }`}
            />
            <span
              className={`hidden w-[1px] bg-brand-orange/70 transition-all duration-300 sm:inline-block ${
                scrolled ? 'h-8' : 'h-9'
              }`}
              aria-hidden="true"
            />
            <span className="flex flex-col leading-none">
              <span
                className={`font-bold tracking-[-0.02em] text-brand-blue transition-all duration-300 group-hover:text-brand-blue-dark ${
                  scrolled ? 'text-[16px] sm:text-[18.5px]' : 'text-[17.5px] sm:text-[21px]'
                }`}
              >
                G PULLAIAH
              </span>
              <span className="mt-0.5 flex items-center gap-1.5">
                <span
                  className={`font-semibold tracking-[0.26em] text-brand-navy transition-all duration-300 ${
                    scrolled ? 'text-[9px] sm:text-[9.5px]' : 'text-[9.5px] sm:text-[10.5px]'
                  }`}
                >
                  UNIVERSITY
                </span>
                <span className="hidden h-[3px] w-[3px] rounded-full bg-brand-gold sm:inline-block" aria-hidden="true" />
                <span className="hidden text-[9px] font-medium tracking-[0.14em] text-neutral-500 xl:inline-block">
                  KURNOOL
                </span>
              </span>
            </span>
          </Link>

          {/* Right: Crisp single-row links + sharp compact Admissions CTA */}
          <div className="flex items-center gap-2 lg:gap-4 xl:gap-5">
            <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-5">
              {navLinks.map((item) => {
                const active =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                if (item.href === '/programs') {
                  return (
                    <div
                      key={item.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setProgramsOpen(true)}
                      onMouseLeave={() => setProgramsOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={programsOpen}
                        aria-haspopup="menu"
                        onClick={() => setProgramsOpen((v) => !v)}
                        data-active={active || programsOpen}
                        className={`nav-link-line inline-flex items-center gap-1 text-[13px] font-medium transition-colors whitespace-nowrap ${
                          active || programsOpen
                            ? 'text-brand-gold'
                            : 'text-brand-blue hover:text-brand-gold'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3 w-3 transition-transform duration-200 ${
                            programsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {programsOpen && (
                        <div
                          role="menu"
                          className="dropdown-panel absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-3"
                        >
                          <div className="overflow-hidden border border-border-light bg-white shadow-[0_14px_34px_rgba(11,35,59,0.12)]">
                            <div className="tri-bar" aria-hidden="true" />
                            <div className="grid grid-cols-2 divide-x divide-neutral-100 p-3.5">
                              <div className="pr-3">
                                <p className="mb-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                                  By Level
                                </p>
                                <div className="flex flex-col gap-0.5 text-[12px]">
                                  <Link
                                    href="/programs"
                                    role="menuitem"
                                    className="px-2 py-1 font-medium text-brand-navy transition-colors hover:bg-surface hover:text-brand-blue"
                                  >
                                    All Programmes (51)
                                  </Link>
                                  <Link
                                    href="/programs?level=UG"
                                    role="menuitem"
                                    className="px-2 py-1 text-neutral-700 transition-colors hover:bg-surface hover:text-brand-blue"
                                  >
                                    UG Programmes (20)
                                  </Link>
                                  <Link
                                    href="/programs?level=PG"
                                    role="menuitem"
                                    className="px-2 py-1 text-neutral-700 transition-colors hover:bg-surface hover:text-brand-blue"
                                  >
                                    PG Programmes (16)
                                  </Link>
                                  <Link
                                    href="/programs?level=PhD"
                                    role="menuitem"
                                    className="px-2 py-1 text-neutral-700 transition-colors hover:bg-surface hover:text-brand-blue"
                                  >
                                    Ph.D. Programmes (15)
                                  </Link>
                                </div>
                              </div>
                              <div className="pl-3">
                                <p className="mb-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                                  Schools
                                </p>
                                <div className="flex flex-col gap-0.5 text-[12px]">
                                  {schools.map((s) => (
                                    <Link
                                      key={s.id}
                                      href={`/programs?school=${s.id}`}
                                      role="menuitem"
                                      className="px-2 py-1 text-neutral-700 transition-colors hover:bg-surface hover:text-brand-blue"
                                    >
                                      {s.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={active}
                    className={`nav-link-line text-[13px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'text-brand-gold'
                        : 'text-brand-blue hover:text-brand-gold'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/admissions"
              className="btn-theme hidden bg-brand-blue px-3.5 py-[5px] text-[12px] font-normal text-white hover:bg-brand-blue-dark sm:inline-flex"
            >
              Admissions
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="flex h-7 w-7 items-center justify-center text-brand-blue transition-colors hover:text-brand-gold"
            >
              <Search className="h-[15px] w-[15px]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center text-brand-blue transition-colors hover:text-brand-gold lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu with smooth reveal + expandable Programs links */}
        <div
          className={`overflow-hidden border-b bg-white transition-all duration-300 ease-out lg:hidden ${
            mobileOpen ? 'max-h-[580px] border-border-light opacity-100' : 'max-h-0 border-transparent opacity-0'
          }`}
        >
          <div className="page-wrap-wide flex flex-col gap-0.5 py-3">
            {navLinks.map((item) => {
              if (item.href === '/programs') {
                return (
                  <div key={item.href} className="border-b border-neutral-100">
                    <button
                      type="button"
                      onClick={() => setMobileProgramsOpen((v) => !v)}
                      aria-expanded={mobileProgramsOpen}
                      className="flex w-full items-center justify-between py-2 text-[12.5px] font-medium text-brand-blue transition-colors hover:text-brand-gold"
                    >
                      <span>Programs</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          mobileProgramsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-250 ${
                        mobileProgramsOpen ? 'max-h-56 pb-2' : 'max-h-0'
                      }`}
                    >
                      <div className="ml-3 flex flex-col gap-1 border-l-2 border-brand-gold pl-3 text-[11.5px]">
                        <Link href="/programs" className="py-1 font-medium text-brand-navy hover:text-brand-blue">All Programmes (51)</Link>
                        <Link href="/programs?level=UG" className="py-1 text-neutral-600 hover:text-brand-blue">UG Programmes (20)</Link>
                        <Link href="/programs?level=PG" className="py-1 text-neutral-600 hover:text-brand-blue">PG Programmes (16)</Link>
                        <Link href="/programs?level=PhD" className="py-1 text-neutral-600 hover:text-brand-blue">Ph.D. Programmes (15)</Link>
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-neutral-100 py-2 text-[12.5px] font-medium text-brand-blue transition-colors last:border-0 hover:pl-1 hover:text-brand-gold"
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admissions"
              className="btn-theme mt-2.5 bg-brand-blue py-2 text-center text-[12px] font-medium text-white hover:bg-brand-blue-dark"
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
