import { pillars, pillarsIntro } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The template's "industries" section: heading and text left, items right. */
export function Pillars() {
  return (
    <section aria-labelledby="pillars-heading" className="bg-card py-24 lg:py-[17.5rem]">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-24">
        <div className="lg:sticky lg:top-16 lg:self-start">
          <SectionHeading id="pillars-heading">
            {pillarsIntro.heading}
          </SectionHeading>
          <p className="mt-6 max-w-[33rem] text-lead text-muted">{pillarsIntro.body}</p>
        </div>

        <ul data-reveal-stagger className="border-t border-rule">
          {pillars.map((card) => (
            <li key={card.title} className={`grid gap-6 border-b border-rule py-10 sm:items-start ${card.image.kind === "missing" ? "" : "sm:grid-cols-[14rem_1fr]"}`}>
              <ImageSlot image={card.image} sizes="(min-width: 640px) 14rem, 100vw" className="aspect-[3/2] sm:aspect-[4/3]" />
              <div>
                <h3 className="text-[1.75rem] leading-tight">{card.title}</h3>
                <p className="mt-3 text-muted">{card.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
