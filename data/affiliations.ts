import { Affiliation } from "@/types";

// ---------------------------------------------------------------------------
// DEMONSTRATION DATA — the organizations below are fictional examples of
// the kinds of publicly-documented boards and advisory roles members of
// Congress sometimes disclose. They do not represent real organizations.
// ---------------------------------------------------------------------------

export const affiliations: Affiliation[] = [
  {
    id: "aff-defense-council",
    name: "National Defense Industry Advisory Council",
    type: "Advisory Board",
    description:
      "A policy advisory group that convenes defense-sector executives and policymakers.",
    relatedSectors: ["Defense"],
  },
  {
    id: "aff-longview-health",
    name: "Longview Health Policy Foundation",
    type: "Nonprofit Board",
    description:
      "A nonprofit foundation focused on public health research and policy.",
    relatedSectors: ["Healthcare"],
  },
  {
    id: "aff-energy-alliance",
    name: "American Energy Innovation Alliance",
    type: "Leadership Organization",
    description:
      "A leadership organization promoting cross-sector energy innovation.",
    relatedSectors: ["Energy"],
  },
  {
    id: "aff-fintech-roundtable",
    name: "Fintech Policy Roundtable",
    type: "Advisory Board",
    description:
      "An advisory group discussing regulatory approaches to financial technology.",
    relatedSectors: ["Finance", "Technology"],
  },
];
