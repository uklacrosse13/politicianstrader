import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  politicians,
  getPolitician,
  getPoliticianOrgs,
  getTradesForPolitician,
  getCompany,
} from "@/lib/lookups";
import { PartyBadge, OrgBadge } from "@/components/Badges";
import TradeTable from "@/components/TradeTable";
import StatCard from "@/components/StatCard";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { formatCurrencyRange, formatDate } from "@/lib/format";
import { mostTradedCompanies, countBySector } from "@/lib/stats";
import { getRelationshipIndicator } from "@/lib/relationships";

export function generateStaticParams() {
  return politicians.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const politician = getPolitician(params.id);
  if (!politician) return { title: "Politician not found" };
  return {
    title: politician.fullName,
    description: `Publicly disclosed trades, committee assignments, and affiliations for ${politician.fullName}.`,
  };
}

export default function PoliticianProfilePage({ params }: { params: { id: string } }) {
  const politician = getPolitician(params.id);
  if (!politician) notFound();

  const orgs = getPoliticianOrgs(politician);
  const politicianTrades = getTradesForPolitician(politician.id);
  const purchases = politicianTrades.filter((t) => t.transactionType === "Purchase").length;
  const sales = politicianTrades.filter((t) => t.transactionType === "Sale").length;
  const exchanges = politicianTrades.filter((t) => t.transactionType === "Exchange").length;
  const totalLow = politicianTrades.reduce((s, t) => s + t.valueRangeLow, 0);
  const totalHigh = politicianTrades.reduce((s, t) => s + t.valueRangeHigh, 0);
  const topCompanies = mostTradedCompanies(politicianTrades, 3);
  const topSectors = countBySector(politicianTrades).slice(0, 3);
  const timeline = [...politicianTrades].sort((a, b) => (a.disclosureDate < b.disclosureDate ? 1 : -1));
  const flaggedCount = politicianTrades.filter((t) => getRelationshipIndicator(t) !== null).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/politicians" className="text-sm font-medium text-accent hover:underline">
        ← Back to Politicians
      </Link>

      {/* PROFILE HEADER */}
      <div className="mt-4 flex flex-col gap-5 rounded-sm border border-paper-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-paper-muted font-display text-2xl font-semibold text-navy">
          {politician.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-semibold text-navy">{politician.fullName}</h1>
            <PartyBadge party={politician.party} full />
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            {politician.office} · {politician.chamber} · {politician.state}
          </p>
          {politician.leadershipRoles.length > 0 && (
            <p className="mt-2 text-sm font-medium text-gold-dark">
              {politician.leadershipRoles.join(" · ")}
            </p>
          )}
          <p className="mt-2 text-sm text-ink-muted">{politician.bio}</p>
        </div>
      </div>

      {/* COMMITTEES & AFFILIATIONS */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold text-navy">Committee assignments</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[...orgs.committees, ...orgs.subcommittees].length === 0 && (
              <p className="text-sm text-ink-muted">No committee assignments on file.</p>
            )}
            {orgs.committees.map((c) => (
              <Link key={c.id} href={`/committees/${c.id}`}>
                <OrgBadge label={c.name} kind={c.type} />
              </Link>
            ))}
            {orgs.subcommittees.map((c) => (
              <Link key={c.id} href={`/committees/${c.id}`}>
                <OrgBadge label={c.name} kind={c.type} />
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold text-navy">
            Board, advisory &amp; organizational affiliations
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {orgs.affiliations.length === 0 && (
              <p className="text-sm text-ink-muted">No disclosed affiliations on file.</p>
            )}
            {orgs.affiliations.map((a) => (
              <Link key={a.id} href={`/committees/${a.id}`}>
                <OrgBadge label={a.name} kind={a.type} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* TRADE SUMMARY */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">Trade summary</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total reported trades" value={String(politicianTrades.length)} />
          <StatCard label="Purchases / Sales / Exchanges" value={`${purchases} / ${sales} / ${exchanges}`} />
          <StatCard
            label="Total reported range"
            value={politicianTrades.length ? formatCurrencyRange(totalLow, totalHigh) : "—"}
          />
          <StatCard
            label="Trades with an industry connection noted"
            value={`${flaggedCount} of ${politicianTrades.length}`}
          />
        </div>
      </div>

      {/* TOP COMPANIES / SECTORS */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-semibold text-navy">Most traded companies</h3>
          <ul className="mt-3 space-y-2">
            {topCompanies.map(({ companyId, count }) => {
              const company = getCompany(companyId);
              if (!company) return null;
              return (
                <li key={companyId} className="flex items-center justify-between text-sm">
                  <span className="text-ink">
                    {company.name} <span className="font-mono text-xs text-ink-muted">({company.ticker})</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted">{count}×</span>
                </li>
              );
            })}
            {topCompanies.length === 0 && <p className="text-sm text-ink-muted">No trades on file.</p>}
          </ul>
        </div>
        <div className="rounded-sm border border-paper-line bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-semibold text-navy">Most traded sectors</h3>
          <ul className="mt-3 space-y-2">
            {topSectors.map(({ name, value }) => (
              <li key={name} className="flex items-center justify-between text-sm">
                <span className="text-ink">{name}</span>
                <span className="font-mono text-xs font-semibold text-ink-muted">{value}×</span>
              </li>
            ))}
            {topSectors.length === 0 && <p className="text-sm text-ink-muted">No trades on file.</p>}
          </ul>
        </div>
      </div>

      {/* TIMELINE */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">Disclosure timeline</h2>
        {timeline.length === 0 ? (
          <p className="text-sm text-ink-muted">No disclosed transactions on file.</p>
        ) : (
          <ol className="relative space-y-5 border-l border-paper-line pl-5">
            {timeline.map((t) => {
              const company = getCompany(t.companyId);
              return (
                <li key={t.id} className="relative">
                  <span className="absolute -left-[23px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-gold" />
                  <p className="font-mono text-xs text-ink-muted">
                    Disclosed {formatDate(t.disclosureDate)} · Traded {formatDate(t.tradeDate)}
                  </p>
                  <p className="text-sm text-ink">
                    <span className="font-semibold">{t.transactionType}</span> of {company?.name ?? "—"}{" "}
                    <span className="font-mono text-xs text-ink-muted">({company?.ticker})</span> —{" "}
                    {formatCurrencyRange(t.valueRangeLow, t.valueRangeHigh)}
                  </p>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* FULL TRADE HISTORY */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">Full trade history</h2>
        <TradeTable trades={politicianTrades} hidePolitician />
      </div>

      <div className="mt-8">
        <DisclaimerBanner compact />
      </div>
    </div>
  );
}
