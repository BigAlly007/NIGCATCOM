import type { TeamMember } from "./types";

// Names and titles only, by the owner's decision: personal phone numbers and
// emails stay off the public site. Bios are still to come from each director.
// Portraits are 800×1000 (4:5) crops of the photos the team supplied.

export const managementIntro = {
  heading: "Management",
  body: "The directors responsible for NIGCATCOM and the CATCOM programme.",
};

export const team: TeamMember[] = [
  { name: "Annabel Kamuche", role: "Director", portrait: "/team/annabel-kamuche.jpg" },
  { name: "Omenta Ihemadu", role: "Director", portrait: "/team/omenta-ihemadu.jpg" },
  { name: "Masomah Fwa-Zidon", role: "Director", portrait: "/team/masomah-fwa-zidon.jpg" },
];
