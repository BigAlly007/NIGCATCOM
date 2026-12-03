import type { NavItem } from "./types";

export const names = {
  company: "NIGCATCOM",
  legalName: "NIGCATCOM Limited",
  programme: "CATCOM",
  project: "CCATCOM",
  projectLong: "Cross River Cattle to Commerce",
} as const;

export const site = {
  title: `${names.company}: Nigeria Cattle to Commerce`,
  description:
    "NIGCATCOM is developing integrated cattle-to-commerce projects, starting with the Cross River Cattle to Commerce project in Calabar, Cross River State.",
  location: "Calabar, Odukpani and Akamkpa, Cross River State",
  // Hard-coded rather than computed: cacheComponents forbids new Date() in prerendered output.
  copyrightYear: 2026,
} as const;

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Partners", href: "/partners" },
  { label: "News", href: "/news" },
];

export const requestPresentation = {
  label: "Request the presentation",
  href: "/contact?topic=presentation#form",
} as const;

/** Footer link columns, as in the template: a heading over one or more lists. */
export const footerColumns: { heading: string; lists: NavItem[][] }[] = [
  {
    heading: "Pages",
    lists: [
      [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Projects", href: "/projects" },
        { label: "How it works", href: "/how-it-works" },
        { label: "Partners", href: "/partners" },
        { label: "News", href: "/news" },
      ],
      [
        { label: "Impact", href: "/impact" },
        { label: "Gallery", href: "/gallery" },
        { label: "Investors", href: "/investors" },
        { label: "Contact", href: "/contact" },
      ],
    ],
  },
  {
    heading: "Projects",
    lists: [
      [
        { label: "All projects", href: "/projects" },
        { label: "Cross River (CCATCOM)", href: "/projects/ccatcom" },
      ],
    ],
  },
];

/** Only the secretariat contact the sponsor approves for publication goes here.
 *  null renders as a visible "awaiting sponsor" placeholder. */
export const secretariat: { address: string | null; email: string | null; phone: string | null } = {
  address: "No. 20, Phase 2, Sani Zangon Daura Estate, Abuja",
  email: null,
  phone: null,
};
