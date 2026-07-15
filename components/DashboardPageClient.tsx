"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { trades, politicians, companies, committees, getPolitician, getCompany } from "@/lib/lookups";
import StatCard from "@/components/StatCard";
import ChartContainer from "@/components/ChartContainer";
import FilterPanel, { FilterGroup } from "@/components/FilterPanel";
import TradeTable from "@/components/TradeTable";
import {
  countByTransactionType,
  countByParty,
  countBySector,
  countByMonth,
  mostActivePoliticians,
  mostTradedCompanies,
  totalValueRange,
  CHART_COLORS,
} from "@/lib/stats";
import { formatCurrencyRange } from "@/lib/format";

const PARTY_OPTIONS = ["Democrat", "Republican", "Independent"];
const CHAMBER_OPTIONS = ["House", "Senate"];
const TX_OPTIONS = ["Purchase", "Sale", "Exchange"];
const SECTOR_OPTIONS = ["Technology", "Defense", "Healthcare", "Energy", "Finance", "Transportation"];

export default function DashboardPageClient() {
  const [party, setParty] = useState("");
  const [chamber, setChamber] = useState("");
  const [state, setState] = useState("");
  const [sector, setSector] = useState("");
  const [transactionType, setTransactionType] = useState("");
  const [politicianId, setPoliticianId] = useState("");
  const [committeeId, setCommitteeId] = useState("");
  const [ticker, setTicker] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const stateOptions = useMemo(() => Array.from(new Set(politicians.map((p) => p.state))).sort(), []);

  const filtered = useMemo(() => {
    return trades.filter((t) => {
      const politician = getPolitician(t.politicianId);
      const company = getCompany(t.companyId);
      if (!politician || !company) return false;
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
  }, [party, chamber, state, sector, transactionType, politicianId, committeeId, ticker, dateFrom, dateTo]);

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
  }

  const txData = countByTransactionType(filtered);
  const partyData = countByParty(filtered);
  const sectorData = countBySector(filtered);
  const monthData = countByMonth(filtered);
  const topPoliticians = mostActivePoliticians(filtered, 5);
  const topCompanies = mostTradedCompanies(filtered, 5);
  const { low, high } = totalValueRange(filtered);
  const recentTrades = [...filtered].sort((a, b) => (a.disclosureDate < b.disclosureDate ? 1 : -1)).slice(0, 8);

  const purchases = filtered.filter((t) => t.transactionType === "Purchase").length;
  const sales = filtered.filter((t) => t.transactionType === "Sale").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-navy">Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Aggregate view of disclosed trades. Apply filters below to update every chart and list.
        </p>
      </div>

      <div className="mb-4 flex items-center gap-3 text-sm">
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

      <div className="mb-8">
        <FilterPanel groups={groups} onClear={clearFilters} activeCount={activeCount} />
      </div>

      {/* STATS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total trades" value={String(filtered.length)} />
        <StatCard label="Purchases vs. sales" value={`${purchases} / ${sales}`} />
        <StatCard label="Reported value range" value={filtered.length ? formatCurrencyRange(low, high) : "—"} />
        <StatCard label="Politicians represented" value={String(new Set(filtered.map((t) => t.politicianId)).size)} />
      </div>

      {/* CHARTS */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartContainer title="Purchases vs. sales vs. exchanges">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={txData} dataKey="value" nameKey="name" outerRadius={85} label>
                {txData.map((entry, i) => (
                  <Cell key={entry.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Trades by political party">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={partyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#2C5282" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Trades by sector">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sectorData} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#B08D4F" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Trades by month">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#0B1F3A" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* MOST ACTIVE / MOST TRADED */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-semibold text-navy">Most active politicians</h3>
          <ul className="mt-3 space-y-2.5">
            {topPoliticians.map(({ politicianId: id, count }) => {
              const p = getPolitician(id);
              if (!p) return null;
              return (
                <li key={id} className="flex items-center justify-between text-sm">
                  <Link href={`/politicians/${id}`} className="text-ink hover:text-accent hover:underline">
                    {p.fullName} <span className="text-ink-muted">({p.state})</span>
                  </Link>
                  <span className="font-mono text-xs font-semibold text-ink-muted">{count} trades</span>
                </li>
              );
            })}
            {topPoliticians.length === 0 && <p className="text-sm text-ink-muted">No trades match these filters.</p>}
          </ul>
        </div>
        <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-semibold text-navy">Most frequently traded companies</h3>
          <ul className="mt-3 space-y-2.5">
            {topCompanies.map(({ companyId, count }) => {
              const c = getCompany(companyId);
              if (!c) return null;
              return (
                <li key={companyId} className="flex items-center justify-between text-sm">
                  <span className="text-ink">
                    {c.name} <span className="font-mono text-xs text-ink-muted">({c.ticker})</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted">{count} trades</span>
                </li>
              );
            })}
            {topCompanies.length === 0 && <p className="text-sm text-ink-muted">No trades match these filters.</p>}
          </ul>
        </div>
      </div>

      {/* RECENT DISCLOSURES */}
      <div>
        <h3 className="mb-4 font-display text-xl font-semibold text-navy">Recent disclosures</h3>
        <TradeTable trades={recentTrades} />
      </div>
    </div>
  );
}
