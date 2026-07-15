export default function ChartContainer({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
      <h3 className="font-display text-base font-semibold text-navy">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-ink-muted">{subtitle}</p>}
      <div className="mt-4 h-64">{children}</div>
    </div>
  );
}
