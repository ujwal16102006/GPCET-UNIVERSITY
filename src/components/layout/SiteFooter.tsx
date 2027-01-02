import Link from 'next/link';
import { imageAssets } from '@/data/imageAssets';
import { siteInfo } from '@/data/siteData';

/**
 * Clean Aditya-style dark navy (#0B233B) footer with solid #000000 bottom bar.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <div className="page-wrap grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 lg:col-span-2">
          <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageAssets.branding.logoMark.src}
              alt={imageAssets.branding.logoMark.alt}
              width={60}
              height={41}
              className="block h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
            />
            <span className="h-8 w-[1px] bg-brand-gold/55" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="text-[16px] font-bold tracking-[-0.02em] text-white sm:text-[18px]">
                G PULLAIAH
              </span>
              <span className="mt-0.5 text-[9px] font-semibold tracking-[0.26em] text-brand-gold sm:text-[9.5px]">
                UNIVERSITY
              </span>
              <span className="mt-0.5 text-[8.5px] font-medium tracking-[0.14em] text-slate-300">
                KURNOOL &middot; ANDHRA PRADESH
              </span>
            </span>
          </Link>
          <p className="max-w-sm text-[11px] leading-[1.55] text-slate-300">
            {siteInfo.disclosure}
          </p>
        </div>

        <div>
          <h3 className="text-[11.5px] font-semibold tracking-[0.06em] text-white">
            Quick Links
          </h3>
          <span className="mt-2 block h-[1.5px] w-8 bg-brand-gold" aria-hidden="true" />
          <ul className="mt-3.5 space-y-1.5 text-[11.5px] text-slate-200">
            <li><Link href="/about" className="transition-colors hover:text-brand-gold">About Us</Link></li>
            <li><Link href="/programs" className="transition-colors hover:text-brand-gold">Programs &amp; Departments</Link></li>
            <li><Link href="/admissions" className="transition-colors hover:text-brand-gold">Admissions</Link></li>
            <li><Link href="/research" className="transition-colors hover:text-brand-gold">Research &amp; IDEA Lab</Link></li>
            <li><Link href="/placements" className="transition-colors hover:text-brand-gold">Placements</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11.5px] font-semibold tracking-[0.06em] text-white">
            Campus &amp; Info
          </h3>
          <span className="mt-2 block h-[1.5px] w-8 bg-brand-gold" aria-hidden="true" />
          <ul className="mt-3.5 space-y-1.5 text-[11.5px] text-slate-200">
            <li><Link href="/facilities" className="transition-colors hover:text-brand-gold">Facilities &amp; Library</Link></li>
            <li><Link href="/facilities#hostel" className="transition-colors hover:text-brand-gold">Hostel &amp; Transport</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-brand-gold">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      {/* Black bottom copyright bar */}
      <div className="bg-black text-slate-300">
        <div className="page-wrap flex items-center justify-center py-3.5 text-center text-[10.5px] sm:justify-start sm:text-left">
          <p>
            &copy; {year} {siteInfo.officialLegalName}, Kurnool. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
