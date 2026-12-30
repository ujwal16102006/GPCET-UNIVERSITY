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
        description={siteInfo.address}
        breadcrumb="Contact"
      />

      <section id="enquiry" className="bg-white py-14">
        <div className="page-wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="bg-surface p-7 space-y-4 text-sm text-neutral-700">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">Address</p>
                <p className="mt-1 text-brand-navy font-medium">{siteInfo.address}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">Phone</p>
                <p className="mt-1">{siteInfo.phones.join(' · ')}</p>
                <p>Mobile: {siteInfo.mobile}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">Email</p>
                <p className="mt-1">
                  <a href={`mailto:${siteInfo.email}`} className="text-brand-blue hover:underline">{siteInfo.email}</a>
                </p>
                <p>
                  <a href={`mailto:${siteInfo.principalEmail}`} className="text-brand-blue hover:underline">{siteInfo.principalEmail}</a>
                </p>
              </div>
            </div>

            <iframe
              src={mapSrc}
              title="Campus Location Map"
              loading="lazy"
              className="h-64 w-full border border-border-light"
            />
          </div>

          <div className="bg-surface p-8 lg:col-span-7">
            <h2 className="text-2xl font-medium text-brand-blue">Send an Enquiry</h2>
            <p className="mt-1 mb-6 text-sm text-neutral-600">
              Reach out for admissions, academics, placements, or general queries.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
