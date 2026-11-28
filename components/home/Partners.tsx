import { partnersIntro } from "@/content/home";
import type { Partner } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** Homepage partner strip: names only. Each partner's role and status live on
 *  the Partners page, so the homepage stays short. */
export function Partners({ partners }: { partners: Partner[] }) {
  return (
    <section data-tone="dark" aria-labelledby="partners-heading" className="bg-forest py-20 text-white lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-24">
        <div>
          <SectionHeading id="partners-heading" tone="dark">
            {partnersIntro.heading}
          </SectionHeading>
          <div className="mt-10">
            <TextLink href="/partners" tone="dark" size="md">
              See each partner&rsquo;s role and status
            </TextLink>
          </div>
        </div>

        <ul data-reveal-stagger className="flex flex-wrap content-start gap-x-3 gap-y-3 lg:pt-12">
          {partners.map((p) => (
            <li key={p.name} className="rounded-tag border border-white/15 px-4 py-2 text-[0.95rem] text-white/90">
              {p.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
