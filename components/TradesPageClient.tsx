"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { trades, politicians, companies, committees, getPolitician, getCompany } from "@/lib/lookups";
import TradeTable from "@/components/TradeTable";
import FilterPanel, { FilterGroup } from "@/components/FilterPanel";
import { tradesToCsv, downloadCsv } from "@/lib/csv";

const PARTY_OPTIONS = ["Democrat", "Republican", "Independent"];
const CHAMBER_OPTIONS = ["House", "Senate"];
const TX_OPTIONS = ["Purchase", "Sale", "Exchange"];
const SECTOR_OPTIONS = ["Technology", "Defense", "Healthcare", "Energy", "Finance", "Transportation"];

export default function TradesPageClient() {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [party, setParty] = useState("");
  const [chamber, setChamber] = useState("");
  const [state, setState] = useState("");
  const [sector, setSector] = useState("");
  const [transactionType, setTransactionType] = useState("");
  const [politicianId, setPoliticianId] = useState(searchParams.get("politician") ?? "");
  const [committeeId, setCommitteeId] = useState(searchParams.get("committee") ?? "");
  const [ticker, setTicker] = useState(searchParams.get("ticker") ?? "");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const stateOptions = useMemo(() => Array.from(new Set(politicians.map((p) => p.state))).sort(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return trades.filter((t) => {
      const politician = getPolitician(t.politicianId);
      const company = getCompany(t.companyId);
      if (!politician || !company) return false;

      if (q) {
        const haystack = `${politician.fullName} ${company.name} ${company.ticker} ${t.sector}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (party && politician.party !== party) return false;
      if (chamber && politician.chamber !== chamber) return false;
      if (state && politician.state !== state) return false;
      if (sector && t.sector !== sector) return false;
      if (transactionType && t.transactionType !== transactionType) return false;
      if (politicianId && politician.id !== politicianId) return false;
      if (committeeId && t.relatedCommitteeId !== committeeId && t.relatedAffiliationId !== committeeId)
        return false;
      if (ticker && company.ticker.toLowerCase() !== ticker.toLowerCase()) return false;
      if (dateFrom && t.tradeDate < dateFrom) return false;
      if (dateTo && t.tradeDate > dateTo) return false;
      return true;
    });
  }, [query, party, chamber, state, sector, transactionType, politicianId, committeeId, ticker, dateFrom, dateTo]);

  const groups: FilterGroup[] = [
    { id: "party", label: "Party", value: party, onChange: setParty, options: PARTY_OPTIONS.map((p) => ({ label: p, value: p })) },
    { id: "chamber", label: "Chamber", value: chamber, onChange: setChamber, options: CHAMBER_OPTIONS.map((c) => ({ label: c, value: c })) },
    { id: "state", label: "State", value: state, onChange: setState, options: stateOptions.map((s) => ({ label: s, value: s })) },
    { id: "sector", label: "Sector", value: sector, onChange: setSector, options: SECTOR_OPTIONS.map((s) => ({ label: s, value: s })) },
    { id: "type", label: "Transaction type", value: transactionType, onChange: setTransactionType, options: TX_OPTIONS.map((t) => ({ label: t, value: t })) },
    { id: "committee", label: "Committee", value: committeeId, onChange: setCommitteeId, options: committees.map((c) => ({ label: c.name, value: c.id })) },
    { id: "politician", label: "Politician", value: politicianId, onChange: setPoliticianId, options: politicians.map((p) => ({ label: p.fullName, value: p.id })) },
    { id: "ticker", label: "Ticker", value: ticker, onChange: setTicker, options: companies.map((c) => ({ label: `${c.ticker} — ${c.name}`, value: c.ticker })) },
  ];

  const activeCount = [party, chamber, state, sector, transactionType, politicianId, committeeId, ticker, dateFrom, dateTo].filter(
    Boolean
  ).length;

  function clearFilters() {
    setParty("");
    setChamber("");
    setState("");
    setSector("");
    setTransactionType("");
    setPoliticianId("");
    setCommitteeId("");
    setTicker("");
    setDateFrom("");
    setDateTo("");
    setQuery("");
  }

  function handleExport() {
    const csv = tradesToCsv(filtered);
    downloadCsv(`capitol-trade-tracker-export-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-navy">Trades</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Search, filter, and sort disclosed trades. Export the current view as a CSV file.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-sm font-semibold text-navy-dark transition-colors hover:bg-gold-dark hover:text-white"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
            <path d="M7.5 2v8m0 0 3-3m-3 3-3-3M2.5 12h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Export CSV ({filtered.length})
        </button>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search politician, company, ticker, or sector…"
          className="w-full max-w-md rounded-sm border border-paper-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <div className="flex items-center gap-2 text-sm">
          <label className="flex items-center gap-1.5">
            <span className="text-ink-muted">From</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="rounded-sm border border-paper-line bg-white px-2 py-2 text-sm text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </label>
          <label className="flex items-center gap-1.5">
            <span className="text-ink-muted">To</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="rounded-sm border border-paper-line bg-white px-2 py-2 text-sm text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </label>
        </div>
      </div>

      <div className="mb-6">
        <FilterPanel groups={groups} onClear={clearFilters} activeCount={activeCount} />
      </div>

      <p className="mb-4 text-sm text-ink-muted">
        Showing {filtered.length} of {trades.length} trades
      </p>

      <TradeTable trades={filtered} />
    </div>
  );
}
