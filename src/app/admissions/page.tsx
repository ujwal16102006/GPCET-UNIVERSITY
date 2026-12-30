import type { Metadata } from 'next';
import { PageBanner } from '@/components/common/PageBanner';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

export const metadata: Metadata = { title: 'Admissions' };

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        title="Admissions"
        description="Category-A (70%) through APSCHE web counseling & Category-B (30%) Management/NRI as per Andhra Pradesh state norms."
        breadcrumb="Admissions"
      />

      <section className="bg-white py-14">
        <div className="page-wrap space-y-12">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'B.Tech (4 Years)', exam: 'AP-EAPCET / AP-ECET (Lateral)', info: '10+2 with MPC (or Diploma for lateral entry into 2nd year).' },
              { title: 'M.Tech (2 Years)', exam: 'AP-PGECET / GATE', info: 'B.E. / B.Tech in relevant discipline from a recognized university.' },
              { title: 'MBA (2 Years)', exam: 'AP-ICET', info: 'Recognized 3-year undergraduate degree as per state norms.' },
            ].map((c) => (
              <div key={c.title} className="border-t-4 border-brand-blue bg-surface p-7">
                <h2 className="text-xl font-medium text-brand-navy">{c.title}</h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
                  {c.exam}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">{c.info}</p>
              </div>
            ))}
          </div>

          <div className="bg-surface p-8">
            <h2 className="text-2xl font-medium text-brand-blue">Admission Enquiry</h2>
            <p className="mt-1 mb-6 text-sm text-neutral-600">
              Submit your enquiry or confirm counseling code and schedules at gpcet.ac.in.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
