'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { departments } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { BrandImage } from '@/components/common/BrandImage';

export default function ProgramsPage() {
  const [tab, setTab] = useState<'ALL' | 'UG' | 'PG'>('ALL');
  const list = departments.filter((d) =>
    tab === 'ALL' ? true : tab === 'UG' ? d.level !== 'PG' : d.level !== 'UG'
  );

  return (
    <>
      <PageBanner
        title="Programs & Departments"
        description="Explore all 7 academic departments across Undergraduate (B.Tech) and Postgraduate (M.Tech & MBA) degrees."
        breadcrumb="Programs"
      />

      <section className="bg-white py-14">
        <div className="page-wrap">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'ALL' as const, label: 'All Departments (7)' },
              { id: 'UG' as const, label: 'Undergraduate — B.Tech (6)' },
              { id: 'PG' as const, label: 'Postgraduate — M.Tech & MBA (4)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-5 py-2.5 text-sm font-medium transition-colors ${
                  tab === t.id
                    ? 'bg-brand-blue text-white'
                    : 'bg-surface text-brand-navy hover:bg-neutral-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((d) => (
              <Link
                key={d.slug}
                href={`/departments/${d.slug}`}
                className="group flex flex-col bg-surface transition-colors hover:bg-neutral-100"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-brand-navy">
                  <BrandImage
                    asset={d.image}
                    fill
                    imgClassName="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-orange">
                    {d.degreeLabel} {d.established ? `· Est. ${d.established}` : ''}
                  </p>
                  <h2 className="mt-1.5 text-xl font-medium text-brand-blue">{d.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-neutral-600">{d.summary}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 text-xs">
                    <span className="text-neutral-600">
                      {d.intake ? `Intake: ${d.intake}` : 'Verify intake'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-blue">
                      Details <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
