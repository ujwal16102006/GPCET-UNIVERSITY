import type { Metadata } from 'next';
import { PageBanner } from '@/components/common/PageBanner';
import { PlacementsShowcase } from '@/components/home/PlacementsShowcase';

export const metadata: Metadata = { title: 'Placements' };

export default function PlacementsPage() {
  return (
    <>
      <PageBanner
        title="Placements & Career Training"
        description="Official placement highlights, trailblazers, 6-year placement trend, and top recruiters from G. Pullaiah College of Engineering & Technology (Autonomous)."
        breadcrumb="Placements"
      />

      <section className="bg-surface py-14">
        <div className="page-wrap space-y-12">
          <PlacementsShowcase />

          <div className="grid gap-6 bg-brand-navy p-8 text-white sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Technical & Coding', text: 'Core engineering prep, programming & certifications.' },
              { title: 'Aptitude & Reasoning', text: 'Quantitative, logical & verbal readiness tracks.' },
              { title: 'Communication', text: 'Group discussions, presentations & mock interviews.' },
              { title: 'Internships', text: 'Summer & semester-long industry exposure.' },
            ].map((p) => (
              <div key={p.title} className="border-l-2 border-brand-gold pl-4">
                <h2 className="text-base font-medium text-brand-gold">{p.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
