import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function PageBanner({
  title,
  description,
  breadcrumb,
  parent,
}: {
  title: string;
  description: string;
  breadcrumb: string;
  parent?: { label: string; href: string };
}) {
  return (
    <section className="bg-brand-navy text-white">
      <div className="page-wrap py-8 md:py-11">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-[11px] text-slate-300">
          <Link href="/" className="hover:text-brand-gold">Home</Link>
          {parent && (
            <>
              <ChevronRight className="h-3 w-3 text-slate-500" />
              <Link href={parent.href} className="hover:text-brand-gold">{parent.label}</Link>
            </>
          )}
          <ChevronRight className="h-3 w-3 text-slate-500" />
          <span className="text-brand-gold">{breadcrumb}</span>
        </nav>
        <h1 className="text-[26px] font-medium leading-[1.2] tracking-[-0.015em] text-white sm:text-[31px]">
          {title}
        </h1>
        <p className="mt-2 max-w-xl text-[12px] leading-[1.6] text-slate-200 sm:text-[12.5px]">
          {description}
        </p>
      </div>
      <div className="four-color-bar" aria-hidden="true" />
    </section>
  );
}
