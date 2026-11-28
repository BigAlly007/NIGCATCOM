import type { Metadata } from "next";
import { Suspense } from "react";
import { contactIntro, locations, locationsIntro } from "@/content/contact";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { CowContours } from "@/components/ui/CowContours";
import { SplitIntro } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the NIGCATCOM project secretariat or request the project presentation.",
};

const directions = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function ContactPage() {
  return (
    <>
      <Header current="/contact" />
      <main id="main">
        {/* "Contact V1" hero: heading left, underline form right. */}
        <section data-tone="dark" aria-labelledby="contact-title" className="has-contours relative isolate overflow-hidden bg-forest pt-36 pb-24 text-white lg:pt-[272px] lg:pb-[200px]">
          <CowContours className="h-[120%] opacity-[0.1]" />
          <Container className="grid gap-16 lg:grid-cols-[538fr_546fr] lg:gap-[136px]">
            <div>
              <span aria-hidden className="block h-0.5 w-32 bg-sun" />
              <h1 id="contact-title" className="mt-8 text-display tracking-[-0.01em] text-white">
                {contactIntro.heading}
              </h1>
              <p className="mt-5 max-w-[34rem] text-lead text-rule">{contactIntro.body}</p>
            </div>

            <div id="form">
              <Suspense>
                <ContactForm />
              </Suspense>
            </div>
          </Container>
        </section>

        <section aria-labelledby="locations-heading" className="bg-surface py-24 lg:py-[200px]">
          <Container>
            <SplitIntro id="locations-heading" heading={locationsIntro.heading} body={locationsIntro.body} />

            <ul data-reveal-stagger className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-2">
              {locations.map((loc) => (
                <li key={loc.name} className="flex flex-col bg-card p-8 sm:p-12">
                  <p className="text-[0.95rem] text-muted">{loc.label}</p>
                  <h3 className="mt-2 text-[2.2rem] leading-[1.4]">{loc.name}</h3>
                  <dl className="mt-8 space-y-8">
                    <div>
                      <dt className="text-[1.2rem] font-medium text-ink">Address</dt>
                      <dd className="mt-1 text-lead text-muted">{loc.address}</dd>
                    </div>
                    {loc.email && (
                      <div>
                        <dt className="text-[1.2rem] font-medium text-ink">Email</dt>
                        <dd className="mt-1 text-lead text-muted">
                          <a href={`mailto:${loc.email}`} className="hover:text-accent">
                            {loc.email}
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div className="mt-12 lg:mt-auto lg:pt-16">
                    <TextLink href={directions(loc.address)}>Get directions</TextLink>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
