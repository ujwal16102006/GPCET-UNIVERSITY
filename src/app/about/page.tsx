import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { imageAssets } from '@/data/imageAssets';
import { programCatalog, schools, siteInfo, statsAndBadges } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { BrandImage } from '@/components/common/BrandImage';

export const metadata: Metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        description={siteInfo.aboutText}
        breadcrumb="About Us"
      />

      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap space-y-9">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="bg-brand-blue p-6 text-white">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-gold">Vision</p>
              <p className="mt-2 text-[14px] leading-[1.6]">{siteInfo.vision}</p>
            </div>
            <div className="bg-brand-navy p-6 text-white">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-gold">Mission</p>
              <p className="mt-2 text-[14px] leading-[1.6]">{siteInfo.mission}</p>
            </div>
          </div>

          <div className="inst-card overflow-hidden">
            <div className="tri-bar" aria-hidden="true" />
            <div className="grid items-center gap-0 md:grid-cols-12">
              <div className="p-6 md:col-span-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
                  Kurnool Campus
                </p>
                <h2 className="mt-1 text-[20px] font-medium text-brand-blue">
                  Main Academic Block
                </h2>
                <p className="mt-2 text-[12px] leading-[1.6] text-neutral-700">
                  Located in Kurnool, Andhra Pradesh across 15.68 acres, designed for engineering, computing, business, sciences, and doctoral research.
                </p>
              </div>
              <div className="relative aspect-[1600/1187] bg-white md:col-span-7 md:aspect-[16/9]">
                <BrandImage
                  asset={imageAssets.hero.campus2}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  imgClassName="object-cover object-bottom"
                />
              </div>
            </div>
          </div>

          <div className="flex overflow-hidden bg-white shadow-[0_1px_4px_rgba(11,35,59,0.05)]">
            <div className="four-color-bar-v" aria-hidden="true" />
            <div className="grid flex-1 grid-cols-2 divide-x divide-y divide-neutral-100 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
              {statsAndBadges.map((s) => (
                <div key={s.label} className="p-4 text-center">
                  <p className="text-[20px] font-bold text-brand-blue">{s.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-brand-navy">{s.label}</p>
                  <p className="mt-0.5 text-[9.5px] text-neutral-500">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
              Academic Structure
            </p>
            <h2 className="mt-1 text-[22px] font-medium text-brand-blue sm:text-[26px]">
              Four Schools of Learning
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {schools.map((s) => {
                const count = programCatalog.filter((p) => p.school === s.id).length;
                return (
                  <Link
                    key={s.id}
                    href={`/departments/${s.id}`}
                    className="inst-card group overflow-hidden"
                  >
                    <div className="tri-bar" aria-hidden="true" />
                    <div className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <h3 className="text-[15.5px] font-medium text-brand-blue transition-colors group-hover:text-brand-navy">
                          {s.name}
                        </h3>
                        <p className="mt-1.5 text-[12px] leading-[1.55] text-neutral-600">{s.description}</p>
                        <p className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-wider text-brand-orange">
                          {count} Programmes
                        </p>
                      </div>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-neutral-200 text-neutral-500 transition-colors group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
