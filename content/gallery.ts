// Real photographs supplied by the team, exported to /public/gallery at 1600px.
// They are evidence, so captions must say who, what and when. A caption of null
// renders as "Caption awaiting sponsor" and fails a production build
// (lib/content-checks.ts) until it is filled in. Never caption from guesswork.

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  /** Describes what is visible, for screen readers. Names nobody. */
  alt: string;
  caption: string | null;
};

export const galleryIntro = {
  heading: "In pictures",
  body: "Signings, meetings and conferences as the project moves towards financial close.",
};

export const gallery: GalleryPhoto[] = [
  {
    src: "/gallery/signing-group.jpg",
    width: 1600,
    height: 1200,
    alt: "Five people stand together in an office after a signing.",
    caption: null,
  },
  {
    src: "/gallery/signing-desk.jpg",
    width: 1600,
    height: 1200,
    alt: "Three people sign documents across an office desk.",
    caption: null,
  },
  {
    src: "/gallery/courtesy-visit-handshake.jpg",
    width: 1600,
    height: 1067,
    alt: "Two people shake hands in a formal reception room with flags behind them.",
    caption: null,
  },
  {
    src: "/gallery/signing-documents.jpg",
    width: 1600,
    height: 1200,
    alt: "One person signs a document while another reviews papers alongside.",
    caption: null,
  },
  {
    src: "/gallery/courtesy-visit-group.jpg",
    width: 1600,
    height: 1065,
    alt: "Four people stand together in a formal reception room.",
    caption: null,
  },
  {
    src: "/gallery/africand-2026.jpg",
    width: 1080,
    height: 720,
    alt: "Four delegates stand in front of the AfriCAND 2026 conference banner.",
    // Event name is printed on the banner; date and names still to confirm.
    caption: "At the AfriCAND 2026 U.S.-Africa Trade and Investment Conference & Expo.",
  },
  {
    src: "/gallery/signing-review.jpg",
    width: 1600,
    height: 1200,
    alt: "Documents are reviewed and signed at an office desk.",
    caption: null,
  },
  {
    src: "/gallery/investment-conference.jpg",
    width: 1200,
    height: 1600,
    alt: "Delegates talk in the foyer of an investment conference.",
    caption: null,
  },
  {
    src: "/gallery/africand-2026-networking.jpg",
    width: 1080,
    height: 720,
    alt: "Delegates talk outside the AfriCAND 2026 conference venue.",
    caption: "Delegates meet at AfriCAND 2026.",
  },
];
