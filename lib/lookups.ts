import { politicians } from "@/data/politicians";
import { trades } from "@/data/trades";
import { companies } from "@/data/companies";
import { committees } from "@/data/committees";
import { affiliations } from "@/data/affiliations";
import { Politician, Trade, Company, Committee, Affiliation } from "@/types";

// Simple id -> record maps built once at module load. Swapping these data
// arrays for a database/API response later requires no changes here.
const politicianById = new Map(politicians.map((p) => [p.id, p]));
const companyById = new Map(companies.map((c) => [c.id, c]));
const committeeById = new Map(committees.map((c) => [c.id, c]));
const affiliationById = new Map(affiliations.map((a) => [a.id, a]));

export function getPolitician(id: string): Politician | undefined {
  return politicianById.get(id);
}

export function getCompany(id: string): Company | undefined {
  return companyById.get(id);
}

export function getCommittee(id: string): Committee | undefined {
  return committeeById.get(id);
}

export function getAffiliation(id: string): Affiliation | undefined {
  return affiliationById.get(id);
}

export function getPoliticianOrgs(politician: Politician): {
  committees: Committee[];
  subcommittees: Committee[];
  affiliations: Affiliation[];
} {
  return {
    committees: politician.committeeIds.map(getCommittee).filter(Boolean) as Committee[],
    subcommittees: politician.subcommitteeIds.map(getCommittee).filter(Boolean) as Committee[],
    affiliations: politician.affiliationIds.map(getAffiliation).filter(Boolean) as Affiliation[],
  };
}

export function getTradesForPolitician(politicianId: string): Trade[] {
  return trades.filter((t) => t.politicianId === politicianId);
}

export function getTradesForCompany(companyId: string): Trade[] {
  return trades.filter((t) => t.companyId === companyId);
}

export function getPoliticiansForCommittee(committeeId: string): Politician[] {
  return politicians.filter(
    (p) => p.committeeIds.includes(committeeId) || p.subcommitteeIds.includes(committeeId)
  );
}

export function getPoliticiansForAffiliation(affiliationId: string): Politician[] {
  return politicians.filter((p) => p.affiliationIds.includes(affiliationId));
}

export function getTradesForCommittee(committeeId: string): Trade[] {
  const memberIds = new Set(getPoliticiansForCommittee(committeeId).map((p) => p.id));
  return trades.filter(
    (t) => t.relatedCommitteeId === committeeId || memberIds.has(t.politicianId)
  );
}

export function getTradesForAffiliation(affiliationId: string): Trade[] {
  const memberIds = new Set(getPoliticiansForAffiliation(affiliationId).map((p) => p.id));
  return trades.filter(
    (t) => t.relatedAffiliationId === affiliationId || memberIds.has(t.politicianId)
  );
}

export { politicians, trades, companies, committees, affiliations };
