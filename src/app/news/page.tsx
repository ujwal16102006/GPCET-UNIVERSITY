'use client';

import { useState } from 'react';
import { newsItems } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { BrandImage } from '@/components/common/BrandImage';

const categories = ['All', 'Admissions', 'Workshops', 'Research', 'Events', 'Academics', 'Placements'];

export default function NewsPage() {
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? newsItems : newsItems.filter((n) => n.category === cat);

  return (
    <>
      <PageBanner
        title="News, Events & Updates"
        description="Campus circulars, admissions notices, workshops, and research highlights."
        breadcrumb="News"
      />

      <section className="bg-white py-14">
        <div className="page-wrap">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  cat === c
                    ? 'bg-brand-blue text-white'
                    : 'bg-surface text-brand-navy hover:bg-neutral-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article key={item.id} className="bg-surface flex flex-col">
                {item.image && (
                  <div className="relative aspect-[16/10]">
                    <BrandImage asset={item.image} fill />
                  </div>
                )}
                <div className="p-6 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-orange">
                    {item.category} · {item.date}
                  </p>
                  <h2 className="mt-2 text-xl font-medium text-brand-blue">{item.title}</h2>
                  <p className="mt-2 text-sm text-neutral-700">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
