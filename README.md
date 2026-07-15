# Capitol Trade Tracker

An independent, public-information research tool for reviewing **publicly disclosed**
congressional stock trades alongside the committee assignments, leadership roles, and
organizational affiliations of the politicians who filed them.

> **This is a demonstration build.** All 12 politicians, 15 companies, 10
> committees/affiliations, and 50 trades shipped in `/data` are fictional and exist only to
> show how the site works. See [Disclaimer](#disclaimer) below.

Capitol Trade Tracker does **not** accuse anyone of insider trading, a conflict of interest, or
any other illegal conduct. Where a trade's industry overlaps a politician's committee or
affiliation, the site shows a neutral label — "Relevant committee or industry connection" — and
explains in the About page that this reflects a topical overlap only, not wrongdoing.

---

## Getting started

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint with next/core-web-vitals rules
```

---

## Folder structure

```
capitol-trade-tracker/
├── app/                        # Next.js App Router routes
│   ├── layout.tsx              # Root layout: fonts, <Navigation/>, <Footer/>
│   ├── globals.css             # Tailwind directives + base styles
│   ├── page.tsx                # Homepage
│   ├── not-found.tsx           # Custom 404
│   ├── dashboard/page.tsx      # Dashboard route (renders DashboardPageClient)
│   ├── politicians/
│   │   ├── page.tsx            # Politicians list route
│   │   └── [id]/page.tsx       # Politician profile route
│   ├── trades/page.tsx         # Trades route (renders TradesPageClient in Suspense)
│   ├── committees/
│   │   ├── page.tsx            # Committees & Affiliations list
│   │   └── [id]/page.tsx       # Committee/affiliation detail route
│   ├── search/page.tsx         # Global search results
│   └── about/page.tsx          # About & Methodology
├── components/                 # Reusable UI + the interactive "*PageClient" components
├── data/                       # Sample data (politicians, trades, companies, committees, affiliations)
├── lib/                        # Lookups, formatting, stats, CSV export, relationship labeling
├── types/index.ts              # Shared TypeScript interfaces
└── public/favicon.svg
```

Routes that need client-side interactivity (search, filters, sorting, charts) are split into a
thin server `page.tsx` (which exports SEO `metadata`) and a `"use client"` component in
`/components` (e.g. `TradesPageClient.tsx`). This keeps metadata working while still allowing
`useState`/`useMemo`/`useSearchParams`.

---

## Data models

All interfaces live in `types/index.ts`:

| Type | Description |
|---|---|
| `Politician` | A member of Congress: party, state, chamber, office, committee/subcommittee/affiliation ids, leadership roles. |
| `Trade` | A single disclosed transaction: politician, company, transaction/asset type, trade & disclosure dates, value range, sector, optional related committee/affiliation id, source link. |
| `Company` | A traded company: name, ticker, sector, description. |
| `Committee` | A congressional committee or subcommittee: chamber, jurisdiction, related sectors. |
| `Affiliation` | A non-congressional board/advisory/nonprofit/leadership role: type, description, related sectors. |
| `DataSource` | Describes a real-world data source this demo could ingest from (see below). |

`Trade.relatedCommitteeId` / `relatedAffiliationId` are populated only when the traded
company's sector overlaps a committee or affiliation the politician is linked to. The UI turns
that into a neutral label via `lib/relationships.ts` — it never uses accusatory language.

---

## Customizing the demo

| I want to… | Edit… |
|---|---|
| Change the site name / tagline | `components/Navigation.tsx`, `components/Footer.tsx`, `app/layout.tsx` (`metadata.title`), and the hero copy in `app/page.tsx` |
| Change colors | `tailwind.config.ts` → `theme.extend.colors` (`navy`, `paper`, `ink`, `gold`, `accent`, `purchase`, `sale`, `exchange`) |
| Change fonts | `app/layout.tsx` (`next/font/google` imports) and `tailwind.config.ts` → `fontFamily` |
| Add/edit politicians, companies, committees, affiliations | the corresponding file in `/data` |
| Add/edit trades | `data/trades.ts` (each record matches the `Trade` interface) |
| Edit the disclaimer text | `components/DisclaimerBanner.tsx` and `app/about/page.tsx` |

---

## Future data integration

This build intentionally ships without a paid API or database so it runs anywhere with just
`npm install && npm run dev`. To connect real data, the cleanest path is to replace the arrays
exported from `/data/*.ts` with data fetched from a real source at build or request time, while
keeping the same `Politician` / `Trade` / `Company` / `Committee` / `Affiliation` shapes so no
other code needs to change. Sources worth connecting, roughly in order of usefulness:

- **U.S. House Office of the Clerk — Financial Disclosure** (`disclosures-clerk.house.gov`) — source of House Periodic Transaction Reports.
- **U.S. Senate Electronic Financial Disclosure (eFD)** (`efdsearch.senate.gov`) — source of Senate Periodic Transaction Reports.
- **Official committee membership pages** for each chamber, to keep `data/committees.ts` and each `Politician.committeeIds` current.
- **SEC company/ticker data** (e.g. the SEC's company_tickers.json), to validate and enrich `data/companies.ts`.
- **OpenSecrets** — useful for cross-referencing broader financial and affiliation data.
- **ProPublica Congress API** (or a successor) — useful for member metadata (party, state, chamber, office) and bill/committee context.
- **A PostgreSQL or Supabase database** — once you're pulling from the sources above on a
  schedule, persist normalized records there and have the app read from it (e.g. via a small
  `lib/db.ts` that mirrors the current `lib/lookups.ts` interface) instead of the static arrays
  in `/data`.

Comments marking good insertion points for this work are included near the top of each file in
`/data` and in `lib/lookups.ts`.

A natural next feature once real data is connected: an alert that fires when a new disclosure
involves a company connected to the filer's own committee jurisdiction.

---

## Disclaimer

Capitol Trade Tracker is an independent informational research platform. It is not affiliated
with the United States government or any political party. The information displayed is based on
publicly available financial disclosures and other public records. Transaction amounts may be
reported as ranges, and disclosures may be amended or delayed. The appearance of a trade or
professional affiliation does not establish misconduct, a conflict of interest, or a violation of
law. Users should review the original disclosure documents before drawing conclusions.
