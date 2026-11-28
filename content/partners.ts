import type { Partner } from "./types";

// Wording follows the design guide's status table exactly. A logo shows only
// when logoApproved is true. Logos below were approved for use by the site owner
// on 2026-11-28 and downloaded from each partner's official website. AICE Africa
// stays text-only until its identity is confirmed; New Frontier, Host Community
// Trust, DGS, Birmingham Royale, Megacorp (NAITS) and Drawbridge CM have no
// official logo source yet. Proposed lenders and
// uncontracted buyers are deliberately absent.

export const partners: Partner[] = [
  { name: "New Frontier Developments", role: "Core investor", status: "Core investor", logoApproved: false },
  { name: "MeatCo Namibia", role: "Operating partner, export off-take", status: "Heads of terms agreed", logoApproved: true, logo: "/partners/meatco-namibia.png" },
  { name: "Cross River State Government", role: "Host State", status: "Proposed participation and land provision", logoApproved: true, logo: "/partners/cross-river-state.png" },
  { name: "Host Community Trust", role: "Host communities", status: "Planned community interest in the project", logoApproved: false },
  { name: "DGS (Data Agri Solution)", role: "Cultivation supervision", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Birmingham Royale", role: "Feedstock cattle supply", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Megacorp Nigeria Limited (NAITS)", role: "Livestock identification, traceability", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Nicert Expert Consulting", role: "Certification", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/nicert.png" },
  { name: "AICE Africa", role: "Project monitoring", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Verdure Climate", role: "Climate risk insurance", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/verdure-climate.svg" },
  { name: "Carbonivity", role: "Climate asset development", status: "Memorandum of understanding signed", logoApproved: true, logo: "/partners/carbonivity.png" },
  { name: "Drawbridge CM", role: "Market research", status: "Memorandum of understanding signed", logoApproved: false },
  { name: "Worldwide Sires Inc.", role: "Genetics", status: "Heads of terms agreed", logoApproved: true, logo: "/partners/world-wide-sires.png" },
  { name: "Goyum Group", role: "Feed mill equipment", status: "Scope defined", logoApproved: true, logo: "/partners/goyum.jpg" },
  { name: "Netafim", role: "Precision irrigation", status: "Scope defined", logoApproved: true, logo: "/partners/netafim.png" },
  { name: "EdgePlus Capital", role: "Financial advisor", status: "Financial advisor", logoApproved: true, logo: "/partners/edgeplus-capital.png" },
];
