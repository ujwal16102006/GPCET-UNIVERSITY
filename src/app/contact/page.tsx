import type { Metadata } from 'next';
import { siteInfo } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

export const metadata: Metadata = { title: 'Contact Us' };

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    siteInfo.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <PageBanner
        title="Contact Us"
        description="Submit your enquiry for admissions, academics, placements, or general queries."
        breadcrumb="Contact"
      />

      <section id="enquiry" className="bg-surface py-10 scroll-mt-24 md:py-12">
        <div className="page-wrap grid gap-7 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <iframe
              src={mapSrc}
              title="Campus Location Map"
              loading="lazy"
              className="h-full min-h-[280px] w-full border border-border-light bg-white"
            />
          </div>

          <div className="inst-card overflow-hidden lg:col-span-7">
            <div className="tri-bar" aria-hidden="true" />
            <div className="p-6">
              <h2 className="text-[20px] font-medium text-brand-blue">Send an Enquiry</h2>
              <p className="mt-1 mb-5 text-[12px] text-neutral-600">
                Reach out for admissions, academics, placements, or general queries.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
