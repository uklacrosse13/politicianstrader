import { Trade } from "@/types";
import { getPolitician, getCompany, getCommittee, getAffiliation } from "@/lib/lookups";
import { formatCurrencyRange, formatDate } from "@/lib/format";

function escapeCsvField(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

const COLUMNS = [
  "Politician",
  "Party",
  "State",
  "Chamber",
  "Company",
  "Ticker",
  "Transaction Type",
  "Asset Type",
  "Trade Date",
  "Disclosure Date",
  "Reported Value Range",
  "Sector",
  "Related Committee/Affiliation",
  "Source",
];

export function tradesToCsv(rows: Trade[]): string {
  const lines = [COLUMNS.join(",")];

  for (const trade of rows) {
    const politician = getPolitician(trade.politicianId);
    const company = getCompany(trade.companyId);
    const related =
      (trade.relatedCommitteeId && getCommittee(trade.relatedCommitteeId)?.name) ||
      (trade.relatedAffiliationId && getAffiliation(trade.relatedAffiliationId)?.name) ||
      "";

    const fields = [
      politician?.fullName ?? "",
      politician?.party ?? "",
      politician?.state ?? "",
      politician?.chamber ?? "",
      company?.name ?? "",
      company?.ticker ?? "",
      trade.transactionType,
      trade.assetType,
      formatDate(trade.tradeDate),
      formatDate(trade.disclosureDate),
      formatCurrencyRange(trade.valueRangeLow, trade.valueRangeHigh),
      trade.sector,
      related,
      trade.sourceUrl,
    ];

    lines.push(fields.map((f) => escapeCsvField(String(f))).join(","));
  }

  return lines.join("\n");
}

/** Triggers a client-side download of the given CSV string. */
export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
