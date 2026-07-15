import { Trade } from "@/types";
import { getCommittee, getAffiliation } from "@/lib/lookups";

export interface RelationshipIndicator {
  label: string;
  detail: string;
}

/**
 * Returns a neutral, non-accusatory label describing a topical overlap
 * between a trade's sector and a committee or affiliation the politician
 * is linked to. This function intentionally never returns language like
 * "conflict of interest" or "insider trading" — see About & Methodology.
 *
 * A returned indicator means the traded company's industry falls under
 * the general jurisdiction of a committee or affiliation the politician
 * is linked to. It is not a claim about the specific trade, and it does
 * not establish wrongdoing.
 */
export function getRelationshipIndicator(trade: Trade): RelationshipIndicator | null {
  if (trade.relatedCommitteeId) {
    const committee = getCommittee(trade.relatedCommitteeId);
    if (committee) {
      return {
        label: "Relevant committee or industry connection",
        detail: `${committee.name} (${committee.type.toLowerCase()}) has general jurisdiction over the ${trade.sector.toLowerCase()} industry.`,
      };
    }
  }
  if (trade.relatedAffiliationId) {
    const affiliation = getAffiliation(trade.relatedAffiliationId);
    if (affiliation) {
      return {
        label: "Relevant committee or industry connection",
        detail: `${affiliation.name} (${affiliation.type.toLowerCase()}) is associated with the ${trade.sector.toLowerCase()} industry.`,
      };
    }
  }
  return null;
}
