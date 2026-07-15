import type { Metadata } from "next";
import PoliticiansPageClient from "@/components/PoliticiansPageClient";

export const metadata: Metadata = {
  title: "Politicians",
  description:
    "Browse members of Congress with publicly disclosed stock trades, committee assignments, and affiliations.",
};

export default function PoliticiansPage() {
  return <PoliticiansPageClient />;
}
