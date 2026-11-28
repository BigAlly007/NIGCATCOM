import { investorCta } from "@/content/home";
import { requestPresentation } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";

export function InvestorCta() {
  return (
    <section data-tone="dark" aria-labelledby="investor-heading" className="bg-forest py-24 text-white lg:py-40">
      <Container className="flex flex-col items-start gap-12 lg:flex-row lg:items-end lg:justify-between">
        <div data-reveal>
          <span aria-hidden className="reveal-line block h-0.5 w-32 bg-sun" />
          <h2 id="investor-heading" className="mt-8 max-w-[20ch] text-heading tracking-[-0.01em] text-white">
            {investorCta.heading}
          </h2>
        </div>
        <TextLink href={requestPresentation.href} tone="dark">
          {requestPresentation.label}
        </TextLink>
      </Container>
    </section>
  );
}
