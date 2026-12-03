import type { Stat } from "./types";

// Sponsor-approved for publication (owner confirmed 2026-11-28). A new figure
// starts as approved: false: it then shows an "Awaiting sponsor approval" marker
// locally and blocks a Vercel production build (lib/content-checks.ts).

export const headlineStats: Stat[] = [
  { value: "3,130 ha", label: "Land base across three sites", approved: true },
  { value: "10,030 t", label: "Lean beef a year at full scale", approved: true },
  { value: "6", label: "Mechanised stages, zero open grazing", approved: true },
  { value: "3", label: "Market regions", approved: true },
];

export const impactStats: Stat[] = [
  { value: "Up to 450", label: "Direct jobs by Year 5", approved: true },
  { value: "Up to 2,400", label: "Farming households supplying the project", approved: true },
];
