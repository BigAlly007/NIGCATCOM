import { about } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function About() {
  return (
    <section aria-labelledby="about-heading" className="bg-surface py-24 lg:py-[17.5rem]">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-24">
        <SectionHeading id="about-heading">
          {about.heading}
        </SectionHeading>
        <div className="lg:pt-10">
          <p className="max-w-[40rem] text-lead text-muted">{about.body}</p>
          <div className="mt-12 lg:mt-20">
            <TextLink href={about.cta.href}>{about.cta.label}</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
