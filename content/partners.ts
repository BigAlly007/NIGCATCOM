import type { Partner } from "./types";

// Wording follows the design guide's status table exactly. A logo shows only
// when logoApproved is true. Logos below were approved for use by the site owner
// on 2026-11-28 and downloaded from each partner's official website. Roles follow the
// CCATCOM Business Executive Summary (Nov 2026). New Frontier, Host Community
// Trust, DGS, Birmingham Royale, Megacorp (NAITS), Drawbridge CM, 1st Truckstops
// and Studio Elementals have no official logo source yet. Proposed lenders and
// uncontracted buyers are deliberately absent.

export const partners: Partner[] = [
  { name: "New Frontier Developments", role: "Core investor, Abuja proprietary investment company", status: "Core investor", logoApproved: false },
  { name: "MeatCo Namibia", role: "Operating partner through MeatCo Nigeria Limited: feedlots, abattoir, processing and export off-take", status: "Heads of terms agreed", logoApproved: true, logo: "/partners/meatco-namibia.png" },
  { name: "Cross River State Government", role: "Host State, through CRS Investment Co. Ltd; long-term land lease", status: "Proposed participation and land provision", logoApproved: true, logo: "/partners/cross-river-state.png" },
  { name: "Host Community Trust", role: "Host communities, under the Community Engagement Charter", status: "Planned community interest in the project", logoApproved: false },
  { name: "DGS Agro Nigeria (DGS France)", role: "Large-scale cultivation, aggregation centres and seed sourcing", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "World Wide Sires", role: "Breeding and genetics, through World Wide Sires Nigeria Limited", status: "Heads of terms agreed", logoApproved: true, logo: "/partners/world-wide-sires.png" },
  { name: "Goyum (Goyum India)", role: "Feed, oilseed and grain mills, through Goyum Processors Nigeria Limited", status: "Scope defined", logoApproved: true, logo: "/partners/goyum.jpg" },
  { name: "1st Truckstops Limited", role: "Logistics and cold-chain infrastructure and services", status: "Project partner", logoApproved: false },
  { name: "Birmingham Royale", role: "Designated feedstock cattle supplier", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Megacorp Nigeria Limited (NAITS)", role: "Livestock identification and traceability", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Nicert Expert Consulting", role: "Certification programme", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/nicert.png" },
  { name: "AICE Africa", role: "AI-enabled project management and monitoring", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/aice-africa.png" },
  { name: "Verdure Climate", role: "Climate-risk overlay", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/verdure-climate.svg" },
  { name: "Carbonivity", role: "Carbon asset programme", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/carbonivity.png" },
  { name: "Drawbridge CM", role: "Market research and validation", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Netafim", role: "Irrigation infrastructure", status: "Scope defined", logoApproved: true, logo: "/partners/netafim.png" },
  { name: "Studio Elementals", role: "Head architects; farm design and ESG consultant", status: "Project partner", logoApproved: false },
  { name: "EdgePlus Capital", role: "Financial advisory", status: "Financial advisor", logoApproved: true, logo: "/partners/edgeplus-capital.png" },
];
