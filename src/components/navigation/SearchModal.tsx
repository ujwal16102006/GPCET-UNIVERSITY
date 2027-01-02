'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { navLinks, programCatalog } from '@/data/siteData';

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(
    () => [
      ...navLinks.map((n) => ({ title: n.label, sub: 'Page', href: n.href })),
      { title: 'Admissions', sub: 'Apply / EAPCET / ICET / PGECET', href: '/admissions' },
      ...programCatalog.map((p) => ({
        title: p.title,
        sub: `${p.degreeName} · ${p.duration}`,
        href: `/programs?level=${p.level}&q=${encodeURIComponent(p.title.split(' - ')[1] ?? p.title)}`,
      })),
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
        className="hero-enter w-full max-w-lg bg-white border border-border-light shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tri-bar" aria-hidden="true" />
        <div className="flex items-center gap-2.5 border-b border-border-light px-3.5 py-2.5">
          <Search className="h-3.5 w-3.5 text-brand-blue" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, departments..."
            className="w-full text-[12.5px] focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            <X className="h-4 w-4 text-neutral-500 hover:text-brand-blue" />
          </button>
        </div>
        <ul className="max-h-72 overflow-y-auto divide-y divide-neutral-100">
          {matches.map((m) => (
            <li key={`${m.href}-${m.title}`}>
              <Link
                href={m.href}
                onClick={onClose}
                className="flex items-center justify-between px-3.5 py-2.5 text-[12px] hover:bg-surface"
              >
                <div>
                  <p className="font-medium text-brand-blue">{m.title}</p>
                  <p className="text-[10.5px] text-neutral-500">{m.sub}</p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
