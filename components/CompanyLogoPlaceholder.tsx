export default function CompanyLogoPlaceholder({
  name,
  size = 40,
}: {
  name: string;
  size?: number;
}) {
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-sm border border-paper-line bg-paper-muted font-display font-semibold text-navy"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden
    >
      {initial}
    </span>
  );
}
