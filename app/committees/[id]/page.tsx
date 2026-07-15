import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  committees,
  affiliations,
  getCommittee,
  getAffiliation,
  getPoliticiansForCommittee,
  getPoliticiansForAffiliation,
  getTradesForCommittee,
  getTradesForAffiliation,
  getCompany,
} from "@/lib/lookups";
import { PartyBadge } from "@/components/Badges";
import TradeTable from "@/components/TradeTable";
import { mostTradedCompanies } from "@/lib/stats";

export function generateStaticParams() {
  return [...committees.map((c) => ({ id: c.id })), ...affiliations.map((a) => ({ id: a.id }))];
}

function resolveOrg(id: string) {
  const committee = getCommittee(id);
  if (committee) {
    return {
      kind: committee.type as "Committee" | "Subcommittee",
      name: committee.name,
      meta: `${committee.chamber} · ${committee.type}`,
      description: committee.jurisdiction,
      sectors: committee.relatedSectors,
      members: getPoliticiansForCommittee(id),
      relatedTrades: getTradesForCommittee(id),
    };
  }
  const affiliation = getAffiliation(id);
  if (affiliation) {
    return {
      kind: affiliation.type,
      name: affiliation.name,
      meta: affiliation.type,
      description: affiliation.description,
      sectors: affiliation.relatedSectors,
      members: getPoliticiansForAffiliation(id),
      relatedTrades: getTradesForAffiliation(id),
    };
  }
  return null;
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const org = resolveOrg(params.id);
  if (!org) return { title: "Not found" };
  return {
    title: org.name,
    description: `Politicians, related industries, and recent trades connected to ${org.name}.`,
  };
}

export default function OrgDetailPage({ params }: { params: { id: string } }) {
  const org = resolveOrg(params.id);
  if (!org) notFound();

  const companyCounts = mostTradedCompanies(org.relatedTrades, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/committees" className="text-sm font-medium text-accent hover:underline">
        ← Back to Committees &amp; Affiliations
      </Link>

      <div className="mt-4 rounded-sm border border-paper-line bg-white p-6 shadow-card sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wide text-gold-dark">{org.meta}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-navy">{org.name}</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">{org.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {org.sectors.map((s) => (
            <span key={s} className="rounded-sm border border-navy/10 bg-paper-muted px-2 py-0.5 text-xs text-ink-muted">
              {s} industry
            </span>
          ))}
        </div>
      </div>

      {/* CONNECTED POLITICIANS */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">
          Connected politicians ({org.members.length})
        </h2>
        {org.members.length === 0 ? (
          <p className="text-sm text-ink-muted">No politicians on file for this committee or affiliation.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {org.members.map((p) => (
              <Link
                key={p.id}
                href={`/politicians/${p.id}`}
                className="flex items-center justify-between gap-3 rounded-sm border border-paper-line bg-white p-4 shadow-card hover:shadow-lg"
              >
                <span className="min-w-0">
                  <span className="block truncate font-display text-sm font-semibold text-navy">{p.fullName}</span>
                  <span className="text-xs text-ink-muted">{p.state} · {p.chamber}</span>
                </span>
                <PartyBadge party={p.party} />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* RELATED COMPANIES */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">Companies traded by connected politicians</h2>
        {companyCounts.length === 0 ? (
          <p className="text-sm text-ink-muted">No related trades on file.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {companyCounts.map(({ companyId, count }) => {
              const c = getCompany(companyId);
              if (!c) return null;
              return (
                <li key={companyId} className="flex items-center justify-between rounded-sm border border-paper-line bg-white p-4 shadow-card text-sm">
                  <span className="text-ink">
                    {c.name} <span className="font-mono text-xs text-ink-muted">({c.ticker})</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted">{count}×</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* RECENT TRANSACTIONS */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">Recent relevant transactions</h2>
        <TradeTable trades={org.relatedTrades} />
      </div>
    </div>
  );
}
