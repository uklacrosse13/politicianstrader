import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-paper-line bg-navy text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-gold/60 font-display text-xs font-semibold text-gold"
              >
                CT
              </span>
              <span className="font-display text-base font-semibold text-white">
                Capitol Trade Tracker
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              An independent research tool for reviewing publicly disclosed congressional
              stock trades alongside committee and organizational affiliations.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-gold">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
              <li><Link href="/politicians" className="hover:text-white">Politicians</Link></li>
              <li><Link href="/trades" className="hover:text-white">Trades</Link></li>
              <li><Link href="/committees" className="hover:text-white">Committees &amp; Affiliations</Link></li>
              <li><Link href="/about" className="hover:text-white">About &amp; Methodology</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-gold">
              Data &amp; disclaimer
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              All figures are drawn from public financial disclosures and demonstration data.
              This site does not accuse any individual of insider trading, a conflict of
              interest, or any other unlawful conduct.{" "}
              <Link href="/about" className="text-gold hover:underline">
                Read the full methodology
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Capitol Trade Tracker is an independent informational platform and is not
            affiliated with the United States government or any political party.
          </p>
          <p>Demonstration data · Not for investment or legal use</p>
        </div>
      </div>
    </footer>
  );
}
