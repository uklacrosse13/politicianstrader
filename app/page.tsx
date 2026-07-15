import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import StatCard from "@/components/StatCard";
import TradeTable from "@/components/TradeTable";
import PoliticianCard from "@/components/PoliticianCard";
import CompanyLogoPlaceholder from "@/components/CompanyLogoPlaceholder";
import { TickerChip } from "@/components/Badges";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { politicians, trades, getCompany, getPolitician } from "@/lib/lookups";
import { formatCurrencyRange, formatDate } from "@/lib/format";
import { mostActivePoliticians, mostTradedCompanies, mostActiveSector, totalValueRange } from "@/lib/stats";

export default function HomePage() {
  const recentTrades = [...trades]
    .sort((a, b) => (a.disclosureDate < b.disclosureDate ? 1 : -1))
    .slice(0, 6);

  const topPoliticians = mostActivePoliticians(trades, 3);
  const topCompanies = mostTradedCompanies(trades, 4);
  const { low, high } = totalValueRange(trades);
  const topSector = mostActiveSector(trades);

  return (
    <>
      {/* HERO */}
      <section className="border-b border-paper-line bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
            Public disclosure research tool
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Follow the Money. Understand the Connections.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Capitol Trade Tracker connects publicly disclosed congressional stock trades with
            committee assignments, leadership roles, and organizational affiliations — so you can
            see the full picture in one place, sourced entirely from public records.
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchBar size="large" />
          </div>
          <p className="mt-3 text-xs text-white/50">
            Try searching “Energy”, a ticker like NMBS, or a committee name.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {/* SUMMARY STATS */}
        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="sr-only">Summary statistics</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Politicians tracked" value={String(politicians.length)} />
            <StatCard label="Disclosed trades" value={String(trades.length)} />
            <StatCard
              label="Est. disclosed transaction range"
              value={formatCurrencyRange(low, high)}
              detail="Sum of reported range midpoints"
            />
            <StatCard label="Most active sector" value={topSector ?? "—"} />
          </div>
        </section>

        {/* RECENT TRADES */}
        <section aria-labelledby="recent-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-heading" className="font-display text-2xl font-semibold text-navy">
              Recent trades
            </h2>
            <Link href="/trades" className="text-sm font-medium text-accent hover:underline">
              View all trades →
            </Link>
          </div>
          <TradeTable trades={recentTrades} />
        </section>

        {/* MOST ACTIVE POLITICIANS */}
        <section aria-labelledby="active-politicians-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="active-politicians-heading" className="font-display text-2xl font-semibold text-navy">
              Most active politicians
            </h2>
            <Link href="/politicians" className="text-sm font-medium text-accent hover:underline">
              View all politicians →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topPoliticians.map(({ politicianId }) => {
              const politician = getPolitician(politicianId);
              return politician ? <PoliticianCard key={politician.id} politician={politician} /> : null;
            })}
          </div>
        </section>

        {/* MOST TRADED COMPANIES */}
        <section aria-labelledby="traded-companies-heading">
          <h2 id="traded-companies-heading" className="mb-4 font-display text-2xl font-semibold text-navy">
            Most traded companies
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topCompanies.map(({ companyId, count }) => {
              const company = getCompany(companyId);
              if (!company) return null;
              return (
                <div key={companyId} className="rounded-sm border border-paper-line bg-white p-4 shadow-card">
                  <div className="flex items-center gap-3">
                    <CompanyLogoPlaceholder name={company.name} />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-navy">{company.name}</p>
                      <TickerChip ticker={company.ticker} />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-ink-muted">{company.sector}</p>
                  <p className="mt-1 font-mono text-xs font-semibold text-ink">
                    {count} reported trade{count === 1 ? "" : "s"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section aria-labelledby="how-it-works-heading" className="rounded-sm border border-paper-line bg-white p-6 shadow-card sm:p-8">
          <h2 id="how-it-works-heading" className="font-display text-2xl font-semibold text-navy">
            How the platform works
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-gold-dark">Step 1</p>
              <h3 className="mt-1 font-display text-base font-semibold text-ink">Collect public disclosures</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Trade records are drawn from periodic transaction reports that members of
                Congress are required to file publicly.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-gold-dark">Step 2</p>
              <h3 className="mt-1 font-display text-base font-semibold text-ink">Match roles and industries</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Each politician's committee assignments and disclosed affiliations are matched to
                the general industry of the traded company.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-gold-dark">Step 3</p>
              <h3 className="mt-1 font-display text-base font-semibold text-ink">Surface the connection</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Where a topical overlap exists, we label it neutrally as a “relevant committee or
                industry connection” — never as an allegation.
              </p>
            </div>
          </div>
        </section>

        {/* DISCLAIMER */}
        <section aria-labelledby="disclaimer-heading">
          <h2 id="disclaimer-heading" className="sr-only">Data source and disclaimer</h2>
          <DisclaimerBanner />
        </section>
      </div>
    </>
  );
}
