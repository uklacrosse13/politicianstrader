import Link from "next/link";
import { Politician } from "@/types";
import { PartyBadge } from "@/components/Badges";
import { getPoliticianOrgs, getTradesForPolitician } from "@/lib/lookups";
import { formatCurrencyRange } from "@/lib/format";

export default function PoliticianCard({ politician }: { politician: Politician }) {
  const tradesForPolitician = getTradesForPolitician(politician.id);
  const totalLow = tradesForPolitician.reduce((s, t) => s + t.valueRangeLow, 0);
  const totalHigh = tradesForPolitician.reduce((s, t) => s + t.valueRangeHigh, 0);
  const { committees, affiliations } = getPoliticianOrgs(politician);
  const latestDisclosure = tradesForPolitician
    .map((t) => t.disclosureDate)
    .sort()
    .slice(-1)[0];

  return (
    <Link
      href={`/politicians/${politician.id}`}
      className="group flex flex-col gap-3 rounded-sm border border-paper-line bg-white p-5 shadow-card transition-shadow hover:shadow-lg"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-paper-muted font-display text-sm font-semibold text-navy">
          {politician.initials}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold text-navy group-hover:underline">
            {politician.fullName}
          </h3>
          <p className="text-sm text-ink-muted">
            {politician.office} · {politician.state}
          </p>
        </div>
        <PartyBadge party={politician.party} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {committees.slice(0, 2).map((c) => (
          <span
            key={c.id}
            className="rounded-sm border border-navy/10 bg-paper-muted px-2 py-0.5 text-xs text-ink-muted"
          >
            {c.name}
          </span>
        ))}
        {affiliations.slice(0, 1).map((a) => (
          <span
            key={a.id}
            className="rounded-sm border border-gold/30 bg-gold/5 px-2 py-0.5 text-xs text-gold-dark"
          >
            {a.name}
          </span>
        ))}
      </div>

      <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-paper-line pt-3 text-sm">
        <div>
          <dt className="text-xs text-ink-muted">Reported trades</dt>
          <dd className="font-mono font-semibold text-ink">{tradesForPolitician.length}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-muted">Total reported range</dt>
          <dd className="font-mono text-xs font-semibold text-ink">
            {tradesForPolitician.length ? formatCurrencyRange(totalLow, totalHigh) : "—"}
          </dd>
        </div>
      </dl>
    </Link>
  );
}
