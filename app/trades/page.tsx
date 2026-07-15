import type { Metadata } from "next";
import { Suspense } from "react";
import TradesPageClient from "@/components/TradesPageClient";
import { LoadingState } from "@/components/States";

export const metadata: Metadata = {
  title: "Trades",
  description:
    "Search, filter, sort, and export publicly disclosed congressional stock trades.",
};

export default function TradesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><LoadingState /></div>}>
      <TradesPageClient />
    </Suspense>
  );
}
