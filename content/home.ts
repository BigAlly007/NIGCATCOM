import type { ChainStage, FeatureCard, NewsPost, SiteImage } from "./types";

// Homepage copy. Stage and card lines are drafts written from the partner roles
// and the content plan; confirm each against the investor deck before launch.

export const hero = {
  headline: "Nigerian beef, raised and packed to",
  /** Underlined in the hero, as the template underlines its last phrase. */
  headlineEmphasis: "export standard.",
  supporting:
    "NIGCATCOM is developing integrated cattle-to-commerce projects, starting at Kwa Falls in Cross River State.",
};

/** Hero carousel: real photographs only. caption is shown on the slide only
 *  once it is confirmed (who, what, when); null shows no caption. */
export const heroSlides: { src: string; alt: string; caption: string | null }[] = [
  { src: "/gallery/signing-group.jpg", alt: "Five people stand together in an office after a signing.", caption: "The NIGCATCOM team and partners after the agreement signing" },
  { src: "/gallery/courtesy-visit-handshake.jpg", alt: "Two people shake hands in a formal reception room with flags behind them.", caption: "A courtesy visit by the NIGCATCOM team" },
  { src: "/gallery/africand-2026.jpg", alt: "Four delegates stand in front of the AfriCAND 2026 conference banner.", caption: "AfriCAND 2026, U.S.-Africa Trade and Investment Conference & Expo" },
  { src: "/gallery/signing-desk.jpg", alt: "Three people sign documents across an office desk.", caption: "Project documents being signed" },
  { src: "/gallery/africand-2026-networking.jpg", alt: "Delegates talk outside the AfriCAND 2026 conference venue.", caption: "Delegates at AfriCAND 2026" },
];

export const about = {
  heading: "One company, one chain from feed to packed beef.",
  body: "NIGCATCOM Limited promotes the CATCOM programme: integrated beef value chains that run from feed crops and breeding herd to export-grade packed beef. Its first project is Cross River Cattle to Commerce (CCATCOM) at Kwa Falls, Akamkpa LGA, Cross River State.",
  cta: { label: "About NIGCATCOM", href: "/about" },
};

export const projectsIntro = {
  heading: "Projects",
  body: "CATCOM is designed to be repeated state by state. Cross River is the first project.",
};

export const resultsIntro = {
  heading: "At full scale",
  body: "These are planning targets for the Cross River project at full scale, not current output. The project is pre-operational.",
};

export const chainIntro = {
  heading: "Every stage from field to cold truck will be mechanised.",
  body: "Six linked stages are designed to keep feed, cattle and beef within one operation, with zero open grazing.",
};

export const partnersIntro = {
  heading: "Consortium and partners",
  body: "Each relationship is described at its actual stage, from signed memoranda of understanding to scope still being defined.",
};

export const chain: ChainStage[] = [
  {
    title: "Field",
    partners: ["DGS (Data Agri Solution)", "Netafim"],
    summary: "Maize, sorghum and soybean will be grown on site under supervised cultivation and precision irrigation.",
    image: { kind: "missing", brief: "Stock photo: maize or sorghum field" },
  },
  {
    title: "Feed mill",
    partners: ["Goyum Group"],
    summary: "Harvested crops will be milled into balanced rations for the herd.",
    image: { kind: "missing", brief: "Stock photo: feed mill or grain handling" },
  },
  {
    title: "Feedlot",
    partners: ["Birmingham Royale", "Worldwide Sires Inc."],
    summary: "Cattle will be finished in managed pens rather than on open range.",
    image: { kind: "missing", brief: "Stock photo: cattle at a feedlot" },
  },
  {
    title: "Abattoir",
    partners: ["MeatCo Namibia", "Nicert Expert Consulting"],
    summary: "Processing and packing are designed to meet export standards.",
    image: { kind: "missing", brief: "Stock photo: meat processing hall" },
  },
  {
    title: "Cold chain",
    summary: "Chilled and frozen beef will move to market in refrigerated transport.",
    image: { kind: "missing", brief: "Stock photo: refrigerated truck" },
  },
  {
    title: "Traceability",
    partners: ["Megacorp Nigeria Limited (NAITS)"],
    summary: "Each animal will be identified and tracked from the herd to the pack.",
    image: { kind: "missing", brief: "Stock photo: cattle ear tag or scanner" },
  },
];

export const featuredProject = {
  name: "Cross River Cattle to Commerce (CCATCOM)",
  stage: "Planned",
  body: "CCATCOM will bring feed crops, the breeding herd, a feedlot and an export-grade processing plant together on one site, with MeatCo Namibia as operating partner.",
  cta: { label: "Read the project summary", href: "/projects/ccatcom" },
  map: { kind: "missing", brief: "Corridor map, redrawn from the deck in the site palette" } satisfies SiteImage,
};

export const pillarsIntro = {
  heading: "The herd, the plant and the markets are planned as one operation.",
  body: "Each part is designed around the others, so that cattle are bred, finished and packed for the markets they will serve.",
};

export const pillars: FeatureCard[] = [
  {
    title: "The herd",
    summary: "Sokoto Gudali cattle crossed with Aberdeen Angus genetics, bred for local conditions and lean yield.",
    image: { kind: "missing", brief: "Stock photo: Sokoto Gudali or crossbred cattle" },
  },
  {
    title: "The plant",
    summary: "An abattoir and packing plant designed to export standard, to be run with MeatCo Namibia.",
    image: { kind: "missing", brief: "Stock photo: modern processing facility (not captioned as the plant)" },
  },
  {
    title: "The markets",
    summary: "Nigeria, West and Central Africa, and the Middle East and North Africa.",
    image: { kind: "missing", brief: "Market map redrawn in the site palette" },
  },
];

export const impactIntro = {
  heading: "The project is designed to create work on the site and income around it.",
  body: "Farming households are planned to supply feed crops and cattle, and the Host Community Trust is planned to hold a community interest in the project.",
};

// One post per milestone. The three photographed events (November 2026) carry
// the WhatsApp dates the photos arrived with; dateConfirmed stays false until the
// sponsor confirms the event date, and a production build fails until then.
// The September signing-day posts have no photos yet.
export const news: NewsPost[] = [
  {
    slug: "africand-2026",
    category: "Conference",
    date: "2026-11-20",
    dateConfirmed: false,
    title: "NIGCATCOM at AfriCAND 2026",
    summary: "The team joined delegates at the U.S.-Africa Trade and Investment Conference & Expo.",
    image: {
      kind: "real",
      src: "/gallery/africand-2026.jpg",
      alt: "Four delegates stand in front of the AfriCAND 2026 conference banner.",
      caption: "At the AfriCAND 2026 U.S.-Africa Trade and Investment Conference & Expo.",
    },
  },
  {
    slug: "courtesy-visit-november-2026",
    category: "Meeting",
    date: "2026-11-19",
    dateConfirmed: false,
    title: "Courtesy visit",
    summary: "The NIGCATCOM team paid a courtesy visit as part of its engagement on the CATCOM programme.",
    image: {
      kind: "real",
      src: "/gallery/courtesy-visit-handshake.jpg",
      alt: "Two people shake hands in a formal reception room with flags behind them.",
      caption: "Greetings during a courtesy visit by the NIGCATCOM team.",
    },
  },
  {
    slug: "signing-november-2026",
    category: "Signing",
    date: "2026-11-17",
    dateConfirmed: false,
    title: "Agreement signing",
    summary: "The NIGCATCOM team and partners reviewed and signed agreements for the project.",
    image: {
      kind: "real",
      src: "/gallery/signing-group.jpg",
      alt: "Five people stand together in an office after a signing.",
      caption: "The NIGCATCOM team and partners after the agreement signing.",
    },
  },
  {
    slug: "signing-21-september-2026",
    category: "Signing",
    date: "2026-09-21",
    title: "Memoranda of understanding signed on 21 September 2026",
    summary: "NIGCATCOM signed memoranda of understanding with project partners.",
    image: { kind: "missing", brief: "Real photo: signing ceremony, 21 September 2026" },
  },
  {
    slug: "signing-18-september-2026",
    category: "Signing",
    date: "2026-09-18",
    title: "Memoranda of understanding signed on 18 September 2026",
    summary: "NIGCATCOM signed memoranda of understanding with project partners.",
    image: { kind: "missing", brief: "Real photo: signing ceremony, 18 September 2026" },
  },
  {
    slug: "signing-11-september-2026",
    category: "Signing",
    date: "2026-09-11",
    title: "Memoranda of understanding signed on 11 September 2026",
    summary: "NIGCATCOM signed memoranda of understanding with project partners.",
    image: { kind: "missing", brief: "Real photo: signing ceremony, 11 September 2026" },
  },
];

export const investorCta = {
  heading: "Lenders and investors can request the full project presentation.",
};
