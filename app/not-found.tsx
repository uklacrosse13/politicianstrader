import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-wide text-gold-dark">Error 404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-navy">Record not found</h1>
      <p className="mt-3 text-sm text-ink-muted">
        We couldn't find a politician, committee, or affiliation at this address. It may have
        been renamed or removed from the demonstration dataset.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-sm bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light"
      >
        Return home
      </Link>
    </div>
  );
}
