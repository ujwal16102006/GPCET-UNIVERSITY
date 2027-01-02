import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Cpu, FlaskConical, Microscope } from 'lucide-react';
import { researchCards } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';

export const metadata: Metadata = { title: 'Research & Innovation' };

export default function ResearchPage() {
  return (
    <>
      <PageBanner
        title="Research & Innovation"
        description="Building an interdisciplinary research ecosystem across 15 proposed Ph.D. specialisations (180 overall University intake), prototyping labs, and applied innovation."
        breadcrumb="Research"
      />

      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap space-y-8">
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {[
              { v: '2027', l: 'Launching Year' },
              { v: '4', l: 'Academic Schools' },
              { v: '15', l: 'Proposed Ph.D. Areas' },
              { v: '3 Yrs', l: 'Ph.D. Duration' },
            ].map((s) => (
              <div key={s.l} className="bg-brand-blue p-4 text-center text-white">
                <p className="text-[22px] font-bold text-brand-gold sm:text-[24px]">{s.v}</p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {researchCards.map((c, i) => {
              const Icon = i === 0 ? FlaskConical : i === 1 ? Cpu : Microscope;
              return (
                <div key={c.id} className="inst-card overflow-hidden">
                  <div className="tri-bar" aria-hidden="true" />
                  <div className="p-5">
                    <div className="flex h-9 w-9 items-center justify-center bg-surface text-brand-blue">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-brand-orange">
                      {c.tag}
                    </p>
                    <h2 className="mt-1 text-[15px] font-medium text-brand-blue">{c.title}</h2>
                    <p className="mt-1.5 text-[11.5px] leading-[1.58] text-neutral-600">{c.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="inst-card overflow-hidden">
            <div className="tri-bar" aria-hidden="true" />
            <div className="flex flex-col justify-between gap-5 p-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-[19px] font-medium text-brand-blue">Proposed Research Focus Areas</h2>
                <ul className="mt-3 grid gap-1.5 text-[12px] text-neutral-700 sm:grid-cols-2 lg:grid-cols-4">
                  <li>&bull; Biotechnology &amp; Chemical</li>
                  <li>&bull; Computer Science &amp; AI</li>
                  <li>&bull; Quantum Engineering</li>
                  <li>&bull; VLSI &amp; Electronics</li>
                  <li>&bull; Electrical &amp; Power Systems</li>
                  <li>&bull; Mechanical &amp; Robotics</li>
                  <li>&bull; Civil &amp; Mining Engineering</li>
                  <li>&bull; Sciences, Humanities &amp; Mgmt</li>
                </ul>
              </div>
              <Link
                href="/programs?level=PhD"
                className="btn-theme shrink-0 self-start bg-brand-blue text-white hover:bg-brand-blue-dark md:self-center"
              >
                <span>View Ph.D. Areas</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
