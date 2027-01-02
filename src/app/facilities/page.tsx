import type { Metadata } from 'next';
import { BookOpen, Building2, Coffee, Cpu, Globe, Monitor } from 'lucide-react';
import { PageBanner } from '@/components/common/PageBanner';

export const metadata: Metadata = { title: 'Facilities & Campus Life' };

const facilities = [
  { title: 'Smart Classrooms', text: 'ICT-enabled classrooms with audiovisual projection and modern seating.', icon: Monitor },
  { title: 'Central Library', text: 'Textbooks, reference collections, periodicals, and quiet reading spaces.', icon: BookOpen },
  { title: 'Digital Library', text: 'Online journals, e-learning terminals, and digital academic archives.', icon: Globe },
  { title: 'Laboratories', text: 'Dedicated computing, electronics, robotics, mechanical, civil & science labs.', icon: Cpu },
  { title: 'Auditorium & Seminar Halls', text: 'Modern venues for lectures, conferences & campus activities.', icon: Building2 },
  { title: 'Cafeteria & Wi-Fi', text: 'Student dining spaces & campus-wide digital connectivity.', icon: Coffee },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        title="Facilities & Campus Life"
        description="Modern academic, residential, and student life infrastructure across our 15.68-acre Kurnool campus."
        breadcrumb="Facilities"
      />

      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="inst-card overflow-hidden">
                  <div className="tri-bar" aria-hidden="true" />
                  <div className="p-5">
                    <div className="flex h-9 w-9 items-center justify-center bg-surface text-brand-blue">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h2 className="mt-3 text-[14.5px] font-medium text-brand-blue">{f.title}</h2>
                    <p className="mt-1 text-[11.5px] leading-[1.55] text-neutral-600">{f.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div id="hostel" className="grid gap-5 scroll-mt-24 md:grid-cols-2">
            <div className="inst-card overflow-hidden">
              <div className="tri-bar" aria-hidden="true" />
              <div className="p-6">
                <h2 className="text-[19px] font-medium text-brand-blue">Hostel Facility</h2>
                <p className="mt-2 text-[12px] leading-[1.6] text-neutral-700">
                  Secure residential accommodation planned with Wi-Fi connectivity, power backup, study areas, and hygienic dining. Detailed hostel guidelines will be released ahead of the 2027–28 academic year.
                </p>
              </div>
            </div>
            <div className="inst-card overflow-hidden">
              <div className="tri-bar" aria-hidden="true" />
              <div className="p-6">
                <h2 className="text-[19px] font-medium text-brand-blue">Transportation</h2>
                <p className="mt-2 text-[12px] leading-[1.6] text-neutral-700">
                  Dedicated campus bus connectivity serving Kurnool city and surrounding areas. Exact route schedules and boarding stops will be published prior to the 2027–28 session.
                </p>
              </div>
            </div>
          </div>

          <div id="clubs" className="grid gap-5 scroll-mt-24 md:grid-cols-2">
            <div className="bg-brand-blue p-6 text-white">
              <h2 className="text-[19px] font-medium">Student Clubs &amp; Activities</h2>
              <p className="mt-2 text-[12px] leading-[1.6] text-blue-50">
                Technical &amp; coding clubs, AI &amp; robotics study groups, maker communities, hackathons, and annual cultural events.
              </p>
            </div>
            <div className="bg-brand-orange p-6 text-white">
              <h2 className="text-[19px] font-medium">Sports &amp; Athletics</h2>
              <p className="mt-2 text-[12px] leading-[1.6] text-orange-50">
                Dedicated sports hours with outdoor playfields, indoor games provisions, and inter-university athletic events.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
