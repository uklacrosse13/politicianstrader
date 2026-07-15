import type { Metadata } from "next";
import DashboardPageClient from "@/components/DashboardPageClient";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Aggregate charts and statistics for publicly disclosed congressional stock trades.",
};

export default function DashboardPage() {
  return <DashboardPageClient />;
}
