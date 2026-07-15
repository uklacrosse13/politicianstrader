export function EmptyState({
  title = "No results found",
  detail = "Try adjusting your search or filters.",
}: {
  title?: string;
  detail?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-sm border border-dashed border-paper-line bg-paper-muted px-6 py-14 text-center">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden className="text-ink-faint">
        <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M20.5 20.5 27 27" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <p className="mt-4 font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-ink-muted">{detail}</p>
    </div>
  );
}

export function LoadingState({ label = "Loading data…" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-sm border border-paper-line bg-white px-6 py-14 text-center">
      <span
        className="h-6 w-6 animate-spin rounded-full border-2 border-paper-line border-t-gold"
        aria-hidden
      />
      <p className="text-sm text-ink-muted">{label}</p>
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  detail = "The data could not be loaded. Please try again.",
}: {
  title?: string;
  detail?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-sm border border-sale/30 bg-sale/5 px-6 py-14 text-center">
      <p className="font-display text-lg font-semibold text-sale">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-ink-muted">{detail}</p>
    </div>
  );
}
