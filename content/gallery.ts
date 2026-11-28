// Real photographs supplied by the team, exported to /public/gallery at 1600px.
// Captions describe only what the photo shows (no names, no unconfirmed dates);
// add who/what/when details once the sponsor confirms them.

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
    caption: "The NIGCATCOM team and partners after the agreement signing.",
  },
  {
    src: "/gallery/signing-desk.jpg",
    width: 1600,
    height: 1200,
    alt: "Three people sign documents across an office desk.",
    caption: "Project documents being signed.",
  },
  {
    src: "/gallery/courtesy-visit-handshake.jpg",
    width: 1600,
    height: 1067,
    alt: "Two people shake hands in a formal reception room with flags behind them.",
    caption: "Greetings during a courtesy visit by the NIGCATCOM team.",
  },
  {
    src: "/gallery/signing-documents.jpg",
    width: 1600,
    height: 1200,
    alt: "One person signs a document while another reviews papers alongside.",
    caption: "Reviewing and signing project documents.",
  },
  {
    src: "/gallery/courtesy-visit-group.jpg",
    width: 1600,
    height: 1065,
    alt: "Four people stand together in a formal reception room.",
    caption: "The NIGCATCOM team on a courtesy visit.",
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
    caption: "Documents reviewed at the signing session.",
  },
  {
    src: "/gallery/investment-conference.jpg",
    width: 1200,
    height: 1600,
    alt: "Delegates talk in the foyer of an investment conference.",
    caption: "Delegates at an investment conference in Calabar, Cross River State, 2026.",
  },
  {
    src: "/gallery/africand-2026-networking.jpg",
    width: 1080,
    height: 720,
    alt: "Delegates talk outside the AfriCAND 2026 conference venue.",
    caption: "Delegates meet at AfriCAND 2026.",
  },
];
