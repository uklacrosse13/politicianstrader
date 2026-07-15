// ---------------------------------------------------------------------------
// Capitol Trade Tracker — shared data models
//
// These interfaces describe the shape of every record in the app. The
// sample data in /data conforms to these types today. When a real data
// source is connected (see README "Future Data Integration"), an ingestion
// script should map incoming records (House/Senate XML disclosures, an
// OpenSecrets export, etc.) onto these same interfaces so no other code in
// the app needs to change.
// ---------------------------------------------------------------------------

export type Party = "Democrat" | "Republican" | "Independent";

export type Chamber = "House" | "Senate";

export type TransactionType = "Purchase" | "Sale" | "Exchange";

export type AssetType = "Stock" | "Stock Option" | "ETF" | "Corporate Bond";

export type Sector =
  | "Technology"
  | "Defense"
  | "Healthcare"
  | "Energy"
  | "Finance"
  | "Transportation";

export type AffiliationType =
  | "Corporate Board"
  | "Advisory Board"
  | "Nonprofit Board"
  | "Leadership Organization"
  | "Other";

export type OrgType = "Committee" | "Subcommittee" | AffiliationType;

/** A publicly traded company that appears in one or more disclosed trades. */
export interface Company {
  id: string;
  name: string;
  ticker: string;
  sector: Sector;
  /** One-line, neutral description of what the company does. */
  description: string;
}

/** A congressional committee or subcommittee. */
export interface Committee {
  id: string;
  name: string;
  type: "Committee" | "Subcommittee";
  chamber: Chamber;
  /** id of the parent committee, if this is a subcommittee. */
  parentId?: string;
  /** Plain-language summary of what the committee oversees. */
  jurisdiction: string;
  /** Industries whose companies commonly fall under this committee's jurisdiction. */
  relatedSectors: Sector[];
}

/** A non-congressional affiliation: corporate board, advisory board, etc. */
export interface Affiliation {
  id: string;
  name: string;
  type: AffiliationType;
  description: string;
  relatedSectors: Sector[];
}

/** A member of Congress. */
export interface Politician {
  id: string;
  fullName: string;
  party: Party;
  state: string;
  chamber: Chamber;
  /** e.g. "Representative, 4th District" or "Senator" */
  office: string;
  /** Two-letter initials, used to render a photo placeholder. */
  initials: string;
  /** ids referencing Committee records where type === 'Committee' */
  committeeIds: string[];
  /** ids referencing Committee records where type === 'Subcommittee' */
  subcommitteeIds: string[];
  /** Free-text leadership titles, e.g. "Chair, Committee on Energy and Commerce" */
  leadershipRoles: string[];
  /** ids referencing Affiliation records */
  affiliationIds: string[];
  /** Short neutral bio line for the profile header. */
  bio: string;
}

/**
 * A single disclosed trade. Value is reported as a range because the
 * underlying disclosure forms (House/Senate periodic transaction reports)
 * report bracketed ranges rather than exact dollar amounts.
 */
export interface Trade {
  id: string;
  politicianId: string;
  companyId: string;
  transactionType: TransactionType;
  assetType: AssetType;
  /** ISO date (YYYY-MM-DD) the transaction was reportedly executed. */
  tradeDate: string;
  /** ISO date (YYYY-MM-DD) the transaction was publicly disclosed. */
  disclosureDate: string;
  valueRangeLow: number;
  valueRangeHigh: number;
  sector: Sector;
  /**
   * If the traded company's sector overlaps a committee this politician
   * sits on, the committee id is recorded here so the UI can surface a
   * neutral "relevant committee or industry connection" label. This is a
   * topical overlap only — it is not evidence of any relationship between
   * the politician and the specific trade.
   */
  relatedCommitteeId?: string;
  /** Same idea as relatedCommitteeId, but for a non-congressional affiliation. */
  relatedAffiliationId?: string;
  sourceLabel: string;
  sourceUrl: string;
}

/** Describes a real-world data source this demo could later ingest from. */
export interface DataSource {
  id: string;
  name: string;
  description: string;
  url: string;
}
