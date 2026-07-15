"use client";
// NOTE: This client component holds the interactive politicians list.
// It is rendered by app/politicians/page.tsx (a server component) so that
// page can export SEO metadata, which is not allowed in a "use client" file.

import { useMemo, useState } from "react";
import { politicians, committees } from "@/lib/lookups";
import PoliticianCard from "@/components/PoliticianCard";
import FilterPanel, { FilterGroup } from "@/components/FilterPanel";
import { EmptyState } from "@/components/States";

const PARTY_OPTIONS = ["Democrat", "Republican", "Independent"];
const CHAMBER_OPTIONS = ["House", "Senate"];

export default function PoliticiansPageClient() {
  const [query, setQuery] = useState("");
  const [party, setParty] = useState("");
  const [chamber, setChamber] = useState("");
  const [state, setState] = useState("");
  const [committeeId, setCommitteeId] = useState("");

  const stateOptions = useMemo(
    () => Array.from(new Set(politicians.map((p) => p.state))).sort(),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return politicians.filter((p) => {
      if (q && !p.fullName.toLowerCase().includes(q)) return false;
      if (party && p.party !== party) return false;
      if (chamber && p.chamber !== chamber) return false;
      if (state && p.state !== state) return false;
      if (committeeId && !p.committeeIds.includes(committeeId) && !p.subcommitteeIds.includes(committeeId))
        return false;
      return true;
    });
  }, [query, party, chamber, state, committeeId]);

  const groups: FilterGroup[] = [
    {
      id: "party",
      label: "Party",
      value: party,
      onChange: setParty,
      options: PARTY_OPTIONS.map((p) => ({ label: p, value: p })),
    },
    {
      id: "chamber",
      label: "Chamber",
      value: chamber,
      onChange: setChamber,
      options: CHAMBER_OPTIONS.map((c) => ({ label: c, value: c })),
    },
    {
      id: "state",
      label: "State",
      value: state,
      onChange: setState,
      options: stateOptions.map((s) => ({ label: s, value: s })),
    },
    {
      id: "committee",
      label: "Committee",
      value: committeeId,
      onChange: setCommitteeId,
      options: committees.map((c) => ({ label: c.name, value: c.id })),
    },
  ];

  const activeCount = [party, chamber, state, committeeId].filter(Boolean).length;

  function clearFilters() {
    setParty("");
    setChamber("");
    setState("");
    setCommitteeId("");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-navy">Politicians</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Browse members of Congress with reported trades, along with their committee
          assignments and disclosed affiliations.
        </p>
      </div>

      <div className="mb-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          className="w-full max-w-md rounded-sm border border-paper-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="mb-6">
        <FilterPanel groups={groups} onClear={clearFilters} activeCount={activeCount} />
      </div>

      <p className="mb-4 text-sm text-ink-muted">
        Showing {filtered.length} of {politicians.length} politicians
      </p>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PoliticianCard key={p.id} politician={p} />
          ))}
        </div>
      )}
    </div>
  );
}
