import type { Metadata } from 'next';
import {
  accreditations,
  managementMembers,
  siteInfo,
  statsAndBadges,
} from '@/data/siteData';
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

      <section className="bg-white py-14">
        <div className="page-wrap space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-brand-blue p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">Vision</p>
              <p className="mt-3 text-lg leading-relaxed">{siteInfo.vision}</p>
            </div>
            <div className="bg-brand-navy p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">Mission</p>
              <p className="mt-3 text-lg leading-relaxed">{siteInfo.mission}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {statsAndBadges.map((s) => (
              <div key={s.label} className="bg-surface p-5 text-center">
                <p className="text-2xl font-bold text-brand-blue">{s.value}</p>
                <p className="mt-1 text-xs font-semibold text-brand-navy">{s.label}</p>
                <p className="text-[11px] text-neutral-500">{s.sub}</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-medium text-brand-blue">Management &amp; Leadership</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {managementMembers.map((m) => (
                <div key={m.name} className="flex flex-col items-center border border-border-light bg-surface p-7 text-center">
                  <div className="relative h-44 w-44 overflow-hidden border-2 border-white bg-white shadow-sm">
                    <BrandImage asset={m.image} fill imgClassName="object-cover object-top" />
                  </div>
                  <div className="mt-5">
                    <h3 className="text-lg font-medium text-brand-navy">{m.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brand-orange">{m.role}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-medium text-brand-blue">Accreditations &amp; Recognition</h2>
            <p className="mt-2 text-xs text-neutral-600">{siteInfo.disclosure}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {accreditations.map((a) => (
                <div key={a.id} className="border border-border-light bg-white p-3 text-center">
                  <BrandImage asset={a.image} imgClassName="h-auto w-full object-contain" />
                  <p className="mt-2 text-xs font-semibold text-brand-navy">{a.title}</p>
                  <p className="text-[11px] text-neutral-500">{a.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
