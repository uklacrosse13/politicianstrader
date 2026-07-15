export default function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-sm border border-gold/40 bg-gold/5 px-4 py-3 text-sm text-ink-muted">
      <p>
        <span className="font-semibold text-ink">Demonstration data.</span>{" "}
        {compact ? (
          <>Figures on this page are illustrative and do not describe real people or trades.</>
        ) : (
          <>
            Capitol Trade Tracker is an independent informational research platform. It is not
            affiliated with the United States government or any political party. Figures shown
            here are drawn from publicly available financial disclosures or, where noted, from
            fictional demonstration data. An industry connection or affiliation does not
            establish misconduct, a conflict of interest, or a violation of law. Review the{" "}
            <a href="/about" className="text-accent underline underline-offset-2">
              methodology and original disclosure documents
            </a>{" "}
            before drawing conclusions.
          </>
        )}
      </p>
    </div>
  );
}
