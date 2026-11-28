// Every photograph the team supplied, grouped by event. Generated from the
// original WhatsApp export (kept outside public/) by an export script; images are
// 1400px JPEGs in /public/gallery/<event>/. An event caption of null renders as
// "Caption awaiting sponsor" and fails a production build until it is filled in.

export type EventPhoto = { src: string; width: number; height: number; alt: string };

export type PhotoEvent = {
  slug: string;
  title: string;
  /** Who, what and when. null until the sponsor supplies it. */
  caption: string | null;
  photos: EventPhoto[];
};

export const photoEvents: PhotoEvent[] = [
  {
    "slug": "signing",
    "title": "Agreement signing",
    "caption": "The NIGCATCOM team and partners reviewing and signing project agreements.",
    "photos": [
      {
        "src": "/gallery/signing/01.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 1 of 61."
      },
      {
        "src": "/gallery/signing/02.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 2 of 61."
      },
      {
        "src": "/gallery/signing/03.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 3 of 61."
      },
      {
        "src": "/gallery/signing/04.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 4 of 61."
      },
      {
        "src": "/gallery/signing/05.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 5 of 61."
      },
      {
        "src": "/gallery/signing/06.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 6 of 61."
      },
      {
        "src": "/gallery/signing/07.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 7 of 61."
      },
      {
        "src": "/gallery/signing/08.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 8 of 61."
      },
      {
        "src": "/gallery/signing/09.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 9 of 61."
      },
      {
        "src": "/gallery/signing/10.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 10 of 61."
      },
      {
        "src": "/gallery/signing/11.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 11 of 61."
      },
      {
        "src": "/gallery/signing/12.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 12 of 61."
      },
      {
        "src": "/gallery/signing/13.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 13 of 61."
      },
      {
        "src": "/gallery/signing/14.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 14 of 61."
      },
      {
        "src": "/gallery/signing/15.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 15 of 61."
      },
      {
        "src": "/gallery/signing/16.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 16 of 61."
      },
      {
        "src": "/gallery/signing/17.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 17 of 61."
      },
      {
        "src": "/gallery/signing/18.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 18 of 61."
      },
      {
        "src": "/gallery/signing/19.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 19 of 61."
      },
      {
        "src": "/gallery/signing/20.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 20 of 61."
      },
      {
        "src": "/gallery/signing/21.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 21 of 61."
      },
      {
        "src": "/gallery/signing/22.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 22 of 61."
      },
      {
        "src": "/gallery/signing/23.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 23 of 61."
      },
      {
        "src": "/gallery/signing/24.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 24 of 61."
      },
      {
        "src": "/gallery/signing/25.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 25 of 61."
      },
      {
        "src": "/gallery/signing/26.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 26 of 61."
      },
      {
        "src": "/gallery/signing/27.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 27 of 61."
      },
      {
        "src": "/gallery/signing/28.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 28 of 61."
      },
      {
        "src": "/gallery/signing/29.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 29 of 61."
      },
      {
        "src": "/gallery/signing/30.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 30 of 61."
      },
      {
        "src": "/gallery/signing/31.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 31 of 61."
      },
      {
        "src": "/gallery/signing/32.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 32 of 61."
      },
      {
        "src": "/gallery/signing/33.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 33 of 61."
      },
      {
        "src": "/gallery/signing/34.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 34 of 61."
      },
      {
        "src": "/gallery/signing/35.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 35 of 61."
      },
      {
        "src": "/gallery/signing/36.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 36 of 61."
      },
      {
        "src": "/gallery/signing/37.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 37 of 61."
      },
      {
        "src": "/gallery/signing/38.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 38 of 61."
      },
      {
        "src": "/gallery/signing/39.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 39 of 61."
      },
      {
        "src": "/gallery/signing/40.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 40 of 61."
      },
      {
        "src": "/gallery/signing/41.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 41 of 61."
      },
      {
        "src": "/gallery/signing/42.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 42 of 61."
      },
      {
        "src": "/gallery/signing/43.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 43 of 61."
      },
      {
        "src": "/gallery/signing/44.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 44 of 61."
      },
      {
        "src": "/gallery/signing/45.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 45 of 61."
      },
      {
        "src": "/gallery/signing/46.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 46 of 61."
      },
      {
        "src": "/gallery/signing/47.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 47 of 61."
      },
      {
        "src": "/gallery/signing/48.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 48 of 61."
      },
      {
        "src": "/gallery/signing/49.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 49 of 61."
      },
      {
        "src": "/gallery/signing/50.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 50 of 61."
      },
      {
        "src": "/gallery/signing/51.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 51 of 61."
      },
      {
        "src": "/gallery/signing/52.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 52 of 61."
      },
      {
        "src": "/gallery/signing/53.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 53 of 61."
      },
      {
        "src": "/gallery/signing/54.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 54 of 61."
      },
      {
        "src": "/gallery/signing/55.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 55 of 61."
      },
      {
        "src": "/gallery/signing/56.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 56 of 61."
      },
      {
        "src": "/gallery/signing/57.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 57 of 61."
      },
      {
        "src": "/gallery/signing/58.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 58 of 61."
      },
      {
        "src": "/gallery/signing/59.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 59 of 61."
      },
      {
        "src": "/gallery/signing/60.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 60 of 61."
      },
      {
        "src": "/gallery/signing/61.jpg",
        "width": 1400,
        "height": 1050,
        "alt": "At the agreement signing, photo 61 of 61."
      }
    ]
  },
  {
    "slug": "courtesy-visit",
    "title": "Courtesy visit",
    "caption": "A courtesy visit by the NIGCATCOM team.",
    "photos": [
      {
        "src": "/gallery/courtesy-visit/01.jpg",
        "width": 1400,
        "height": 932,
        "alt": "At the courtesy visit, photo 1 of 6."
      },
      {
        "src": "/gallery/courtesy-visit/02.jpg",
        "width": 1400,
        "height": 934,
        "alt": "At the courtesy visit, photo 2 of 6."
      },
      {
        "src": "/gallery/courtesy-visit/03.jpg",
        "width": 1400,
        "height": 933,
        "alt": "At the courtesy visit, photo 3 of 6."
      },
      {
        "src": "/gallery/courtesy-visit/04.jpg",
        "width": 1400,
        "height": 933,
        "alt": "At the courtesy visit, photo 4 of 6."
      },
      {
        "src": "/gallery/courtesy-visit/05.jpg",
        "width": 1400,
        "height": 933,
        "alt": "At the courtesy visit, photo 5 of 6."
      },
      {
        "src": "/gallery/courtesy-visit/06.jpg",
        "width": 1400,
        "height": 932,
        "alt": "At the courtesy visit, photo 6 of 6."
      }
    ]
  },
  {
    "slug": "africand-2026",
    "title": "AfriCAND 2026",
    "caption": "At the AfriCAND 2026 U.S.-Africa Trade and Investment Conference & Expo.",
    "photos": [
      {
        "src": "/gallery/africand-2026/01.jpg",
        "width": 720,
        "height": 1080,
        "alt": "At AfriCAND 2026, photo 1 of 7."
      },
      {
        "src": "/gallery/africand-2026/02.jpg",
        "width": 1080,
        "height": 720,
        "alt": "At AfriCAND 2026, photo 2 of 7."
      },
      {
        "src": "/gallery/africand-2026/03.jpg",
        "width": 1080,
        "height": 720,
        "alt": "At AfriCAND 2026, photo 3 of 7."
      },
      {
        "src": "/gallery/africand-2026/04.jpg",
        "width": 1080,
        "height": 720,
        "alt": "At AfriCAND 2026, photo 4 of 7."
      },
      {
        "src": "/gallery/africand-2026/05.jpg",
        "width": 1080,
        "height": 720,
        "alt": "At AfriCAND 2026, photo 5 of 7."
      },
      {
        "src": "/gallery/africand-2026/06.jpg",
        "width": 1080,
        "height": 720,
        "alt": "At AfriCAND 2026, photo 6 of 7."
      },
      {
        "src": "/gallery/africand-2026/07.jpg",
        "width": 1080,
        "height": 720,
        "alt": "At AfriCAND 2026, photo 7 of 7."
      }
    ]
  },
  {
    "slug": "investment-conference",
    "title": "Investment conference",
    "caption": "Delegates at an investment conference in Calabar, Cross River State, 2026.",
    "photos": [
      {
        "src": "/gallery/investment-conference/01.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 1 of 7."
      },
      {
        "src": "/gallery/investment-conference/02.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 2 of 7."
      },
      {
        "src": "/gallery/investment-conference/03.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 3 of 7."
      },
      {
        "src": "/gallery/investment-conference/04.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 4 of 7."
      },
      {
        "src": "/gallery/investment-conference/05.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 5 of 7."
      },
      {
        "src": "/gallery/investment-conference/06.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 6 of 7."
      },
      {
        "src": "/gallery/investment-conference/07.jpg",
        "width": 1050,
        "height": 1400,
        "alt": "At the investment conference, photo 7 of 7."
      }
    ]
  }
];
