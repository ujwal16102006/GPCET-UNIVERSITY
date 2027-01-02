import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-surface py-16">
      <div className="page-wrap text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-orange">404</p>
        <h1 className="mt-1.5 text-[28px] font-medium text-brand-blue sm:text-[32px]">Page Not Found</h1>
        <p className="mt-2 text-[12px] text-neutral-600">
          Return to the homepage or explore our programs.
        </p>
        <Link
          href="/"
          className="btn-theme mt-5 bg-brand-blue text-white hover:bg-brand-blue-dark"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
