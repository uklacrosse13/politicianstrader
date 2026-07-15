import { Trade } from "@/types";
import { getPolitician, getCompany } from "@/lib/lookups";
import { formatMonthYear } from "@/lib/format";

export function totalValueRange(rows: Trade[]): { low: number; high: number } {
  return rows.reduce(
    (acc, t) => ({ low: acc.low + t.valueRangeLow, high: acc.high + t.valueRangeHigh }),
    { low: 0, high: 0 }
  );
}

export function countByTransactionType(rows: Trade[]): { name: string; value: number }[] {
  const map = new Map<string, number>();
  for (const t of rows) map.set(t.transactionType, (map.get(t.transactionType) ?? 0) + 1);
  return Array.from(map, ([name, value]) => ({ name, value }));
}

export function countByParty(rows: Trade[]): { name: string; value: number }[] {
  const map = new Map<string, number>();
  for (const t of rows) {
    const party = getPolitician(t.politicianId)?.party ?? "Unknown";
    map.set(party, (map.get(party) ?? 0) + 1);
  }
  return Array.from(map, ([name, value]) => ({ name, value }));
}

export function countBySector(rows: Trade[]): { name: string; value: number }[] {
  const map = new Map<string, number>();
  for (const t of rows) map.set(t.sector, (map.get(t.sector) ?? 0) + 1);
  return Array.from(map, ([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

export function countByMonth(rows: Trade[]): { name: string; value: number }[] {
  const map = new Map<string, number>();
  for (const t of rows) {
    const key = t.tradeDate.slice(0, 7); // YYYY-MM
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return Array.from(map, ([key, value]) => ({ name: formatMonthYear(key + "-01"), value, key }))
    .sort((a: any, b: any) => (a.key < b.key ? -1 : 1))
    .map(({ name, value }) => ({ name, value }));
}

export function mostActivePoliticians(
  rows: Trade[],
  limit = 5
): { politicianId: string; count: number }[] {
  const map = new Map<string, number>();
  for (const t of rows) map.set(t.politicianId, (map.get(t.politicianId) ?? 0) + 1);
  return Array.from(map, ([politicianId, count]) => ({ politicianId, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function mostTradedCompanies(
  rows: Trade[],
  limit = 5
): { companyId: string; count: number }[] {
  const map = new Map<string, number>();
  for (const t of rows) map.set(t.companyId, (map.get(t.companyId) ?? 0) + 1);
  return Array.from(map, ([companyId, count]) => ({ companyId, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function mostActiveSector(rows: Trade[]): string | null {
  const bySector = countBySector(rows);
  return bySector.length ? bySector[0].name : null;
}

export const CHART_COLORS = ["#2C5282", "#B08D4F", "#2F7D5A", "#9B3B3B", "#5B6472", "#8A6C36"];
