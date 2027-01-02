'use client';

import { Suspense, useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import {
  programCatalog,
  schools,
  type AcademicProgram,
  type ProgramLevel,
  type SchoolId,
} from '@/data/siteData';
import { PageBanner } from '@/components/common/PageBanner';

const levelTabs: { key: 'ALL' | ProgramLevel; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'UG', label: 'UG\nPrograms' },
  { key: 'PG', label: 'PG\nPrograms' },
  { key: 'PhD', label: 'Ph.D\nPrograms' },
];

function ProgramsExplorer() {
  const searchParams = useSearchParams();
  const initialLevel = (searchParams.get('level') as 'ALL' | ProgramLevel) || 'ALL';
  const initialSchool = (searchParams.get('school') as 'ALL' | SchoolId) || 'ALL';
  const initialQ = searchParams.get('q') || '';

  const [level, setLevel] = useState<'ALL' | ProgramLevel>(
    ['ALL', 'UG', 'PG', 'PhD'].includes(initialLevel) ? initialLevel : 'ALL'
  );
  const [school, setSchool] = useState<'ALL' | SchoolId>(
    ['ALL', 'engineering', 'computing', 'business', 'sciences'].includes(initialSchool)
      ? initialSchool
      : 'ALL'
  );
  const [query, setQuery] = useState(initialQ);
  const [selected, setSelected] = useState<AcademicProgram | null>(null);

  useEffect(() => {
    const lvl = searchParams.get('level') as 'ALL' | ProgramLevel | null;
    const sch = searchParams.get('school') as 'ALL' | SchoolId | null;
    const q = searchParams.get('q');
    if (lvl && ['ALL', 'UG', 'PG', 'PhD'].includes(lvl)) setLevel(lvl);
    if (sch && ['ALL', 'engineering', 'computing', 'business', 'sciences'].includes(sch)) setSchool(sch);
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programCatalog.filter((p) => {
      if (level !== 'ALL' && p.level !== level) return false;
      if (school !== 'ALL' && p.school !== school) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.degreeName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [level, school, query]);

  const totalSeats = useMemo(
    () => filtered.reduce((sum, p) => sum + (p.intake ?? 0), 0),
    [filtered]
  );
  const phdCount = useMemo(
    () => filtered.filter((p) => p.level === 'PhD').length,
    [filtered]
  );
  const isUnfilteredAllPhd = phdCount === 15 && filtered.length === programCatalog.length;
  const isOnlyAllPhd = phdCount === 15 && filtered.length === 15;

  const selectedSchoolObj = selected ? schools.find((s) => s.id === selected.school) : null;

  return (
    <>
      <PageBanner
        title="Programs & Schools"
        description="Explore 51 academic programmes for 2027–28 (3,294 total intake): UG (20 courses · 2,700 seats), PG (16 courses · 414 seats), and Ph.D. (15 areas · 180 overall seats)."
        breadcrumb="Programs"
      />

      {/* Full-width Navy Horizontal Tab Bar matching Aditya University */}
      <nav aria-label="Programme Levels" className="w-full bg-brand-navy">
        <div className="page-wrap flex overflow-x-auto">
          {levelTabs.map((t) => {
            const active = level === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setLevel(t.key)}
                className={`relative shrink-0 whitespace-pre-line px-5 py-3 text-left text-[12px] font-medium leading-tight transition-colors sm:px-7 sm:py-3.5 ${
                  active
                    ? 'bg-brand-blue text-white'
                    : 'text-slate-100 hover:bg-white/5 hover:text-white'
                }`}
              >
                {t.label}
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-gold"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main two-column Schools sidebar + 2-column 3-stripe white cards */}
      <section className="bg-surface py-10 md:py-12">
        <div className="page-wrap grid gap-8 lg:grid-cols-12">
          {/* Left Schools Sidebar */}
          <aside className="lg:col-span-3">
            <h2 className="text-[18px] font-medium text-brand-navy sm:text-[20px]">Schools</h2>

            <ul className="mt-4 divide-y divide-neutral-200 border-t border-b border-neutral-200 text-[12px]">
              <li>
                <button
                  type="button"
                  onClick={() => setSchool('ALL')}
                  className={`flex w-full items-center justify-between py-2.5 text-left transition-colors ${
                    school === 'ALL'
                      ? 'font-semibold text-brand-blue'
                      : 'text-neutral-700 hover:text-brand-blue'
                  }`}
                >
                  <span>All Schools</span>
                  <ChevronRight className="h-3.5 w-3.5 text-brand-blue" />
                </button>
              </li>
              {schools.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setSchool(s.id)}
                    className={`flex w-full items-center justify-between py-2.5 text-left transition-colors ${
                      school === s.id
                        ? 'font-semibold text-brand-blue'
                        : 'text-neutral-700 hover:text-brand-blue'
                    }`}
                  >
                    <span>{s.name}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Search filter */}
            <div className="mt-5 flex h-[34px] items-center border border-border-light bg-white focus-within:border-brand-blue">
              <input
                type="search"
                aria-label="Filter programmes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses..."
                className="h-full w-full px-3 text-[11.5px] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="px-2 text-neutral-400 hover:text-brand-navy"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="px-2.5 text-brand-blue">
                  <Search className="h-3.5 w-3.5" />
                </span>
              )}
            </div>

            {/* Clean summary count */}
            <div className="mt-4 border-l-2 border-brand-gold bg-white p-3 text-[11px] text-neutral-600">
              <p className="font-semibold text-brand-navy">
                Showing {filtered.length} {filtered.length === 1 ? 'programme' : 'programmes'}
              </p>
              <p className="mt-0.5">
                {filtered.length === 0
                  ? 'No programmes match current filters'
                  : isUnfilteredAllPhd
                  ? `${(totalSeats + 180).toLocaleString()} total intake seats (incl. 180 Ph.D. overall)`
                  : isOnlyAllPhd
                  ? '180 overall University intake seats (3 Years)'
                  : totalSeats > 0 && phdCount > 0
                  ? `${totalSeats.toLocaleString()} UG/PG seats · Ph.D. shares 180 overall pool`
                  : totalSeats > 0
                  ? `${totalSeats.toLocaleString()} total intake seats`
                  : 'Shares 180 overall Ph.D. University intake (3 Years)'}
              </p>
              {(school !== 'ALL' || level !== 'ALL' || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setLevel('ALL');
                    setSchool('ALL');
                    setQuery('');
                  }}
                  className="mt-1.5 font-semibold text-brand-blue hover:text-brand-orange"
                >
                  Reset filters
                </button>
              )}
            </div>
          </aside>

          {/* Right 2-column White Cards Grid with 3-color top stripe */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="border border-border-light bg-white p-8 text-center">
                <p className="text-[14px] font-medium text-brand-navy">No matching programmes found.</p>
                <p className="mt-1 text-[12px] text-neutral-500">
                  Try clearing your search term or selecting All Schools.
                </p>
              </div>
            ) : (
              <div
                key={`${level}-${school}-${query}`}
                className="gpu-tab-panel grid gap-4 sm:grid-cols-2"
              >
                {filtered.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p)}
                    className="group flex h-full flex-col justify-between bg-white text-left shadow-[0_1px_3px_rgba(11,35,59,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(11,35,59,0.08)]"
                  >
                    {/* Signature 3-color top accent stripe: navy | orange | gold */}
                    <div className="tri-bar shrink-0" aria-hidden="true" />
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <h3 className="text-[13.5px] font-medium leading-snug text-brand-blue transition-colors group-hover:text-brand-navy">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-[11px] font-semibold text-neutral-900">
                          {p.degreeName}
                        </p>
                        <p className="mt-1 text-[11px] text-neutral-500">
                          {p.duration}
                          {' · '}
                          {p.intake !== null
                            ? `${p.intake} Seats`
                            : p.status ?? 'Proposed'}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="inline-flex h-7 w-7 items-center justify-center border border-neutral-200 text-neutral-500 transition-colors group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                          <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
                          {p.level === 'PhD' ? 'Ph.D.' : p.level}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Course Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="hero-enter w-full max-w-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tri-bar" />
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-brand-orange">
                    {selectedSchoolObj?.name} &middot; {selected.category}
                  </p>
                  <h2 className="mt-1 text-[18px] font-semibold text-brand-blue">
                    {selected.title}
                  </h2>
                  <p className="mt-0.5 text-[12px] text-neutral-700">{selected.degreeName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close details"
                  className="p-1 text-neutral-500 hover:text-brand-navy"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <dl className="mt-4 divide-y divide-neutral-200 border-t border-b border-neutral-200 text-[12px]">
                <div className="flex justify-between py-2">
                  <dt className="text-neutral-500">Level</dt>
                  <dd className="font-medium text-brand-navy">
                    {selected.level === 'UG'
                      ? 'Undergraduate (UG)'
                      : selected.level === 'PG'
                      ? 'Postgraduate (PG)'
                      : 'Doctoral (Ph.D.)'}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-neutral-500">Duration</dt>
                  <dd className="font-medium text-brand-navy">{selected.duration}</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-neutral-500">Intake / Status</dt>
                  <dd className="font-medium text-brand-navy">
                    {selected.intake !== null
                      ? `${selected.intake} Seats`
                      : `${selected.status ?? 'Proposed Specialisation'} (180 overall University intake)`}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-neutral-500">Admission Pathway</dt>
                  <dd className="font-medium text-right text-brand-navy">{selected.exam}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/admissions"
                  onClick={() => setSelected(null)}
                  className="btn-theme bg-brand-blue text-white hover:bg-brand-blue-dark"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/departments/${selected.school}`}
                  onClick={() => setSelected(null)}
                  className="btn-theme border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  <span>View School Programmes</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function ProgramsPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-surface" />}>
      <ProgramsExplorer />
    </Suspense>
  );
}
