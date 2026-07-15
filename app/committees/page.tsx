import type { Metadata } from "next";
import Link from "next/link";
import { committees, affiliations, getPoliticiansForCommittee, getPoliticiansForAffiliation } from "@/lib/lookups";

export const metadata: Metadata = {
  title: "Committees & Affiliations",
  description:
    "Congressional committees, subcommittees, corporate boards, and advisory affiliations tracked on Capitol Trade Tracker.",
};

export default function CommitteesPage() {
  const committeesOnly = committees.filter((c) => c.type === "Committee");
  const subcommittees = committees.filter((c) => c.type === "Subcommittee");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-navy">Committees &amp; Affiliations</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Congressional committees, subcommittees, and publicly documented corporate, advisory,
          and nonprofit affiliations. Select one to see connected politicians, related industries,
          and recent trades.
        </p>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">Congressional committees</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {committeesOnly.map((c) => (
            <OrgCard
              key={c.id}
              id={c.id}
              name={c.name}
              meta={`${c.chamber} · Committee`}
              description={c.jurisdiction}
              sectors={c.relatedSectors}
              memberCount={getPoliticiansForCommittee(c.id).length}
            />
          ))}
        </div>
      </section>

      {subcommittees.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 font-display text-xl font-semibold text-navy">Subcommittees</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subcommittees.map((c) => (
              <OrgCard
                key={c.id}
                id={c.id}
                name={c.name}
                meta={`${c.chamber} · Subcommittee`}
                description={c.jurisdiction}
                sectors={c.relatedSectors}
                memberCount={getPoliticiansForCommittee(c.id).length}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 font-display text-xl font-semibold text-navy">
          Corporate, advisory &amp; nonprofit affiliations
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {affiliations.map((a) => (
            <OrgCard
              key={a.id}
              id={a.id}
              name={a.name}
              meta={a.type}
              description={a.description}
              sectors={a.relatedSectors}
              memberCount={getPoliticiansForAffiliation(a.id).length}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function OrgCard({
  id,
  name,
  meta,
  description,
  sectors,
  memberCount,
}: {
  id: string;
  name: string;
  meta: string;
  description: string;
  sectors: string[];
  memberCount: number;
}) {
  return (
    <Link
      href={`/committees/${id}`}
      className="flex flex-col gap-2 rounded-sm border border-paper-line bg-white p-5 shadow-card transition-shadow hover:shadow-lg"
    >
      <p className="font-mono text-xs uppercase tracking-wide text-gold-dark">{meta}</p>
      <h3 className="font-display text-base font-semibold text-navy">{name}</h3>
      <p className="text-sm text-ink-muted">{description}</p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {sectors.map((s) => (
          <span key={s} className="rounded-sm border border-navy/10 bg-paper-muted px-2 py-0.5 text-xs text-ink-muted">
            {s}
          </span>
        ))}
      </div>
      <p className="mt-auto pt-2 text-xs font-medium text-accent">
        {memberCount} politician{memberCount === 1 ? "" : "s"} tracked →
      </p>
    </Link>
  );
}
