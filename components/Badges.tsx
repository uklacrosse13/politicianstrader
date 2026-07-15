import { Party, TransactionType, AffiliationType } from "@/types";

const PARTY_STYLES: Record<Party, string> = {
  Democrat: "bg-accent/10 text-accent border-accent/30",
  Republican: "bg-sale/10 text-sale border-sale/30",
  Independent: "bg-gold/10 text-gold-dark border-gold/40",
};

const PARTY_ABBR: Record<Party, string> = {
  Democrat: "D",
  Republican: "R",
  Independent: "I",
};

export function PartyBadge({ party, full = false }: { party: Party; full?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-semibold ${PARTY_STYLES[party]}`}
    >
      {full ? party : PARTY_ABBR[party]}
    </span>
  );
}

const TX_STYLES: Record<TransactionType, string> = {
  Purchase: "bg-purchase/10 text-purchase border-purchase/30",
  Sale: "bg-sale/10 text-sale border-sale/30",
  Exchange: "bg-exchange/10 text-exchange border-exchange/30",
};

export function TransactionBadge({ type }: { type: TransactionType }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${TX_STYLES[type]}`}
    >
      {type}
    </span>
  );
}

/** Small stamp-style tag used for committees, subcommittees, and affiliations. */
export function OrgBadge({
  label,
  kind = "Committee",
}: {
  label: string;
  kind?: "Committee" | "Subcommittee" | AffiliationType;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-navy/15 bg-paper-muted px-2 py-1 text-xs font-medium text-ink">
      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
      {label}
      <span className="text-ink-faint">· {kind}</span>
    </span>
  );
}

export function TickerChip({ ticker }: { ticker: string }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-paper-line bg-white px-1.5 py-0.5 font-mono text-xs font-semibold tracking-wide text-navy">
      {ticker}
    </span>
  );
}
