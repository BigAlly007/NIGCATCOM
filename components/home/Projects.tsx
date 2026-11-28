import { featuredProject, projectsIntro } from "@/content/home";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SplitIntro } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function Projects() {
  const hasMap = featuredProject.map.kind !== "missing";
  return (
    <section aria-labelledby="projects-heading" className="bg-card py-24 lg:py-[17.5rem]">
      <Container>
        <SplitIntro id="projects-heading" heading={projectsIntro.heading} body={projectsIntro.body} />

        <article data-reveal className={`mt-16 grid overflow-hidden rounded-card border border-rule bg-white lg:mt-24 ${hasMap ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
          {/* The corridor map is the site's most distinctive visual; give it room. */}
          <ImageSlot image={featuredProject.map} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/3] rounded-none! lg:aspect-auto lg:min-h-[32rem]" />

          <div className="flex flex-col p-6 sm:p-10 lg:p-14">
            <span className="self-start rounded-tag border border-rule px-2 py-0.5 text-[0.8rem] font-medium text-muted">{featuredProject.stage}</span>
            <h3 className="mt-6 text-[1.75rem] leading-tight sm:text-[2rem]">{featuredProject.name}</h3>
            <p className="mt-3 flex items-center gap-2 text-muted">
              <PinIcon />
              {site.location}
            </p>
            <p className="mt-6 max-w-[44rem] text-text">{featuredProject.body}</p>
            <div className="mt-10 lg:mt-auto lg:pt-10">
              <TextLink href={featuredProject.cta.href} size="md">
                {featuredProject.cta.label}
              </TextLink>
            </div>
          </div>
        </article>

        <div className="mt-16 flex justify-center lg:mt-24">
          <TextLink href="/projects">View all projects</TextLink>
        </div>
      </Container>
    </section>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0 text-accent">
      <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
