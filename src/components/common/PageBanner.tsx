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
      <div className="page-wrap py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-300">
          <Link href="/" className="hover:text-brand-gold">Home</Link>
          {parent && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <Link href={parent.href} className="hover:text-brand-gold">{parent.label}</Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
          <span className="text-brand-gold">{breadcrumb}</span>
        </nav>
        <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {description}
        </p>
      </div>
      <div className="four-color-bar" aria-hidden="true" />
    </section>
  );
}
