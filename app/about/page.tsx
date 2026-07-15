import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Methodology",
  description:
    "How Capitol Trade Tracker works, how public financial disclosures function, and the limitations of this data.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-navy">About &amp; Methodology</h1>
      <p className="mt-3 text-sm text-ink-muted">
        Capitol Trade Tracker is a public-information research tool. This page explains what the
        site does, where its data comes from, and — just as important — what it doesn't claim.
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-display text-xl font-semibold text-navy">Purpose of this website</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Members of Congress are required to publicly disclose certain stock trades made by
            themselves, their spouses, and dependent children. Those disclosures are public
            record, but they are scattered across separate House and Senate systems and are not
            easy to browse or cross-reference against a lawmaker's committee work. Capitol Trade
            Tracker brings that information together in one place — trades, committee
            assignments, and other publicly documented affiliations — so the public can review it
            more easily. It is a research and transparency aid, not an accusation of wrongdoing
            against anyone it lists.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">How public financial disclosures work</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Under federal law, members of Congress must file a Periodic Transaction Report
            whenever they, a spouse, or a dependent child buy, sell, or exchange stocks, bonds,
            or other covered securities above a minimal threshold. These filings are submitted to
            the Clerk of the House or the Secretary of the Senate and are made available to the
            public, typically through each chamber's own electronic disclosure system.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">Trade date vs. disclosure date</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The <strong>trade date</strong> is the day the transaction was reportedly executed.
            The <strong>disclosure date</strong> is the day the filing describing that transaction
            was made public. Because the underlying rules allow a filing window of up to 45 days
            (and filings are sometimes made late or later amended), the two dates are rarely the
            same, and the gap between them can vary widely from filer to filer.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">Why values are reported as ranges</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Disclosure forms do not ask for an exact transaction amount. Instead, filers select
            from a set of standard dollar bands (for example, $1,001–$15,000 or
            $250,001–$500,000). Capitol Trade Tracker displays those same bands rather than
            estimating a precise figure, and any "total reported range" statistic is a sum of
            those bands, not a sum of exact amounts.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">
            How committees and affiliations are matched with industries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Each committee, subcommittee, and disclosed affiliation in this tool is tagged with
            one or more general industries that fall under its jurisdiction or focus. When a
            trade involves a company in an industry tagged to a committee or affiliation a
            politician is linked to, the tool surfaces a neutral label reading{" "}
            <strong>“Relevant committee or industry connection.”</strong> This label reflects a
            topical overlap only. It does not mean the politician used nonpublic information, and
            it does not mean any rule was broken. Many industry connections are incidental, and a
            large share of ordinary investment activity will naturally touch industries a
            lawmaker's committees also oversee.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">Limitations of this data</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
            <li>Disclosure filings can be amended after the fact, and amendments may not always be reflected immediately.</li>
            <li>Reported value bands are ranges, not exact amounts, so aggregate totals are estimates.</li>
            <li>Committee and affiliation-to-industry tagging is a simplification and will not capture every nuance of a jurisdiction.</li>
            <li>A trade or affiliation appearing here is not evidence of misconduct, a conflict of interest, or a legal violation.</li>
            <li>This version of the site uses local demonstration data rather than a live feed — see "Future Data Integration" below.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">Reporting a correction</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            If you believe a record on this site is inaccurate or out of date, please compare it
            against the original disclosure filing linked from that record's "View source" link.
            This demonstration build does not yet include a live correction submission form; a
            production deployment would add a moderated correction-request workflow here.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy">Future data integration</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            This build ships with local, clearly labeled demonstration data so it can run without
            any paid API or credentials. See the project README for notes on connecting real data
            sources, including the U.S. House and Senate electronic disclosure systems, official
            committee membership records, SEC company and ticker data, OpenSecrets, and the
            ProPublica Congress API.
          </p>
        </section>

        <section className="rounded-sm border border-gold/40 bg-gold/5 p-6">
          <h2 className="font-display text-lg font-semibold text-navy">Disclaimer</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Capitol Trade Tracker is an independent informational research platform. It is not
            affiliated with the United States government or any political party. The information
            displayed is based on publicly available financial disclosures and other public
            records. Transaction amounts may be reported as ranges, and disclosures may be
            amended or delayed. The appearance of a trade or professional affiliation does not
            establish misconduct, a conflict of interest, or a violation of law. Users should
            review the original disclosure documents before drawing conclusions.
          </p>
        </section>

        <p className="text-sm text-ink-muted">
          Have more questions? Explore the{" "}
          <Link href="/dashboard" className="text-accent hover:underline">Dashboard</Link>,{" "}
          <Link href="/trades" className="text-accent hover:underline">Trades</Link>, or{" "}
          <Link href="/committees" className="text-accent hover:underline">Committees &amp; Affiliations</Link> pages.
        </p>
      </div>
    </div>
  );
}
