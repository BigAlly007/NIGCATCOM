import { secretariat } from "./site";

export const contactIntro = {
  heading: "Get in touch",
  body: "Lenders, investors, partners and journalists can reach the project secretariat here. Every enquiry is answered by the team.",
};

/** Enquiry topics. "presentation" is preselected by every "Request the presentation" link. */
export const enquiryTopics = [
  { value: "general", label: "General enquiry" },
  { value: "presentation", label: "Request the presentation" },
  { value: "partnership", label: "Partnership" },
  { value: "press", label: "Press" },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]["value"];

export const locationsIntro = {
  heading: "Our locations",
  body: "The secretariat works from Abuja; the first project is planned for Calabar, Odukpani and Akamkpa in Cross River State.",
};

export const locations: { name: string; label: string; address: string; email: string | null }[] = [
  {
    name: "Abuja",
    label: "Project secretariat",
    address: secretariat.address ?? "",
    email: secretariat.email,
  },
  {
    name: "Calabar",
    label: "Industrial site (planned)",
    address: "AIH-SAPZ Cross River, Adiabo, Odukpani LGA, Calabar, Cross River State",
    email: null,
  },
];
