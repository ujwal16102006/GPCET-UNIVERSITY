import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { programCatalog, schools, type SchoolId } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';

const legacySlugMap: Record<string, SchoolId> = {
  engineering: 'engineering',
  computing: 'computing',
  business: 'business',
  sciences: 'sciences',
  cse: 'computing',
  'cse-ai': 'computing',
  ece: 'engineering',
  eee: 'engineering',
  mechanical: 'engineering',
  civil: 'engineering',
  mba: 'business',
};

export function generateStaticParams() {
  return schools.map((s) => ({ slug: s.id }));
}

export default async function SchoolOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const schoolId = legacySlugMap[slug];
  const school = schools.find((s) => s.id === schoolId);
  if (!school) notFound();

  const items = programCatalog.filter((p) => p.school === school.id);
  const ug = items.filter((p) => p.level === 'UG');
  const pg = items.filter((p) => p.level === 'PG');
  const phd = items.filter((p) => p.level === 'PhD');
  const seats = items.reduce((sum, p) => sum + (p.intake ?? 0), 0);

  return (
    <>
      <PageBanner
        title={school.name}
        description={school.description}
        parent={{ label: 'Programs', href: '/programs' }}
        breadcrumb={school.shortName}
      />

      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap space-y-8">
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {[
              { label: 'Total Programmes', value: `${items.length}` },
              { label: 'UG Courses', value: `${ug.length}` },
              { label: 'PG Courses', value: `${pg.length}` },
              { label: 'UG + PG Intake', value: seats.toLocaleString() },
            ].map((s) => (
              <div key={s.label} className="inst-card overflow-hidden">
                <div className="tri-bar" aria-hidden="true" />
                <div className="p-4 text-center">
                  <p className="text-[22px] font-bold text-brand-blue">{s.value}</p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-navy">
                    {s.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto bg-white shadow-[0_1px_4px_rgba(11,35,59,0.05)]">
            <div className="tri-bar" aria-hidden="true" />
            <table className="w-full min-w-[600px] border-collapse text-left text-[12px]">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Programme</th>
                  <th className="px-4 py-2.5 font-medium">Level</th>
                  <th className="px-4 py-2.5 font-medium">Duration</th>
                  <th className="px-4 py-2.5 font-medium">Intake / Status</th>
                  <th className="px-4 py-2.5 font-medium">Pathway</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {items.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-surface">
                    <td className="px-4 py-2.5 font-medium text-brand-blue">{p.title}</td>
                    <td className="px-4 py-2.5 text-neutral-700">{p.level === 'PhD' ? 'Ph.D.' : p.level}</td>
                    <td className="px-4 py-2.5 text-neutral-700">{p.duration}</td>
                    <td className="px-4 py-2.5 text-neutral-700">
                      {p.intake !== null ? `${p.intake} Seats` : p.status ?? 'Proposed'}
                    </td>
                    <td className="px-4 py-2.5 text-neutral-600">{p.exam}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-brand-blue hover:text-brand-orange"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to All Programs
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              {phd.length > 0 && (
                <span className="text-[11px] font-medium text-neutral-600">
                  Includes {phd.length} proposed Ph.D. {phd.length === 1 ? 'specialisation' : 'specialisations'} (180 overall University intake pool)
                </span>
              )}
              <Link
                href="/admissions"
                className="btn-theme bg-brand-blue text-white hover:bg-brand-blue-dark"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
