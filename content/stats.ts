import type { Stat } from "./types";

// Candidates from the design guide's "What may be published" list. Each stays
// approved: false until the sponsor signs off; unapproved figures render with
// a visible marker and fail a Vercel production build (lib/content-checks.ts).

export const headlineStats: Stat[] = [
  { value: "2,000 ha", label: "Site at Kwa Falls", approved: false },
  { value: "10,030 t", label: "Lean beef a year at full scale", approved: false },
  { value: "6", label: "Mechanised stages, zero open grazing", approved: false },
  { value: "3", label: "Market regions", approved: false },
];

export const impactStats: Stat[] = [
  { value: "Up to 450", label: "Direct jobs by Year 5", approved: false },
  { value: "Up to 2,400", label: "Farming households supplying the project", approved: false },
];
