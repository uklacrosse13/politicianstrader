import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import PoliticianCard from "@/components/PoliticianCard";
import CompanyLogoPlaceholder from "@/components/CompanyLogoPlaceholder";
import { TickerChip, OrgBadge } from "@/components/Badges";
import { EmptyState } from "@/components/States";
import { politicians, companies, committees, affiliations } from "@/lib/lookups";

export const metadata = { title: "Search results" };

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = (searchParams.q ?? "").trim().toLowerCase();

  const matchedPoliticians = query
    ? politicians.filter(
        (p) =>
          p.fullName.toLowerCase().includes(query) ||
          p.state.toLowerCase().includes(query) ||
          p.office.toLowerCase().includes(query)
      )
    : [];

  const matchedCompanies = query
    ? companies.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.ticker.toLowerCase().includes(query) ||
          c.sector.toLowerCase().includes(query)
      )
    : [];

  const matchedCommittees = query
    ? committees.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.relatedSectors.some((s) => s.toLowerCase().includes(query))
      )
    : [];

  const matchedAffiliations = query
    ? affiliations.filter(
        (a) =>
          a.name.toLowerCase().includes(query) ||
          a.relatedSectors.some((s) => s.toLowerCase().includes(query))
      )
    : [];

  const totalResults =
    matchedPoliticians.length +
    matchedCompanies.length +
    matchedCommittees.length +
    matchedAffiliations.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-navy">Search</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Search across politicians, companies, tickers, committees, and industries.
      </p>
      <div className="mt-5 max-w-xl">
        <SearchBar initialValue={searchParams.q ?? ""} />
      </div>

      {!query ? (
        <p className="mt-10 text-sm text-ink-muted">Enter a search term above to get started.</p>
      ) : totalResults === 0 ? (
        <div className="mt-10">
          <EmptyState
            title={`No results for "${searchParams.q}"`}
            detail="Try a different politician name, ticker symbol, company name, or committee."
          />
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {matchedPoliticians.length > 0 && (
            <section>
              <h2 className="mb-3 font-display text-xl font-semibold text-navy">
                Politicians ({matchedPoliticians.length})
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matchedPoliticians.map((p) => (
                  <PoliticianCard key={p.id} politician={p} />
                ))}
              </div>
            </section>
          )}

          {matchedCompanies.length > 0 && (
            <section>
              <h2 className="mb-3 font-display text-xl font-semibold text-navy">
                Companies ({matchedCompanies.length})
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {matchedCompanies.map((c) => (
                  <Link
                    key={c.id}
                    href={`/trades?ticker=${c.ticker}`}
                    className="rounded-sm border border-paper-line bg-white p-4 shadow-card transition-shadow hover:shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <CompanyLogoPlaceholder name={c.name} />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-navy">{c.name}</p>
                        <TickerChip ticker={c.ticker} />
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-ink-muted">{c.sector}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {(matchedCommittees.length > 0 || matchedAffiliations.length > 0) && (
            <section>
              <h2 className="mb-3 font-display text-xl font-semibold text-navy">
                Committees &amp; affiliations ({matchedCommittees.length + matchedAffiliations.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {matchedCommittees.map((c) => (
                  <Link key={c.id} href={`/committees/${c.id}`}>
                    <OrgBadge label={c.name} kind={c.type} />
                  </Link>
                ))}
                {matchedAffiliations.map((a) => (
                  <Link key={a.id} href={`/committees/${a.id}`}>
                    <OrgBadge label={a.name} kind={a.type} />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
