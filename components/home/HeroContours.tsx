import { hero } from "@/content/home";
import { requestPresentation } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { CowContours } from "@/components/ui/CowContours";
import { TextLink } from "@/components/ui/TextLink";

export function HeroContours() {
  return (
    <section data-tone="dark" aria-labelledby="hero-heading" className="has-contours relative isolate overflow-hidden bg-forest pt-40 pb-28 text-white sm:pt-48 lg:pt-72 lg:pb-52">
      <CowContours />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest/40 via-forest/20 to-transparent" />

      <Container>
        {/* Headline, line and links rise in sequence; the underline then draws in. */}
        <div className="max-w-[1074px]">
          <h1 id="hero-heading" className="animate-rise text-display tracking-[-0.01em] text-white">
            {hero.headline}{" "}
            <span className="relative inline-block whitespace-nowrap">
              {hero.headlineEmphasis}
              <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[3px] origin-left animate-draw bg-gradient-to-r from-accent via-sun to-ember [animation-delay:650ms]" />
            </span>
          </h1>
          <p className="mt-6 max-w-[41rem] animate-rise text-lead text-rule [animation-delay:180ms]">{hero.supporting}</p>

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
