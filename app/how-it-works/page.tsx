import type { Metadata } from "next";
import Link from "next/link";
import { chain, chainIntro } from "@/content/home";
import { partners } from "@/content/partners";
import { headlineStats } from "@/content/stats";
import { InvestorCta } from "@/components/home/InvestorCta";
import { Pillars } from "@/components/home/Pillars";
import { Results } from "@/components/home/Results";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "How it works",
  description: "The six mechanised stages of the CATCOM chain, from field to traceability, and the partners behind each.",
};

const statusOf = (name: string) => partners.find((p) => p.name === name);

export default function HowItWorksPage() {
  return (
    <>
      <Header current="/how-it-works" />
      <main id="main">
        <PageHero id="how-title" title="How it works" intro={`${chainIntro.heading} ${chainIntro.body}`} />

        <section aria-label="The six stages" className="bg-surface py-20 lg:py-[140px]">
          <Container>
            <ol data-reveal-stagger className="border-t border-rule">
              {chain.map((stage, i) => (
                <li key={stage.title} className="grid gap-6 border-b border-rule py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-24 lg:py-16">
                  <div>
                    <span className="text-[1.25rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="mt-2 text-heading">{stage.title}</h2>
                  </div>
                  <div className="lg:pt-9">
                    <p className="max-w-[40rem] text-lead text-muted">{stage.summary}</p>
                    {stage.partners && (
                      <ul className="mt-8 space-y-3">
                        {stage.partners.map((name) => {
                          const p = statusOf(name);
                          return (
                            <li key={name} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-l-2 border-accent pl-4">
                              <span className="font-medium text-ink">{name}</span>
                              {p && <span className="text-[0.9rem] text-muted">{p.role}</span>}
                              {p && (
                                <span className="rounded-tag border border-accent/40 px-2 py-0.5 text-[0.78rem] font-semibold text-accent">{p.status}</span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-12 text-muted">
              Every partner&rsquo;s role and status is listed on the{" "}
              <Link href="/partners" className="text-accent underline-offset-4 hover:underline">
                Partners
              </Link>{" "}
              page.
            </p>
          </Container>
        </section>

        <Results stats={headlineStats} />
        <Pillars />
        <InvestorCta />
      </main>
      <Footer />
    </>
  );
}
