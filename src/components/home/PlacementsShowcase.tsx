import { imageAssets } from '@/data/imageAssets';
import {
  placementHighlights,
  placementTrailblazers,
  placementTrend,
} from '@/data/siteData';

/**
 * Clean, spacious, razor-sharp HTML/CSS Placement Showcase.
 * Replaces the cramped side-by-side poster banners with crisp typography,
 * sharp native-sized student portraits, and a vector-crisp 6-year bar chart.
 */
export function PlacementsShowcase() {
  return (
    <div className="space-y-8 lg:pr-8">
      {/* 1. 4 Crisp Stat Tiles */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {placementHighlights.map((stat) => (
          <div
            key={stat.label}
            className={`inst-card border-t-[3px] p-5 sm:p-6 ${stat.accent}`}
          >
            <p className="text-2xl font-bold tracking-tight text-brand-blue sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-brand-navy">
              {stat.label}
            </p>
            <p className="mt-1 text-[11px] text-neutral-500">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 2. Trailblazers (6 crisp cards) + 6-Year Placement Trend Chart */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Our Trailblazers */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="text-lg font-semibold text-brand-navy">
              Our Trailblazers
            </h3>
            <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
              Official GPCET Highlights
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {placementTrailblazers.map((student) => (
              <div
                key={student.name}
                className="inst-card flex items-center gap-4 p-4"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden border border-neutral-200 bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={student.image.src}
                    alt={student.image.alt}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xl font-bold leading-none text-brand-blue">
                    {student.package}
                  </p>
                  <p className="mt-1.5 truncate text-sm font-semibold text-brand-navy">
                    {student.name}
                  </p>
                  <span className="mt-1.5 inline-block border border-orange-200 bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-brand-orange">
                    {student.company}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Crisp HTML/CSS 6-Year Placement Trend Bar Chart */}
        <div className="flex flex-col lg:col-span-5">
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="text-lg font-semibold text-brand-navy">
              Placement Trend
            </h3>
            <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
              2020–21 to 2025–26
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between border border-border-light/70 bg-white p-6">
            <div>
              <p className="text-4xl font-bold tracking-tight text-brand-blue">
                550+
              </p>
              <p className="mt-1 text-sm font-medium text-brand-navy">
                Placements in 2025–26
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                Steady year-on-year growth in campus placements across software, AI, and core engineering.
              </p>
            </div>

            <div className="mt-8">
              <div className="flex h-44 items-end justify-between gap-2.5 border-b-2 border-brand-navy px-1 pb-0">
                {placementTrend.map((item, idx) => {
                  const barHeight = `${Math.round(((item.pct - 55) / 35) * 100)}%`;
                  const isLatest = idx === placementTrend.length - 1;
                  return (
                    <div
                      key={item.year}
                      className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                    >
                      <span
                        className={`text-xs font-bold ${
                          isLatest ? 'text-brand-orange' : 'text-brand-navy'
                        }`}
                      >
                        {item.pct}%
                      </span>
                      <div
                        style={{ height: barHeight }}
                        className={`bar-3d w-full transition-all duration-300 group-hover:brightness-110 ${
                          isLatest
                            ? 'bg-gradient-to-t from-brand-blue to-brand-orange'
                            : idx >= 3
                            ? 'bg-gradient-to-t from-brand-navy to-brand-blue'
                            : 'bg-gradient-to-t from-brand-navy to-[#18487a]'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 px-1">
                {placementTrend.map((item) => (
                  <span
                    key={item.year}
                    className="flex-1 text-center text-[10px] font-medium text-neutral-600 sm:text-[11px]"
                  >
                    {item.year}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Crisp Recruiter Logo Strip */}
      <div className="pt-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Our Top Recruiters
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {imageAssets.recruiters.map((logo) => (
            <div
              key={logo.src}
              className="inst-card flex h-24 items-center justify-center px-5 py-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-12 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
