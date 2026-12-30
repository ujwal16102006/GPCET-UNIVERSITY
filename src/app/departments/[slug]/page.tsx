import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { departments } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { BrandImage } from '@/components/common/BrandImage';

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = departments.find((d) => d.slug === slug);
  if (!dept) notFound();

  return (
    <>
      <PageBanner
        title={dept.name}
        description={dept.summary}
        parent={{ label: 'Programs', href: '/programs' }}
        breadcrumb={dept.shortName}
      />

      <section className="bg-white py-14">
        <div className="page-wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="relative aspect-[3/2] bg-brand-navy">
              <BrandImage asset={dept.image} fill priority />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="bg-surface p-6">
                <h2 className="text-lg font-medium text-brand-blue">Focus Areas</h2>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  {dept.focusAreas.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface p-6">
                <h2 className="text-lg font-medium text-brand-blue">Laboratories</h2>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  {dept.labs.map((l) => (
                    <li key={l}>• {l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="bg-brand-navy p-7 text-white">
              <h2 className="text-lg font-medium text-brand-gold">Department Facts</h2>
              <dl className="mt-4 divide-y divide-white/15 text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-300">Programs</dt>
                  <dd className="font-medium">{dept.degreeLabel}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-300">Code</dt>
                  <dd className="font-medium">{dept.code}</dd>
                </div>
                {dept.established && (
                  <div className="flex justify-between py-2.5">
                    <dt className="text-slate-300">Established</dt>
                    <dd className="font-medium">{dept.established}</dd>
                  </div>
                )}
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-300">Intake</dt>
                  <dd className="font-medium">{dept.intake ?? 'Verify with Admissions'}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-slate-300">Entrance Exam</dt>
                  <dd className="font-medium text-right">{dept.exam}</dd>
                </div>
              </dl>
              <Link
                href="/admissions"
                className="mt-6 flex items-center justify-center gap-2 bg-brand-gold py-3 text-sm font-medium text-white hover:bg-brand-gold-dark"
              >
                Apply Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <Link
              href="/programs"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue hover:text-brand-orange"
            >
              <ArrowLeft className="h-4 w-4" /> Back to All Programs
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
