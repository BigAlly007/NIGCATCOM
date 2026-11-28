import type { Metadata } from "next";
import Link from "next/link";
import { partners } from "@/content/partners";
import { names, secretariat, site } from "@/content/site";
import { team } from "@/content/team";
import { Chain } from "@/components/home/Chain";
import { InvestorCta } from "@/components/home/InvestorCta";
import { Management } from "@/components/home/Management";
import { Partners } from "@/components/home/Partners";
import { Pillars } from "@/components/home/Pillars";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { FactSection, type Fact } from "@/components/ui/FactSection";

export const metadata: Metadata = {
  title: "About",
  description: `${names.legalName} promotes the ${names.programme} programme: integrated beef value chains in Nigeria.`,
};

const facts: Fact[] = [
  { label: "Company", value: names.legalName },
  {
    label: "Programme",
    value: `${names.programme}: integrated beef value chains from feed crops and breeding herd to export-grade packed beef`,
  },
  {
    label: "First project",
    value: (
      <Link href="/projects/ccatcom" className="text-accent underline-offset-4 hover:underline">
        {names.projectLong} ({names.project}), {site.location}
      </Link>
    ),
  },
  { label: "Directors", value: team.map((p) => p.name).join(", ") },
  ...(secretariat.address ? [{ label: "Office", value: secretariat.address }] : []),
];

export default function AboutPage() {
  return (
    <>
      <Header current="/about" />
      <main id="main">
        <PageHero
          id="about-title"
          title={`About ${names.company}`}
          intro={`${names.legalName} promotes the ${names.programme} programme: integrated beef value chains that run from feed crops and breeding herd to export-grade packed beef.`}
        />
        <FactSection id="company-heading" heading="The company at a glance." facts={facts} />
        <Management />
        <Chain />
        <Pillars />
        <Partners partners={partners} />
        <InvestorCta />
      </main>
      <Footer />
    </>
  );
}
