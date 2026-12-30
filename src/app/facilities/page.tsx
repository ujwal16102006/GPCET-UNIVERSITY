import type { Metadata } from 'next';
import { imageAssets } from '@/data/imageAssets';
import { busRoutes } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { BrandImage } from '@/components/common/BrandImage';

export const metadata: Metadata = { title: 'Facilities & Campus Life' };

const facilities = [
  { title: 'Smart Classrooms', text: '20+ ICT classrooms with audiovisual projection and lecture capture.', image: imageAssets.infrastructure.classrooms },
  { title: 'Central Library', text: '24,500+ textbooks, reference titles, and print journals.', image: imageAssets.infrastructure.library },
  { title: 'Digital Library', text: 'IEEE/IET Electronic Library (IEL), DELNET & NPTEL terminals.', image: imageAssets.infrastructure.digitalLibrary },
  { title: 'Laboratories', text: 'Departmental computing, VLSI, CNC, 3D printing & IoT labs.', image: imageAssets.infrastructure.laboratories },
  { title: 'Auditorium & Seminar Halls', text: 'Venues for conferences, guest lectures & cultural programs.', image: imageAssets.infrastructure.auditorium },
  { title: 'Cafeteria & Wi-Fi', text: 'Hygienic student dining & campus-wide IT networking.', image: imageAssets.infrastructure.cafeteria },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        title="Facilities & Campus Life"
        description="Everything across our 10.17-acre Kurnool campus — classrooms, libraries, labs, hostel, buses, clubs & sports."
        breadcrumb="Facilities"
      />

      <section className="bg-white py-14">
        <div className="page-wrap space-y-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f) => (
              <div key={f.title} className="bg-surface">
                <div className="relative aspect-[3/2]">
                  <BrandImage asset={f.image} fill />
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-medium text-brand-blue">{f.title}</h2>
                  <p className="mt-1 text-sm text-neutral-600">{f.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div id="hostel" className="grid gap-8 bg-surface p-8 md:grid-cols-2 scroll-mt-24">
            <div>
              <h2 className="text-2xl font-medium text-brand-blue">Hostel Facility</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                On-campus secure hostel accommodation is primarily structured for female students with Wi-Fi, 24/7 power backup, and mess facilities. Nearby off-campus PGs/hostels are available for male students.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-medium text-brand-blue">Transportation Routes</h2>
              <p className="mt-2 text-sm text-neutral-700">
                Daily college bus connectivity across Kurnool:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {busRoutes.map((r) => (
                  <span key={r} className="bg-white px-3 py-1.5 text-xs font-medium text-brand-navy border border-border-light">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div id="clubs" className="grid gap-6 md:grid-cols-2 scroll-mt-24">
            <div className="bg-brand-blue p-8 text-white">
              <h2 className="text-2xl font-medium">Student Clubs &amp; Chapters</h2>
              <p className="mt-2 text-sm leading-relaxed text-blue-50">
                IEEE, IEI &amp; ISTE professional chapters, coding &amp; AI study groups, Innovatia Makers’ Forge, hackathons, and annual cultural events.
              </p>
            </div>
            <div className="bg-brand-orange p-8 text-white">
              <h2 className="text-2xl font-medium">Sports &amp; Athletics</h2>
              <p className="mt-2 text-sm leading-relaxed text-orange-50">
                Dedicated sports hours with outdoor playfields, indoor games provisions, and annual inter-collegiate meets.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
