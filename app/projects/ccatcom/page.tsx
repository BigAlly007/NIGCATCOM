import type { Metadata } from "next";
import { featuredProject } from "@/content/home";
import { partners } from "@/content/partners";
import { names, site } from "@/content/site";
import { headlineStats } from "@/content/stats";
import { Chain } from "@/components/home/Chain";
import { InvestorCta } from "@/components/home/InvestorCta";
import { Partners } from "@/components/home/Partners";
import { Pillars } from "@/components/home/Pillars";
import { Results } from "@/components/home/Results";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { FactSection, type Fact } from "@/components/ui/FactSection";

export const metadata: Metadata = {
  title: `${names.projectLong} (${names.project})`,
  description: featuredProject.body,
};

// Operational facts from the CCATCOM Business Executive Summary (Nov 2026).
// Financial terms in that document are confidential and never published here.
const facts: Fact[] = [
  { label: "Industrial site", value: "AIH-SAPZ Cross River, Adiabo, Odukpani LGA, Calabar: abattoir, processing, feed mills and cold chain" },
  { label: "Odukpani parcel", value: "1,000 ha at Ikot Ukpa, Qua Clan: feedlots and grain farmland" },
  { label: "Akamkpa parcel", value: "2,000 ha at Mkpot 1, between the Nnem and Akpagi Rivers: irrigated fodder" },
  { label: "Export logistics", value: "About 20 km to the Port of Calabar and 15 km to Margaret Ekpo International Airport" },
  { label: "Programme", value: `${names.programme}, sponsored by ${names.legalName}` },
  { label: "Operating partner", value: "MeatCo Namibia, through MeatCo Nigeria Limited (heads of terms agreed)" },
  { label: "Herd genetics", value: "Sokoto Gudali crossed with Aberdeen Angus, through World Wide Sires" },
  { label: "Timeline", value: "First domestic off-take in month 15 and first export sale in month 33 after financial close" },
  { label: "Stage", value: "Planned; raising finance" },
];

export default function CcatcomPage() {
  return (
    <>
      <Header current="/projects" />
      <main id="main">
        <PageHero id="project-title" title={names.projectLong} intro={featuredProject.body}>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-rule">
            <span className="rounded-tag border border-sun/60 px-2 py-0.5 text-[0.85rem] font-semibold text-sun">{featuredProject.stage}</span>
            <span>{site.location}</span>
          </p>
        </PageHero>

        <FactSection id="overview-heading" heading="The project at a glance." facts={facts} />

        <Chain />
        <Results stats={headlineStats} />
        <Pillars />
        <Partners partners={partners} />
        <InvestorCta />
      </main>
      <Footer />
    </>
  );
}
