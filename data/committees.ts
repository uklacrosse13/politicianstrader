import { Committee } from "@/types";

// ---------------------------------------------------------------------------
// DEMONSTRATION DATA — committee names below mirror the general structure
// of real congressional committees so the demo feels realistic, but the
// jurisdiction summaries are simplified for this tool and should not be
// treated as an authoritative legislative reference.
// ---------------------------------------------------------------------------

export const committees: Committee[] = [
  {
    id: "cmte-armed-services",
    name: "Committee on Armed Services",
    type: "Committee",
    chamber: "Senate",
    jurisdiction:
      "Oversees the Department of Defense, military procurement, and national security policy.",
    relatedSectors: ["Defense"],
  },
  {
    id: "cmte-energy-commerce",
    name: "Committee on Energy and Commerce",
    type: "Committee",
    chamber: "House",
    jurisdiction:
      "Oversees energy policy, telecommunications, and consumer technology regulation.",
    relatedSectors: ["Energy", "Technology", "Healthcare"],
  },
  {
    id: "cmte-financial-services",
    name: "Committee on Financial Services",
    type: "Committee",
    chamber: "House",
    jurisdiction:
      "Oversees banking, securities markets, and financial-sector regulation.",
    relatedSectors: ["Finance"],
  },
  {
    id: "cmte-help",
    name: "Committee on Health, Education, Labor and Pensions",
    type: "Committee",
    chamber: "Senate",
    jurisdiction:
      "Oversees public health policy, biomedical research, and pharmaceutical regulation.",
    relatedSectors: ["Healthcare"],
  },
  {
    id: "cmte-cybersecurity-sub",
    name: "Subcommittee on Cybersecurity and Infrastructure Protection",
    type: "Subcommittee",
    chamber: "House",
    jurisdiction:
      "Oversees federal cybersecurity policy and critical-infrastructure protection.",
    relatedSectors: ["Technology", "Defense"],
  },
  {
    id: "cmte-transportation",
    name: "Committee on Transportation and Infrastructure",
    type: "Committee",
    chamber: "House",
    jurisdiction:
      "Oversees federal transportation policy, rail, aviation, and pipeline infrastructure.",
    relatedSectors: ["Transportation", "Energy"],
  },
];
