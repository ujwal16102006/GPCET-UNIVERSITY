import type { Metadata } from 'next';
import { imageAssets } from '@/data/imageAssets';
import { researchCards } from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';
import { BrandImage } from '@/components/common/BrandImage';

export const metadata: Metadata = { title: 'Research & Innovation' };

export default function ResearchPage() {
  return (
    <>
      <PageBanner
        title="Research & Innovation"
        description="650+ publications, 15 patents, 1300+ citations, AICTE IDEA Lab, MODROBS grants, and NavIC/Multi-GNSS research."
        breadcrumb="Research"
      />

      <section className="bg-white py-14">
        <div className="page-wrap space-y-12">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { v: '2', l: 'Research Centers' },
              { v: '650+', l: 'Publications' },
              { v: '15', l: 'Patents' },
              { v: '1300+', l: 'Citations' },
            ].map((s) => (
              <div key={s.l} className="bg-brand-blue p-6 text-center text-white">
                <p className="text-3xl font-bold text-brand-gold">{s.v}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {researchCards.map((c) => (
              <div key={c.title} className="bg-surface">
                <div className="relative aspect-[3/2]">
                  <BrandImage asset={c.image} fill />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-medium text-brand-blue">{c.title}</h2>
                  <p className="mt-2 text-sm text-neutral-600">{c.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 bg-surface p-8 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[3/2]">
              <BrandImage asset={imageAssets.research.rd} fill />
            </div>
            <div>
              <h2 className="text-2xl font-medium text-brand-blue">Focus Areas</h2>
              <ul className="mt-4 grid gap-2 text-sm text-neutral-700 sm:grid-cols-2">
                <li>• Nanotechnology</li>
                <li>• CAD/CAM &amp; CNC</li>
                <li>• Embedded &amp; Low-Power VLSI</li>
                <li>• Big Data &amp; Cloud Computing</li>
                <li>• IoT &amp; 3D Printing</li>
                <li>• NavIC &amp; Multi-GNSS</li>
                <li>• Wireless Networks</li>
                <li>• NRDC &amp; Startup Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
