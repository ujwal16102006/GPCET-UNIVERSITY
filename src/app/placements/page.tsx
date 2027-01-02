import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { imageAssets } from '@/data/imageAssets';
import { BrandImage } from '@/components/common/BrandImage';
import { PageBanner } from '@/components/common/PageBanner';

export const metadata: Metadata = { title: 'Placements & Career Training' };

const trainingSpaces = [
  {
    title: 'Robotics & Research Lab',
    sub: 'Hands-on prototyping, applied engineering & project mentorship.',
    image: imageAssets.placements.roboticsLab,
  },
  {
    title: 'Automation Laboratory',
    sub: 'Industry-aligned PLC control, diagnostics & technical skill training.',
    image: imageAssets.placements.automationLab,
  },
  {
    title: 'Central Library & Study Halls',
    sub: 'Focused spaces for exam preparation, research reading & aptitude practice.',
    image: imageAssets.placements.libraryStudy,
  },
];

export default function PlacementsPage() {
  return (
    <>
      <PageBanner
        title="Placements & Career Development"
        description="Structured career readiness, technical training, and industry connect planned for G Pullaiah University cohorts (Est. 2027)."
        breadcrumb="Placements"
      />

      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap space-y-8">
          <div className="inst-card overflow-hidden">
            <div className="tri-bar" aria-hidden="true" />
            <div className="grid items-stretch md:grid-cols-12">
              <div className="flex flex-col justify-center p-6 md:col-span-6 md:p-7">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
                  Establishing 2027
                </p>
                <h2 className="mt-1.5 text-[22px] font-medium text-brand-navy sm:text-[25px]">
                  Career &amp; Employability Cell
                </h2>
                <p className="mt-2 max-w-xl text-[12px] leading-[1.6] text-neutral-700 sm:text-[12.5px]">
                  G Pullaiah University is being established in 2027. Official campus placement statistics, graduating cohort outcomes, and recruiter partnerships will be published here as our inaugural batches complete their programmes.
                </p>
                <div>
                  <Link
                    href="/contact#enquiry"
                    className="btn-theme mt-5 bg-brand-blue text-white hover:bg-brand-blue-dark"
                  >
                    <span>Connect With Career Cell</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
              <div className="relative aspect-[1200/772] bg-brand-navy md:col-span-6 md:aspect-auto">
                <BrandImage
                  asset={imageAssets.placements.placementCell}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  imgClassName="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-5 bg-brand-navy p-6 text-white sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Technical & Coding', text: 'Core engineering prep, programming fundamentals & hands-on projects.' },
              { title: 'Aptitude & Reasoning', text: 'Quantitative, logical & verbal readiness tracks from early semesters.' },
              { title: 'Communication', text: 'Group discussions, presentations, resumes & mock interviews.' },
              { title: 'Internships', text: 'Summer & semester-long industry exposure and mentorship.' },
            ].map((p) => (
              <div key={p.title} className="border-l-2 border-brand-gold pl-3.5">
                <h3 className="text-[13.5px] font-medium text-brand-gold">{p.title}</h3>
                <p className="mt-1 text-[11px] leading-[1.55] text-slate-200">{p.text}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
              Campus Readiness
            </p>
            <h2 className="mt-1 text-[20px] font-medium text-brand-blue sm:text-[23px]">
              Training &amp; Learning Spaces
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {trainingSpaces.map((item) => (
                <div key={item.title} className="inst-card overflow-hidden">
                  <div className="tri-bar" aria-hidden="true" />
                  <div className="relative aspect-[3/2] bg-brand-navy">
                    <BrandImage
                      asset={item.image}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      imgClassName="object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-[13.5px] font-medium text-brand-navy">{item.title}</h3>
                    <p className="mt-1 text-[11.5px] leading-[1.55] text-neutral-600">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
