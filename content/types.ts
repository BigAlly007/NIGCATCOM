/** Exact status phrases from the design guide's partner table. Adding a new
 *  phrase here is a publication decision, not a code change. */
export type PartnerStatus =
  | "Core investor"
  | "Heads of terms agreed"
  | "Proposed participation and land provision"
  | "Planned community interest in the project"
  | "Memorandum of understanding signed"
  | "Scope defined"
  | "Financial advisor"
  | "Project partner";

export type Partner = {
  name: string;
  role: string;
  status: PartnerStatus;
  /** Set only once the partner has given written permission to show its logo. */
  logoApproved: boolean;
  logo?: string;
};

export type Stat = {
  value: string;
  label: string;
  /** False until the sponsor approves the figure for publication. */
  approved: boolean;
};

/** A real photo is evidence and may carry a who/what/when caption; a stock photo
 *  must never be captioned or described as the project sites, the plant or the herd. */
export type SiteImage =
  | { kind: "real"; src: string; alt: string; caption: string }
  | { kind: "stock"; src: string; alt: string; licence: string }
  | { kind: "missing"; brief: string };

export type ChainStage = {
  title: string;
  summary: string;
  /** Partner names exactly as in content/partners.ts; their status shows beside them. */
  partners?: string[];
  image: SiteImage;
};

export type FeatureCard = {
  title: string;
  summary: string;
  image: SiteImage;
};

export type NewsPost = {
  slug: string;
  category: "Signing" | "Meeting" | "Conference" | "Milestone";
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** False until the sponsor confirms the event date. Omitted means confirmed. */
  dateConfirmed?: boolean;
  title: string;
  summary: string;
  image: SiteImage;
};

export type NavItem = { label: string; href: string };

export type TeamMember = {
  name: string;
  role: string;
  /** Path to a 4:5 portrait in /public. */
  portrait: string;
};
