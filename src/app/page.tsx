import Link from 'next/link';
import { ArrowRight, Megaphone } from 'lucide-react';
import { imageAssets } from '@/data/imageAssets';
import {
  facilitiesGrid,
  newsItems,
  researchCards,
  siteInfo,
  statsAndBadges,
} from '@/data/siteData';
import { BrandImage } from '@/components/common/BrandImage';
import { SmoothReveal } from '@/components/common/SmoothReveal';
import { ProgramsBlock, WhyBlueSection } from '@/components/home/HomeSections';
import { PlacementsShowcase } from '@/components/home/PlacementsShowcase';

/**
 * Clean flat homepage with silky scroll reveals, smooth transitions,
 * seamless blended logo header, and polished micro-interactions.
 */
export default function HomePage() {
  const tickerLoop = [...newsItems, ...newsItems];

  return (
    <>
      {/* 1. Full-Viewport Opening Wrapper (Navbar + Hero + 4-color bar + Announcement Ticker all visible without scrolling) */}
      <div className="flex flex-col lg:h-[calc(100svh-103px)] lg:min-h-[500px] lg:max-h-[660px]">
      {/* Split Hero Banner */}
      <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
        <div className="grid min-h-0 flex-1 lg:grid-cols-12 lg:items-stretch">
          {/* Left clean bold institutional headline panel */}
          <div className="hero-enter flex flex-col justify-center bg-white px-6 py-8 sm:px-10 lg:col-span-5 lg:py-8 xl:pl-16 xl:pr-8">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-[3px] w-9 bg-brand-orange" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">
                Est. {siteInfo.established} &middot; Kurnool, AP
              </p>
            </div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand-navy sm:text-base">
              {siteInfo.brandName}
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-brand-blue sm:text-[2.6rem] xl:text-[3.1rem]">
              Shaping Futures.
              <span className="mt-1 block text-brand-navy">
                Empowering Minds.
              </span>
            </h1>
            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
              Rooted in{' '}
              <span className="font-semibold text-brand-navy">
                {siteInfo.officialLegalName}
              </span>{' '}
              — advancing excellence in engineering, research, and management.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] font-semibold text-brand-blue">
              <span>NAAC &lsquo;A&rsquo; Grade (3.03)</span>
              <span className="text-brand-gold" aria-hidden="true">&bull;</span>
              <span>AICTE Approved</span>
              <span className="text-brand-gold" aria-hidden="true">&bull;</span>
              <span>Autonomous Since 2018</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/programs"
                className="btn-smooth bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:bg-brand-blue-dark"
              >
                Explore Programs
              </Link>
              <Link
                href="/admissions"
                className="btn-smooth border-2 border-brand-blue px-6 py-2.5 text-sm font-semibold text-brand-blue hover:bg-brand-blue hover:text-white"
              >
                Apply Now
              </Link>
            </div>
          </div>

          {/* Right campus photo — matched to reference framing, lawn flush on 4-color bar */}
          <div className="relative aspect-[1600/1187] w-full overflow-hidden bg-white lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-0">
            <BrandImage
              asset={imageAssets.hero.campus2}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              imgClassName="object-cover object-bottom 2xl:object-contain"
            />
          </div>
        </div>
        {/* 4-color accent bar */}
        <div className="four-color-bar shrink-0" aria-hidden="true" />
      </section>

      {/* 2. Announcement Ticker (immediately visible at bottom of hero viewport) */}
      <section
        aria-label="Announcements"
        className="shrink-0 border-t-[3px] border-brand-ticker border-b border-b-neutral-200 bg-white"
      >
        <div className="page-wrap flex items-center overflow-hidden py-3">
          <div className="relative z-10 flex shrink-0 items-center bg-white pr-4">
            <Megaphone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
          </div>
          <div className="ticker-wrap relative flex-1 overflow-hidden border-l border-neutral-200 pl-4">
            <div className="ticker-track items-center gap-10">
              {tickerLoop.map((item, i) => (
                <Link
                  key={`${item.id}-${i}`}
                  href="/news"
                  className="whitespace-nowrap text-xs font-medium text-neutral-800 transition-colors hover:text-brand-blue sm:text-sm"
                >
                  <span className="mr-2 font-semibold text-brand-orange">[{item.category}]</span>
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* 3. Values & Key Stats / Accreditation Tiles */}
      <section className="bg-surface py-14 md:py-20">
        <div className="page-wrap text-center">
          <SmoothReveal>
            <h2 className="text-3xl font-medium tracking-tight text-brand-blue sm:text-4xl">
              Built on values. Driven by excellence.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">
              {siteInfo.aboutText}
            </p>
          </SmoothReveal>

          <SmoothReveal delay={100} className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {statsAndBadges.map((s) => (
              <div
                key={s.label}
                className="inst-card border-t-[3px] border-t-brand-blue p-6 text-center hover:border-t-brand-orange"
              >
                <p className="text-2xl font-bold text-brand-blue sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-brand-navy">
                  {s.label}
                </p>
                <p className="mt-1 text-[11px] text-neutral-500">{s.sub}</p>
              </div>
            ))}
          </SmoothReveal>
        </div>
      </section>

      {/* 4. Dark Programs Explorer Container */}
      <SmoothReveal>
        <ProgramsBlock />
      </SmoothReveal>

      {/* 5. Full-Bleed Blue "Why G Pullaiah?" Tabbed Section */}
      <SmoothReveal>
        <WhyBlueSection />
      </SmoothReveal>

      {/* 6. Placements & Recruiters */}
      <section className="bg-surface py-14 md:py-20">
        <div className="page-wrap">
          <SmoothReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-brand-blue sm:text-4xl">
                Placements
              </h2>
              <p className="mt-2 max-w-xl text-sm text-neutral-700">
                Official placement highlights and top recruiters from the Career &amp; Employability Center (CEC / PAT).
              </p>
            </div>
            <Link
              href="/placements"
              className="btn-smooth group inline-flex self-start items-center gap-2 bg-brand-blue px-6 py-3 text-sm font-medium text-white hover:bg-brand-blue-dark"
            >
              <span>View Placements</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </SmoothReveal>

          <SmoothReveal delay={80} className="mt-8">
            <PlacementsShowcase />
          </SmoothReveal>
        </div>
      </section>

      {/* 7. Research & Innovation (White band) */}
      <section className="bg-white py-14 md:py-20">
        <div className="page-wrap">
          <SmoothReveal>
            <h2 className="text-3xl font-medium tracking-tight text-brand-blue sm:text-4xl">
              Research &amp; Innovation
            </h2>
          </SmoothReveal>

          <SmoothReveal delay={80} className="mt-8 grid gap-6 md:grid-cols-3">
            {researchCards.map((card) => (
              <Link
                key={card.title}
                href="/research"
                className="inst-card group block overflow-hidden"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-brand-navy">
                  <BrandImage
                    asset={card.image}
                    fill
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-brand-navy transition-colors group-hover:text-brand-blue">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600">{card.sub}</p>
                </div>
              </Link>
            ))}
          </SmoothReveal>

          <SmoothReveal delay={120} className="mt-10 flex flex-col justify-between gap-4 border-t border-neutral-200 pt-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold">
                650+ Publications · 15 Patents · 1300+ Citations
              </p>
              <p className="mt-1 text-sm text-neutral-700">
                Multidisciplinary research supported by AICTE IDEA Lab, MODROBS, and ISRO SAC collaboration.
              </p>
            </div>
            <Link
              href="/research"
              className="btn-smooth group inline-flex shrink-0 self-start items-center gap-2 bg-brand-blue px-6 py-3 text-sm font-medium text-white hover:bg-brand-blue-dark"
            >
              <span>Explore Research</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </SmoothReveal>
        </div>
      </section>

      {/* 8. Campus Facilities Grid */}
      <section className="bg-surface py-14 md:py-20">
        <div className="page-wrap grid items-center gap-10 lg:grid-cols-12">
          <SmoothReveal className="space-y-4 lg:col-span-4">
            <h2 className="text-3xl font-medium leading-tight tracking-tight text-brand-blue sm:text-4xl">
              Facilities &amp; Campus Life
            </h2>
            <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
              Smart classrooms, central &amp; digital libraries, core engineering labs, girls&rsquo; hostel, Kurnool bus fleet, sports grounds, and cafeteria across 10.17 acres.
            </p>
            <Link
              href="/facilities"
              className="btn-smooth group inline-flex items-center gap-2 bg-brand-blue px-6 py-3 text-sm font-medium text-white hover:bg-brand-blue-dark"
            >
              <span>Explore Facilities</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </SmoothReveal>

          <SmoothReveal delay={100} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8">
            {facilitiesGrid.map((f) => (
              <Link
                key={f.title}
                href="/facilities"
                className="group relative block aspect-[4/3] overflow-hidden border border-border-light bg-brand-navy shadow-xs transition-shadow duration-300 hover:shadow-lg"
              >
                <BrandImage
                  asset={f.image}
                  fill
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 transition-all duration-300 group-hover:pb-4">
                  <p className="text-xs font-medium text-white sm:text-sm">{f.title}</p>
                </div>
              </Link>
            ))}
          </SmoothReveal>
        </div>
      </section>

      {/* 9. News & Happenings Mosaic */}
      <section className="bg-brand-navy py-14 text-white md:py-20">
        <div className="page-wrap">
          <SmoothReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand-gold">
                Happenings
              </p>
              <h2 className="mt-1 text-3xl font-medium tracking-tight text-white sm:text-4xl">
                News, Events &amp; Updates
              </h2>
            </div>
            <Link
              href="/news"
              className="btn-smooth group inline-flex self-start items-center gap-2 border border-white/30 px-5 py-2.5 text-sm font-medium text-white hover:border-brand-gold hover:text-brand-gold"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </SmoothReveal>

          <SmoothReveal delay={100} className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item) => {
              if (item.tone === 'photo' && item.image) {
                return (
                  <Link
                    key={item.id}
                    href="/news"
                    className="group relative min-h-[260px] overflow-hidden bg-black"
                  >
                    <BrandImage
                      asset={item.image}
                      fill
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-300 group-hover:-translate-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                        {item.category} · {item.date}
                      </p>
                      <h3 className="mt-1.5 text-lg font-medium leading-snug text-white">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                );
              }

              const bg = item.tone === 'orange' ? 'bg-brand-orange' : 'bg-brand-blue';
              return (
                <Link
                  key={item.id}
                  href="/news"
                  className={`group flex min-h-[260px] flex-col justify-between p-7 text-white transition-transform duration-300 ease-out hover:-translate-y-1 ${bg}`}
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="mt-3 text-xl font-medium leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/90">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                    Read More <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </SmoothReveal>
        </div>
      </section>
    </>
  );
}
