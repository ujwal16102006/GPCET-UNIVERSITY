import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-surface py-20">
      <div className="page-wrap text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">404</p>
        <h1 className="mt-2 text-4xl font-medium text-brand-blue">Page Not Found</h1>
        <p className="mt-3 text-sm text-neutral-600">
          Return to the homepage or explore our programs.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block bg-brand-blue px-6 py-3 text-sm font-medium text-white hover:bg-brand-blue-dark"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
