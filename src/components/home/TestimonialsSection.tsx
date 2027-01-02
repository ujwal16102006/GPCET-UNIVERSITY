import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { studentTestimonials } from '@/data/siteData';
import { BrandImage } from '@/components/common/BrandImage';
import { BrandWaveEmblem } from '@/components/common/BrandWaveEmblem';

/**
 * Editorial staggered 3-card Testimonials section styled after Aditya University,
 * using a crisp vector SVG version of G Pullaiah University's wave logo emblem
 * (zero raster blur at any size).
 */
export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-16">
      <div className="page-wrap relative z-[1]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left editorial heading block + wave emblem neatly filling lower white space */}
          <div className="flex flex-col lg:col-span-4 lg:pt-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-700">Testimonials</p>
              <h2 className="mt-2.5 text-[25px] font-medium leading-[1.16] tracking-[-0.015em] text-brand-blue sm:text-[28px] lg:text-[30px]">
                Stories that
                <span className="block">reflect</span>
                <span className="block">excellence</span>
              </h2>
              <Link
                href="/placements"
                className="group mt-5 inline-flex items-center gap-1.5 border-b border-brand-gold pb-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                <span>Career &amp; Placement Cell</span>
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Full circular G Pullaiah University wave emblem placed below Career & Placement Cell */}
            <div className="mt-10 hidden items-center justify-center lg:flex lg:flex-1 lg:justify-end lg:pr-4" aria-hidden="true">
              <div className="relative flex h-[220px] w-[220px] items-center justify-center rounded-full border-[7px] border-brand-gold/25 bg-white p-3 shadow-[0_10px_28px_rgba(11,35,59,0.06)] xl:h-[245px] xl:w-[245px]">
                <BrandWaveEmblem className="h-full w-full" idSuffix="hero-left" />
                <span className="absolute -right-3.5 top-[22%] h-3.5 w-3.5 rounded-full bg-brand-gold" />
                <span className="absolute -right-6 top-[52%] h-4 w-4 rounded-full bg-brand-blue" />
                <span className="absolute -right-2 bottom-[16%] h-3 w-3 rounded-full bg-brand-orange" />
              </div>
            </div>
          </div>

          {/* Right staggered 3-card layout (2 on top, 1 aligned under right card) */}
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {studentTestimonials.map((item, idx) => (
              <article
                key={item.id}
                className={`relative flex flex-col items-center ${
                  idx === 2 ? 'sm:col-start-2' : ''
                }`}
              >
                {/* Gold double-quote mark above portrait */}
                <span
                  aria-hidden="true"
                  className="mb-1.5 select-none font-serif text-[46px] font-bold leading-none text-brand-gold"
                >
                  &ldquo;
                </span>

                {/* Circular headshot + razor-sharp faint vector wave halo behind it */}
                <div className="relative z-[2] flex h-[120px] w-[120px] items-center justify-center sm:h-[132px] sm:w-[132px]">
                  <BrandWaveEmblem
                    className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-[0.14]"
                    idSuffix={`card-${idx}`}
                  />
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#8e9094] ring-[3px] ring-white shadow-sm">
                    <BrandImage
                      asset={item.image}
                      fill
                      sizes="132px"
                      imgClassName="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Soft off-white quote panel tucked under the circular portrait */}
                <div className="-mt-[66px] flex w-full flex-1 flex-col bg-[#fafafa] px-5 pb-6 pt-[82px] shadow-[0_2px_10px_rgba(11,35,59,0.03)] transition-shadow duration-300 hover:shadow-[0_10px_22px_rgba(11,35,59,0.07)]">
                  <p className="text-[11.5px] leading-[1.64] text-neutral-800">
                    {item.quote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
