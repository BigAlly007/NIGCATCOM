import { hero, heroSlides } from "@/content/home";
import { requestPresentation } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { HeroSlides } from "./HeroSlides";
import { Words } from "@/components/motion/Words";
import { TextLink } from "@/components/ui/TextLink";

/** Photo-carousel hero. The previous contour-pattern version is kept in
 *  HeroContours.tsx; swap it back in app/page.tsx to revert. */
export function Hero() {
  return (
    <section data-tone="dark" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-ink pt-40 pb-40 text-white sm:pt-48 lg:pt-72 lg:pb-60">
      <HeroSlides slides={heroSlides} />

      <Container>
        {/* Headline, line and links rise in sequence; the underline then draws in. */}
        <div data-hero-out className="max-w-[1074px]">
          <h1 id="hero-heading" data-split className="text-display tracking-[-0.01em] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.35)]">
            <Words>{hero.headline}</Words>{" "}
            <span className="relative inline-block whitespace-nowrap">
              <Words>{hero.headlineEmphasis}</Words>
              <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[3px] origin-left animate-draw bg-gradient-to-r from-accent via-sun to-ember [animation-delay:650ms]" />
            </span>
          </h1>
          <p className="mt-6 max-w-[41rem] animate-rise text-lead text-white/90 [animation-delay:180ms] [text-shadow:0_1px_12px_rgb(0_0_0/0.45)]">{hero.supporting}</p>

          <div className="mt-14 flex animate-rise flex-wrap gap-x-16 gap-y-6 [animation-delay:340ms] lg:mt-[4.5rem]">
            <TextLink href={requestPresentation.href} tone="dark">
              {requestPresentation.label}
            </TextLink>
            <TextLink href="/projects/ccatcom" tone="dark">
              Read the project summary
            </TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
