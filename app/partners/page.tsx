import type { Metadata } from "next";
import { partnersIntro } from "@/content/home";
import { partners } from "@/content/partners";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { PartnerGrid } from "@/components/partners/PartnerGrid";

export const metadata: Metadata = {
  title: "Partners",
  description: "The consortium and partners behind the CATCOM programme, each with its role and current status.",
};

export default function PartnersPage() {
  return (
    <>
      <Header current="/partners" />
      <main id="main">
        <PageHero id="partners-title" title={partnersIntro.heading} intro={partnersIntro.body} />
        <section aria-label="Partner list" className="bg-surface py-20 lg:py-28">
          <Container>
            <PartnerGrid partners={partners} />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
