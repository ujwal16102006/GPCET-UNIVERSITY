import Link from 'next/link';
import { imageAssets } from '@/data/imageAssets';
import { siteInfo, socialLinks } from '@/data/siteData';
import { SocialIcon } from '@/components/social/SocialIcons';

/**
 * Clean Aditya-style dark navy (#0B233B) footer with solid #000000 bottom bar.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white">
      <div className="page-wrap grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 lg:col-span-2">
          <Link href="/" className="group inline-flex items-center gap-3.5" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageAssets.branding.logoMark.src}
              alt={imageAssets.branding.logoMark.alt}
              width={84}
              height={57}
              className="block h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
            />
            <span className="h-10 w-[1.5px] bg-brand-gold/50" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                G PULLAIAH
              </span>
              <span className="mt-1 text-[11px] font-bold tracking-[0.28em] text-brand-gold sm:text-[13px]">
                UNIVERSITY
              </span>
              <span className="mt-1 text-[9.5px] font-medium tracking-[0.14em] text-slate-300">
                KURNOOL &middot; ANDHRA PRADESH
              </span>
            </span>
          </Link>
          <p className="max-w-md text-xs leading-relaxed text-slate-300">
            {siteInfo.disclosure}
          </p>
          <div className="pt-1 text-xs leading-relaxed text-slate-200 space-y-1">
            <p>{siteInfo.address}</p>
            <p>
              Phone: {siteInfo.phones.join(', ')} · Mobile: {siteInfo.mobile}
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${siteInfo.email}`} className="hover:underline">
                {siteInfo.email}
              </a>
              {' · '}
              <a href={`mailto:${siteInfo.principalEmail}`} className="hover:underline">
                {siteInfo.principalEmail}
              </a>
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-200">
            <li><Link href="/about" className="hover:text-brand-gold">About Us</Link></li>
            <li><Link href="/programs" className="hover:text-brand-gold">Programs &amp; Departments</Link></li>
            <li><Link href="/admissions" className="hover:text-brand-gold">Admissions</Link></li>
            <li><Link href="/research" className="hover:text-brand-gold">Research &amp; IDEA Lab</Link></li>
            <li><Link href="/placements" className="hover:text-brand-gold">Placements</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold">
            Campus &amp; Info
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-200">
            <li><Link href="/facilities" className="hover:text-brand-gold">Facilities &amp; Library</Link></li>
            <li><Link href="/facilities#hostel" className="hover:text-brand-gold">Hostel &amp; Transport</Link></li>
            <li><Link href="/news" className="hover:text-brand-gold">News &amp; Events</Link></li>
            <li><Link href="/contact" className="hover:text-brand-gold">Contact Us</Link></li>
            <li>
              <a
                href={siteInfo.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-gold"
              >
                Official GPCET Site ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Black bottom copyright + social circles bar */}
      <div className="bg-black text-slate-300">
        <div className="page-wrap flex flex-col items-center justify-between gap-4 py-4 text-xs sm:flex-row">
          <p>
            &copy; {year} {siteInfo.officialLegalName}, Kurnool.
          </p>
          <div className="flex items-center gap-2.5">
            {[
              { platform: 'linkedin' as const, url: socialLinks.linkedin, label: 'LinkedIn' },
              { platform: 'youtube' as const, url: socialLinks.youtube, label: 'YouTube' },
              { platform: 'instagram' as const, url: socialLinks.instagram, label: 'Instagram' },
              { platform: 'facebook' as const, url: socialLinks.facebook, label: 'Facebook' },
              { platform: 'x' as const, url: socialLinks.x, label: 'X' },
            ].map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f6f6f6] text-brand-navy transition-colors hover:bg-brand-gold hover:text-white"
              >
                <SocialIcon platform={s.platform} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
