import { associatedOrganizations } from '@/data/siteData';

/**
 * Full-color auto-scrolling logo strip:
 * "Our Associated Organizations" on a crisp white band.
 */
export function AssociatedOrganizationsSection() {
  const loop = [...associatedOrganizations, ...associatedOrganizations];

  return (
    <section aria-label="Our Associated Organizations" className="bg-white py-8 md:py-10">
      <div className="page-wrap-wide">
        <div className="bg-brand-navy py-2 text-center shadow-[0_6px_12px_-6px_rgba(11,35,59,0.45)]">
          <h2 className="text-[16px] font-bold tracking-[0.01em] text-white sm:text-[18px]">
            Our Associated Organizations
          </h2>
        </div>

        <div className="ticker-wrap mt-6 overflow-hidden py-2">
          <div className="ticker-track items-center gap-10 sm:gap-14" style={{ animationDuration: '30s' }}>
            {loop.map((org, idx) => (
              <div
                key={`${org.name}-${idx}`}
                className="flex h-[68px] w-[124px] shrink-0 items-center justify-center sm:h-[78px] sm:w-[144px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={org.src}
                  alt={org.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
