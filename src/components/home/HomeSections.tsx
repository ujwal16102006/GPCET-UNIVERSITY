'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';
import { schools, siteInfo, whyTabs } from '@/data/siteData';
import { BrandImage } from '@/components/common/BrandImage';

/**
 * Two-tone black + charcoal Programs section styled directly after Aditya University:
 * - Solid black top band with headline, search box & "Schools at G Pullaiah University"
 * - Charcoal lower band with minimal underline level links (UG, PG, Ph.D) + View All Programs button
 * - Crisp 2x2 photo grid of the 4 Schools on the right
 */
export function ProgramsBlock() {
  const router = useRouter();
  const [q, setQ] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/programs?q=${encodeURIComponent(term)}` : '/programs');
  };

  return (
    <section className="relative bg-surface pb-12 pt-2 md:pb-16">
      <div className="page-wrap-wide relative">
        <div className="relative overflow-hidden shadow-[0_14px_36px_rgba(11,35,59,0.08)]">
          {/* Two-tone horizontal background bands: black top + charcoal bottom */}
          <div className="pointer-events-none absolute inset-0 flex flex-col" aria-hidden="true">
            <div className="h-[46%] bg-black sm:h-[42%]" />
            <div className="flex-1 bg-[#404041]" />
          </div>

          {/* Signature thin right-edge vertical 4-color accent */}
          <div
            className="four-color-bar-v pointer-events-none absolute inset-y-0 right-0 z-10 hidden sm:block"
            aria-hidden="true"
          />

          <div className="relative z-[1] grid gap-8 px-6 py-9 sm:px-10 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-11">
            {/* Left column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-300">
                  Programs
                </p>
                <h2 className="mt-2 max-w-sm text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-white sm:text-[29px] lg:text-[31px]">
                  Future-focused education across disciplines
                </h2>

                {/* Sharp white search box */}
                <form
                  onSubmit={handleSearch}
                  className="mt-5 flex h-[38px] max-w-sm items-center bg-white text-neutral-900 transition-shadow focus-within:ring-2 focus-within:ring-brand-gold"
                >
                  <input
                    id="programs-search"
                    name="programs-search"
                    type="search"
                    aria-label="Search Programs"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search Programs"
                    className="h-full w-full px-3.5 text-[12px] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Search Programs"
                    className="px-3 text-brand-blue transition-colors hover:text-brand-gold"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>

              {/* Clean gold-underlined programme level links on charcoal lower band */}
              <div className="mt-10 lg:mt-12">
                <div className="grid max-w-sm grid-cols-3 gap-4">
                  {[
                    { label: 'UG\nPrograms', count: '20 Courses', href: '/programs?level=UG' },
                    { label: 'PG\nPrograms', count: '16 Courses', href: '/programs?level=PG' },
                    { label: 'Ph.D\nPrograms', count: '15 Areas', href: '/programs?level=PhD' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex flex-col justify-between border-b border-brand-gold/80 pb-2 text-white transition-colors hover:border-white"
                    >
                      <span className="whitespace-pre-line text-[12.5px] font-light leading-snug group-hover:text-brand-gold">
                        {item.label}
                      </span>
                      <span className="mt-1 text-[10px] text-neutral-300">{item.count}</span>
                    </Link>
                  ))}
                </div>

                <p className="mt-6 text-[12px] text-neutral-200">
                  Discover programs that match your passion
                </p>
                <Link
                  href="/programs"
                  className="btn-theme mt-2.5 bg-brand-blue text-white hover:bg-brand-blue-dark"
                >
                  <span>View All Programs</span>
                </Link>
              </div>
            </div>

            {/* Right column — compact 2x2 HD photo grid of Schools */}
            <div className="lg:col-span-6 lg:pt-4">
              <p className="text-[12.5px] font-medium text-white">
                Schools at {siteInfo.brandName}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                {schools.map((school) => (
                  <Link
                    key={school.id}
                    href={`/programs?school=${school.id}`}
                    className="group block border-b border-[#636363] pb-2.5 transition-colors hover:border-brand-gold"
                  >
                    <div className="relative aspect-[1.44/1] w-full overflow-hidden bg-brand-navy">
                      <BrandImage
                        asset={school.image}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 text-[11.5px] font-medium text-white transition-colors group-hover:text-brand-gold">
                      {school.name}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Full-bleed #0B5299 tabbed "Why G Pullaiah?" section with Aditya-style two-part right card.
 */
export function WhyBlueSection() {
  const [activeId, setActiveId] = useState(whyTabs[0].id);
  const current = whyTabs.find((t) => t.id === activeId) ?? whyTabs[0];

  return (
    <section className="bg-brand-blue py-12 text-white md:py-14">
      <div className="page-wrap">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-blue-100">
          Why Us?
        </p>

        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left vertical tab list */}
          <div className="flex flex-col divide-y divide-white/25 border-b border-white/25 lg:col-span-5">
            {whyTabs.map((tab) => {
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`group flex items-center justify-between py-3 text-left text-[17px] transition-all duration-200 sm:text-[20px] ${
                    active
                      ? 'font-bold text-white'
                      : 'font-light text-white/85 hover:pl-1 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      active
                        ? 'translate-x-1 text-brand-gold'
                        : 'text-white/50 group-hover:translate-x-1'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Aditya-style two-part card: translucent dark upper + white lower */}
          <div
            key={current.id}
            className="gpu-tab-panel lg:col-span-7 lg:pl-6"
          >
            <div className="bg-black/[0.16] p-5 sm:p-6">
              <h2 className="text-[23px] font-medium leading-[1.2] tracking-[-0.01em] text-white sm:text-[27px]">
                {current.title}
              </h2>
              <p className="mt-2.5 max-w-lg text-[11.5px] leading-[1.6] text-blue-50 sm:text-[12px]">
                {current.description}
              </p>
              <Link
                href={current.href}
                className="btn-theme group mt-4 bg-brand-gold text-white hover:bg-brand-gold-dark"
              >
                <span>View More</span>
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-3 bg-white p-5 text-brand-navy sm:grid-cols-3">
              {current.highlights.map((h) => (
                <div
                  key={h}
                  className="border-l-2 border-brand-orange pl-2.5 text-[11.5px] font-semibold leading-snug"
                >
                  {h}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
