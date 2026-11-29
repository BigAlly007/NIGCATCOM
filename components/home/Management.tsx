import Image from "next/image";
import { managementIntro, team } from "@/content/team";
import { Container } from "@/components/ui/Container";
import { SplitIntro } from "@/components/ui/SectionHeading";

/** Leadership cards: 4:5 portrait, name, title. No personal contact details. */
export function Management() {
  return (
    <section aria-labelledby="management-heading" className="bg-card py-24 lg:py-[14rem]">
      <Container>
        <SplitIntro id="management-heading" heading={managementIntro.heading} body={managementIntro.body} />

        <ul data-reveal-stagger className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {team.map((person) => (
            <li key={person.name}>
              <div data-parallax className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface">
                <div data-parallax-inner className="absolute inset-0">
                  <Image
                    src={person.portrait}
                    alt={`Portrait of ${person.name}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                </div>
              </div>
              <h3 className="mt-6 text-[1.5rem] leading-tight">{person.name}</h3>
              <p className="mt-1 text-muted">{person.role}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

