import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { CowContours } from "@/components/ui/CowContours";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = { title: "Page not found" };

/** "404 Not Found" template: light page, faint contour pattern, centred message. */
export default function NotFound() {
  return (
    <>
      <Header current="" startsLight />
      <main id="main">
        <section aria-labelledby="nf-title" className="has-contours relative isolate flex min-h-[860px] items-center overflow-hidden bg-surface pt-40 pb-24 lg:min-h-[962px]">
          {/* The contour art is white; inverted it reads as faint grey on the light page. */}
          <CowContours className="h-[120%] invert opacity-[0.07]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-surface/50 via-surface/15 to-transparent" />

          <Container className="flex flex-col items-center text-center">
            <p aria-hidden className="text-[clamp(6rem,12vw,11rem)] leading-[1.24] text-ink">
              404
            </p>
            <h1 id="nf-title" className="text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.4]">
              Page not found
            </h1>
            <p className="mt-5 max-w-[33rem] text-lead text-muted">
              The page you are looking for may have moved, or it has not been published yet.
            </p>
            <div className="mt-10">
              <TextLink href="/">Go back to home</TextLink>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
