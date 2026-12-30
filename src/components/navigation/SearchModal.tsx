'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { departments, newsItems, navLinks } from '@/data/siteData';

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(
    () => [
      ...navLinks.map((n) => ({ title: n.label, sub: 'Page', href: n.href })),
      { title: 'Admissions', sub: 'Apply / EAPCET / ICET / PGECET', href: '/admissions' },
      ...departments.map((d) => ({ title: d.name, sub: d.degreeLabel, href: `/departments/${d.slug}` })),
      ...newsItems.map((n) => ({ title: n.title, sub: n.category, href: '/news' })),
    ],
    []
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    return items
      .filter((i) => i.title.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q))
      .slice(0, 10);
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-24"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="hero-enter w-full max-w-xl bg-white border border-border-light shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border-light px-4 py-3">
          <Search className="h-4 w-4 text-brand-blue" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, departments, news..."
            className="w-full text-sm focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            <X className="h-5 w-5 text-neutral-500 hover:text-brand-blue" />
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto divide-y divide-neutral-100">
          {matches.map((m) => (
            <li key={`${m.href}-${m.title}`}>
              <Link
                href={m.href}
                onClick={onClose}
                className="flex items-center justify-between px-4 py-3 text-sm hover:bg-surface"
              >
                <div>
                  <p className="font-medium text-brand-blue">{m.title}</p>
                  <p className="text-xs text-neutral-500">{m.sub}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-neutral-400" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
