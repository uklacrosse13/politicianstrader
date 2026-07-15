import { Company } from "@/types";

// ---------------------------------------------------------------------------
// DEMONSTRATION DATA — all companies below are fictional and do not
// represent real corporations. Tickers are invented and do not correspond
// to any real exchange listing.
// ---------------------------------------------------------------------------

export const companies: Company[] = [
  // Technology
  {
    id: "co-nimbus",
    name: "Nimbus Cloud Systems",
    ticker: "NMBS",
    sector: "Technology",
    description: "Cloud infrastructure and data storage services.",
  },
  {
    id: "co-solace",
    name: "Solace Semiconductor",
    ticker: "SLCE",
    sector: "Technology",
    description: "Designs semiconductors for consumer and industrial devices.",
  },
  {
    id: "co-cipherline",
    name: "Cipherline Data Corp",
    ticker: "CPHL",
    sector: "Technology",
    description: "Enterprise cybersecurity and data-encryption software.",
  },
  // Defense
  {
    id: "co-ironclad",
    name: "Ironclad Defense Systems",
    ticker: "IRND",
    sector: "Defense",
    description: "Manufactures armored vehicles and defense hardware.",
  },
  {
    id: "co-falconridge",
    name: "Falconridge Aerospace",
    ticker: "FLCN",
    sector: "Defense",
    description: "Builds military aircraft components and avionics.",
  },
  {
    id: "co-sentinel",
    name: "Sentinel Munitions Group",
    ticker: "SNTM",
    sector: "Defense",
    description: "Produces munitions and precision-guided systems.",
  },
  // Healthcare
  {
    id: "co-meridian",
    name: "Meridian BioTherapeutics",
    ticker: "MRDB",
    sector: "Healthcare",
    description: "Develops biologic therapies for autoimmune disease.",
  },
  {
    id: "co-harborview",
    name: "Harborview Health Systems",
    ticker: "HRBV",
    sector: "Healthcare",
    description: "Operates a regional network of hospitals and clinics.",
  },
  {
    id: "co-cascade",
    name: "Cascade Pharmaceuticals",
    ticker: "CSCD",
    sector: "Healthcare",
    description: "Manufactures generic and specialty pharmaceuticals.",
  },
  // Energy
  {
    id: "co-prairiewind",
    name: "Prairie Wind Energy",
    ticker: "PRWD",
    sector: "Energy",
    description: "Develops and operates utility-scale wind farms.",
  },
  {
    id: "co-bluewater",
    name: "Bluewater Offshore Energy",
    ticker: "BLWO",
    sector: "Energy",
    description: "Offshore oil and gas exploration and production.",
  },
  {
    id: "co-continental",
    name: "Continental Pipeline Partners",
    ticker: "CTPL",
    sector: "Energy",
    description: "Owns and operates interstate pipeline infrastructure.",
  },
  // Finance
  {
    id: "co-ashford",
    name: "Ashford Capital Group",
    ticker: "ASHF",
    sector: "Finance",
    description: "Asset management and institutional investment services.",
  },
  {
    id: "co-keystone",
    name: "Keystone National Bank",
    ticker: "KYNB",
    sector: "Finance",
    description: "Regional retail and commercial banking.",
  },
  // Transportation
  {
    id: "co-unionrail",
    name: "Union Rail & Freight",
    ticker: "URFR",
    sector: "Transportation",
    description: "Freight rail transport and logistics network.",
  },
];
