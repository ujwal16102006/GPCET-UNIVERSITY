import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bus,
  Cpu,
  FlaskConical,
  Globe,
  Megaphone,
  Microscope,
  Monitor,
  Trophy,
} from 'lucide-react';
import {
  facilitiesGrid,
  researchCards,
  siteInfo,
  statsAndBadges,
  tickerAnnouncements,
} from '@/data/siteData';
import { SmoothReveal } from '@/components/common/SmoothReveal';
import { HeroCampusVideo } from '@/components/home/HeroCampusVideo';
import { ProgramsBlock, WhyBlueSection } from '@/components/home/HomeSections';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { AssociatedOrganizationsSection } from '@/components/home/AssociatedOrganizations';

/**
 * Clean flat homepage with silky scroll reveals, smooth transitions,
 * seamless blended logo header, and polished micro-interactions.
 */
export default function HomePage() {
  const tickerLoop = [...tickerAnnouncements, ...tickerAnnouncements];

  return (
    <>
      {/* 1. Compact Aditya-proportioned Hero (~445px) + 4-color bar + Announcement Ticker */}
      <div className="flex flex-col">
        {/* Split Hero Banner */}
        <section className="relative flex flex-col overflow-hidden bg-surface">
          <div className="grid lg:h-[445px] lg:grid-cols-12 lg:items-stretch xl:h-[465px]">
            {/* Left clean editorial headline panel aligned with page-wrap-wide */}
            <div className="hero-enter flex flex-col justify-center bg-surface px-5 py-7 sm:px-8 lg:col-span-5 lg:py-6 lg:pl-[max(1.5rem,calc((100vw-1170px)/2+1.5rem))] lg:pr-8">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-[2px] w-7 bg-brand-orange" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-orange">
                  Est. {siteInfo.established} &middot; Kurnool, AP
                </p>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-navy">
                {siteInfo.brandName}
              </p>
              <h1 className="mt-1.5 text-[28px] font-medium leading-[1.16] tracking-[-0.02em] text-brand-blue sm:text-[33px] lg:text-[35px] xl:text-[38px]">
                Shaping Futures.
                <span className="block text-brand-navy">
                  Empowering Minds.
                </span>
              </h1>
              <p className="mt-2.5 max-w-sm text-[11.5px] leading-[1.6] text-neutral-700 sm:text-[12px]">
                Advancing excellence in engineering, research, and management in Kurnool, Andhra Pradesh.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/programs"
                  className="btn-theme bg-brand-blue text-white hover:bg-brand-blue-dark"
                >
                  Explore Programs
                </Link>
                <Link
                  href="/admissions"
                  className="btn-theme border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  Apply Now
                </Link>
              </div>
            </div>

            {/* Right campus aerial drone video — upright 16:9 widescreen */}
            <HeroCampusVideo />
          </div>
          {/* 4-color accent bar (4px) */}
          <div className="four-color-bar shrink-0" aria-hidden="true" />
        </section>

        {/* 2. Announcement Ticker (compact ~46px bar with 5px 4-color left strip) */}
        <section
          aria-label="Announcements"
          className="flex h-[46px] shrink-0 items-stretch border-t-[3px] border-brand-ticker border-b border-b-neutral-200 bg-white"
        >
          <div className="four-color-bar-v" aria-hidden="true" />
          <div className="page-wrap-wide flex flex-1 items-center overflow-hidden">
            <div className="relative z-10 flex shrink-0 items-center bg-white pr-3">
              <Megaphone className="h-4 w-4 -rotate-12 text-brand-blue" aria-hidden="true" />
            </div>
            <div className="ticker-wrap relative flex-1 overflow-hidden border-l border-neutral-200 pl-3.5">
              <div className="ticker-track items-center gap-8">
                {tickerLoop.map((item, i) => (
                  <Link
                    key={`${item.id}-${i}`}
                    href={item.href}
                    className="whitespace-nowrap text-[12px] font-medium text-neutral-800 transition-colors hover:text-brand-blue sm:text-[12.5px]"
                  >
                    <span className="mr-1.5 font-semibold text-brand-orange">[{item.category}]</span>
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Values & Key Stats Tiles (Aditya .excel_grid layout) */}
      <section className="bg-surface py-12 md:py-16">
        <div className="page-wrap text-center">
          <SmoothReveal>
            <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.015em] text-brand-blue sm:text-[32px]">
              Built on values. Driven by excellence.
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-[12px] leading-[1.6] text-neutral-700 sm:text-[13px]">
              {siteInfo.aboutText}
            </p>
          </SmoothReveal>

          <SmoothReveal delay={100} className="mt-8 flex overflow-hidden bg-white shadow-[0_1px_4px_rgba(11,35,59,0.05)]">
            <div className="four-color-bar-v" aria-hidden="true" />
            <div className="grid flex-1 grid-cols-2 divide-x divide-y divide-neutral-100 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
              {statsAndBadges.map((s) => (
                <div
                  key={s.label}
                  className="p-4 text-center transition-colors hover:bg-surface-soft sm:px-3 sm:py-5"
                >
                  <p className="text-[21px] font-bold leading-tight text-brand-blue sm:text-[23px]">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-navy">
                    {s.label}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-snug text-neutral-500">{s.sub}</p>
                </div>
              ))}
            </div>
          </SmoothReveal>
        </div>
      </section>

      {/* 3b. Our Associated Organizations (from gpcet.ac.in) */}
      <SmoothReveal>
        <AssociatedOrganizationsSection />
      </SmoothReveal>

      {/* 4. Dark Programs Explorer Container */}
      <SmoothReveal>
        <ProgramsBlock />
      </SmoothReveal>

      {/* 5. Full-Bleed Blue "Why G Pullaiah?" Tabbed Section */}
      <SmoothReveal>
        <WhyBlueSection />
      </SmoothReveal>

      {/* 6. Testimonials (Staggered 3-member stories with University logo motif) */}
      <SmoothReveal>
        <TestimonialsSection />
      </SmoothReveal>

      {/* 7. Research & Innovation — clean architectural cards + Aditya gold-divider strip */}
      <section className="bg-surface py-12 md:py-14">
        <div className="page-wrap">
          <SmoothReveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brand-orange">
              Research &amp; Innovation
            </p>
            <h2 className="mt-1 text-[25px] font-medium leading-[1.2] tracking-[-0.015em] text-brand-blue sm:text-[30px]">
              Built for Discovery &amp; Impact
            </h2>
          </SmoothReveal>

          <SmoothReveal delay={80} className="mt-6 grid gap-5 md:grid-cols-3">
            {researchCards.map((card, i) => {
              const Icon = i === 0 ? FlaskConical : i === 1 ? Cpu : Microscope;
              return (
                <Link
                  key={card.id}
                  href="/research"
                  className="inst-card group flex flex-col justify-between overflow-hidden"
                >
                  <div className="tri-bar" aria-hidden="true" />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex h-9 w-9 items-center justify-center bg-surface text-brand-blue transition-colors duration-200 group-hover:bg-brand-blue group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="mt-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
                        {card.tag}
                      </p>
                      <h3 className="mt-1 text-[15px] font-medium leading-snug text-brand-navy transition-colors group-hover:text-brand-blue">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[11.5px] leading-[1.58] text-neutral-600">{card.sub}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wider text-brand-blue">
                      Learn More <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </SmoothReveal>

          {/* Compact Aditya-style .turnidea strip */}
          <SmoothReveal delay={120} className="mt-7 flex flex-col gap-3 border-t border-neutral-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
              <p className="shrink-0 text-[12px] font-semibold leading-snug text-brand-gold sm:w-32">
                Turning ideas into innovation
              </p>
              <div className="border-brand-gold sm:border-l sm:pl-5">
                <p className="text-[11.5px] leading-relaxed text-neutral-700">
                  15 Proposed Ph.D. Areas (180 Overall Intake) &middot; 4 Academic Schools &middot; Interdisciplinary research across engineering, computing, sciences &amp; management.
                </p>
              </div>
            </div>
            <Link
              href="/research"
              className="btn-theme group shrink-0 self-start bg-brand-blue text-white hover:bg-brand-blue-dark sm:self-center"
            >
              <span>Explore Research</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </SmoothReveal>
        </div>
      </section>

      {/* 8. Campus Facilities Grid — clean Aditya architectural tiles */}
      <section className="bg-white py-12 md:py-14">
        <div className="page-wrap grid items-center gap-8 lg:grid-cols-12">
          <SmoothReveal className="space-y-3 lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brand-orange">
              Campus Infrastructure
            </p>
            <h2 className="text-[25px] font-medium leading-[1.2] tracking-[-0.015em] text-brand-blue sm:text-[29px]">
              Facilities &amp; Campus Life
            </h2>
            <p className="text-[12px] leading-[1.6] text-neutral-700">
              Modern smart classrooms, central &amp; digital libraries, core engineering labs, hostel, campus transport, sports grounds, and cafeteria across 15.68 acres.
            </p>
            <div className="pt-1">
              <Link
                href="/facilities"
                className="btn-theme group bg-brand-blue text-white hover:bg-brand-blue-dark"
              >
                <span>Explore Facilities</span>
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </SmoothReveal>

          <SmoothReveal delay={100} className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:col-span-8">
            {facilitiesGrid.map((f, i) => {
              const Icon = [Monitor, BookOpen, Globe, Cpu, Bus, Trophy][i] ?? Monitor;
              return (
                <Link
                  key={f.id}
                  href="/facilities"
                  className="inst-card group overflow-hidden"
                >
                  <div className="tri-bar" aria-hidden="true" />
                  <div className="p-4">
                    <div className="flex h-8 w-8 items-center justify-center bg-surface text-brand-blue transition-colors duration-200 group-hover:bg-brand-blue group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-[12.5px] font-semibold leading-snug text-brand-navy transition-colors group-hover:text-brand-blue">
                      {f.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[1.5] text-neutral-600">{f.sub}</p>
                  </div>
                </Link>
              );
            })}
          </SmoothReveal>
        </div>
      </section>
    </>
  );
}
