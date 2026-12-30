'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { departments, whyTabs } from '@/data/siteData';
import { BrandImage } from '@/components/common/BrandImage';

/**
 * Interactive dark Programs explorer block with silky filter transitions.
 */
export function ProgramsBlock() {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'UG' | 'PG'>('ALL');

  const filtered = departments
    .filter((d) => {
      if (filter === 'UG' && d.level === 'PG') return false;
      if (filter === 'PG' && d.level === 'UG') return false;
      if (!q.trim()) return true;
      return (
        d.name.toLowerCase().includes(q.toLowerCase()) ||
        d.degreeLabel.toLowerCase().includes(q.toLowerCase())
      );
    })
    .slice(0, 6);

  return (
    <section className="bg-surface py-12 md:py-16">
      <div className="page-wrap">
        <div className="grid bg-black text-white lg:grid-cols-12">
          {/* Left column */}
          <div className="flex flex-col justify-between p-8 md:p-12 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-white md:text-4xl">
                Programs
              </h2>
              <p className="mt-2 text-sm text-neutral-300">
                Autonomous B.Tech, M.Tech &amp; MBA programs designed for industry readiness.
              </p>

              {/* Sharp white search box */}
              <div className="mt-6 flex items-center bg-white text-neutral-900 transition-shadow focus-within:ring-2 focus-within:ring-brand-gold">
                <input
                  id="programs-search"
                  name="programs-search"
                  type="search"
                  aria-label="Search programs or branches"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search a program or branch..."
                  className="w-full px-4 py-3 text-sm focus:outline-none"
                />
                <span className="px-3 text-brand-blue">
                  <Search className="h-4 w-4" />
                </span>
              </div>

              {/* Clean text list filter */}
              <div className="mt-7 divide-y divide-white/15 text-sm">
                {[
                  { key: 'ALL' as const, label: 'All Departments (7)' },
                  { key: 'UG' as const, label: 'Undergraduate — B.Tech (6)' },
                  { key: 'PG' as const, label: 'Postgraduate — M.Tech & MBA (4)' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    className={`group flex w-full items-center justify-between py-3 text-left transition-all duration-200 ${
                      filter === item.key
                        ? 'pl-2 font-medium text-brand-gold'
                        : 'text-neutral-200 hover:pl-1.5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/programs"
              className="btn-smooth group mt-8 inline-flex self-start items-center gap-2 bg-brand-blue px-6 py-3 text-sm font-medium text-white hover:bg-brand-blue-dark"
            >
              <span>View All Programs</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right photo grid */}
          <div
            key={`${filter}-${q}`}
            className="gpu-tab-panel grid grid-cols-2 gap-4 bg-[#111111] p-6 sm:grid-cols-3 lg:col-span-7 lg:p-10"
          >
            {filtered.map((dept) => (
              <Link
                key={dept.slug}
                href={`/departments/${dept.slug}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden border border-white/10 bg-brand-navy">
                  <BrandImage
                    asset={dept.image}
                    fill
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="mt-2.5 text-sm font-medium text-white transition-colors group-hover:text-brand-gold">
                  {dept.shortName}
                </span>
                <span className="text-[11px] text-neutral-400">{dept.degreeLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Full-bleed #0B5299 tabbed "Why G Pullaiah?" section with smooth panel transition.
 */
export function WhyBlueSection() {
  const [activeId, setActiveId] = useState(whyTabs[0].id);
  const current = whyTabs.find((t) => t.id === activeId) ?? whyTabs[0];

  return (
    <section className="bg-brand-blue py-14 text-white md:py-20">
      <div className="page-wrap">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-100">
          Why G Pullaiah?
        </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left vertical tab list */}
          <div className="flex flex-col divide-y divide-white/20 lg:col-span-5">
            {whyTabs.map((tab) => {
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`group flex items-center justify-between py-4 text-left text-lg font-medium transition-all duration-200 sm:text-xl ${
                    active
                      ? 'pl-2 text-brand-gold'
                      : 'text-white hover:pl-1.5 hover:text-blue-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      active
                        ? 'translate-x-1 text-brand-gold'
                        : 'text-white/60 group-hover:translate-x-1'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right content + white highlights panel (re-animates cleanly per tab) */}
          <div
            key={current.id}
            className="gpu-tab-panel space-y-6 lg:col-span-7 lg:pl-8"
          >
            <h2 className="text-3xl font-medium leading-tight text-white md:text-4xl">
              {current.title}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-blue-50 sm:text-base">
              {current.description}
            </p>
            <Link
              href={current.href}
              className="btn-smooth group inline-flex items-center gap-2 bg-brand-gold px-6 py-3 text-sm font-medium text-white hover:bg-brand-gold-dark"
            >
              <span>View More</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <div className="grid gap-4 bg-white p-6 text-brand-navy sm:grid-cols-3">
              {current.highlights.map((h) => (
                <div
                  key={h}
                  className="border-l-2 border-brand-orange pl-3 text-xs font-semibold sm:text-sm"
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
