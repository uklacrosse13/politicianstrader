"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Trade } from "@/types";
import { getPolitician, getCompany } from "@/lib/lookups";
import { getRelationshipIndicator } from "@/lib/relationships";
import { formatCurrencyRange, formatDate } from "@/lib/format";
import { PartyBadge, TransactionBadge, TickerChip } from "@/components/Badges";
import DisclosureSourceLink from "@/components/DisclosureSourceLink";
import { EmptyState } from "@/components/States";

type SortKey = "tradeDate" | "disclosureDate" | "value" | "politician" | "company";

export default function TradeTable({
  trades,
  hidePolitician = false,
  hideCompany = false,
}: {
  trades: Trade[];
  hidePolitician?: boolean;
  hideCompany?: boolean;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("tradeDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const sorted = useMemo(() => {
    const rows = [...trades];
    rows.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "tradeDate") cmp = a.tradeDate < b.tradeDate ? -1 : 1;
      else if (sortKey === "disclosureDate") cmp = a.disclosureDate < b.disclosureDate ? -1 : 1;
      else if (sortKey === "value") cmp = a.valueRangeLow - b.valueRangeLow;
      else if (sortKey === "politician") {
        cmp = (getPolitician(a.politicianId)?.fullName ?? "").localeCompare(
          getPolitician(b.politicianId)?.fullName ?? ""
        );
      } else if (sortKey === "company") {
        cmp = (getCompany(a.companyId)?.name ?? "").localeCompare(
          getCompany(b.companyId)?.name ?? ""
        );
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [trades, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function SortHeader({ label, sortKeyName }: { label: string; sortKeyName: SortKey }) {
    const active = sortKey === sortKeyName;
    return (
      <button
        type="button"
        onClick={() => toggleSort(sortKeyName)}
        className="flex items-center gap-1 whitespace-nowrap text-left text-xs font-semibold uppercase tracking-wide text-ink-muted hover:text-navy"
      >
        {label}
        <span className="text-[10px] text-ink-faint">
          {active ? (sortDir === "asc" ? "▲" : "▼") : "↕"}
        </span>
      </button>
    );
  }

  if (sorted.length === 0) {
    return <EmptyState title="No trades match these filters" detail="Try clearing one or more filters or broadening your search." />;
  }

  return (
    <div className="overflow-x-auto rounded-sm border border-paper-line bg-white shadow-card">
      <table className="w-full min-w-[900px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-paper-line bg-paper-muted">
            {!hidePolitician && (
              <th className="px-3 py-2.5 text-left"><SortHeader label="Politician" sortKeyName="politician" /></th>
            )}
            {!hideCompany && (
              <th className="px-3 py-2.5 text-left"><SortHeader label="Company" sortKeyName="company" /></th>
            )}
            <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">Type</th>
            <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">Asset</th>
            <th className="px-3 py-2.5 text-left"><SortHeader label="Trade date" sortKeyName="tradeDate" /></th>
            <th className="px-3 py-2.5 text-left"><SortHeader label="Disclosed" sortKeyName="disclosureDate" /></th>
            <th className="px-3 py-2.5 text-left"><SortHeader label="Reported value" sortKeyName="value" /></th>
            <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">Sector</th>
            <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">Connection</th>
            <th className="px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">Source</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((trade) => {
            const politician = getPolitician(trade.politicianId);
            const company = getCompany(trade.companyId);
            const indicator = getRelationshipIndicator(trade);
            return (
              <tr key={trade.id} className="border-b border-paper-line last:border-0 hover:bg-paper-muted/60">
                {!hidePolitician && (
                  <td className="px-3 py-3">
                    {politician ? (
                      <Link href={`/politicians/${politician.id}`} className="font-medium text-navy hover:underline">
                        {politician.fullName}
                      </Link>
                    ) : (
                      "—"
                    )}
                    {politician && (
                      <span className="ml-2 inline-flex items-center gap-1 align-middle">
                        <PartyBadge party={politician.party} />
                        <span className="text-xs text-ink-muted">{politician.state}</span>
                      </span>
                    )}
                  </td>
                )}
                {!hideCompany && (
                  <td className="px-3 py-3">
                    {company ? (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-ink">{company.name}</span>
                        <TickerChip ticker={company.ticker} />
                      </div>
                    ) : (
                      "—"
                    )}
                  </td>
                )}
                <td className="px-3 py-3"><TransactionBadge type={trade.transactionType} /></td>
                <td className="px-3 py-3 text-ink-muted">{trade.assetType}</td>
                <td className="px-3 py-3 font-mono text-xs text-ink">{formatDate(trade.tradeDate)}</td>
                <td className="px-3 py-3 font-mono text-xs text-ink-muted">{formatDate(trade.disclosureDate)}</td>
                <td className="px-3 py-3 font-mono text-xs font-semibold text-ink">
                  {formatCurrencyRange(trade.valueRangeLow, trade.valueRangeHigh)}
                </td>
                <td className="px-3 py-3 text-ink-muted">{trade.sector}</td>
                <td className="px-3 py-3">
                  {indicator ? (
                    <span
                      title={indicator.detail}
                      className="inline-flex max-w-[11rem] items-center rounded-sm border border-gold/40 bg-gold/5 px-2 py-0.5 text-xs text-gold-dark"
                    >
                      {indicator.label}
                    </span>
                  ) : (
                    <span className="text-xs text-ink-faint">None noted</span>
                  )}
                </td>
                <td className="px-3 py-3">
                  <DisclosureSourceLink label="View source" url={trade.sourceUrl} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
