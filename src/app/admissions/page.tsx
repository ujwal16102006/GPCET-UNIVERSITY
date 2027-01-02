import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageBanner } from '@/components/common/PageBanner';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

export const metadata: Metadata = { title: 'Admissions' };

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        title="Admissions"
        description="Enquiries open for the 2027–28 academic year (3,294 total intake): UG (20 courses · 2,700 seats), PG (16 courses · 414 seats) & Ph.D. (15 areas · 180 overall seats)."
        breadcrumb="Admissions"
      />

      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap space-y-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Undergraduate (UG)',
                sub: '20 Courses · 2,700 Seats',
                info: '16 B.Tech (4 Years), B.Sc. Computer Science, B.Sc. MPC, BCA & BBA (3 Years).',
                href: '/programs?level=UG',
              },
              {
                title: 'Postgraduate (PG)',
                sub: '16 Courses · 414 Seats',
                info: '9 M.Tech tracks, M.Sc. CS, M.Sc. Chemistry, M.A. English, M.A. Economics, MCA, MBA & MBA Data Analytics (2 Years).',
                href: '/programs?level=PG',
              },
              {
                title: 'Doctoral (Ph.D.)',
                sub: '15 Areas · 180 Overall Intake',
                info: '3-Year doctoral programmes across Engineering, Computing, Sciences, Humanities & Management.',
                href: '/programs?level=PhD',
              },
            ].map((c) => (
              <Link key={c.title} href={c.href} className="inst-card group flex flex-col overflow-hidden">
                <div className="tri-bar" aria-hidden="true" />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-[16px] font-medium text-brand-navy group-hover:text-brand-blue">{c.title}</h2>
                    <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-wider text-brand-orange">
                      {c.sub}
                    </p>
                    <p className="mt-2 text-[11.5px] leading-[1.58] text-neutral-700">{c.info}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wider text-brand-blue">
                    Explore <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="inst-card overflow-hidden">
            <div className="tri-bar" aria-hidden="true" />
            <div className="p-6">
              <h2 className="text-[20px] font-medium text-brand-blue">Admission Enquiry</h2>
              <p className="mt-1 mb-5 text-[12px] text-neutral-600">
                Submit your enquiry for 2027–28 programme details, eligibility, and admission timelines.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
