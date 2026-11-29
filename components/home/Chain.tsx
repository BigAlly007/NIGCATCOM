import { chain, chainIntro } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { SplitIntro } from "@/components/ui/SectionHeading";

/** The template's "approach" list: numbered rows, large title left, text right.
 *  Numbered because the six stages are a real sequence. */
export function Chain() {
  return (
    <section aria-labelledby="chain-heading" className="bg-surface py-24 lg:py-[17.5rem]">
      <Container>
        <SplitIntro id="chain-heading" heading={chainIntro.heading} body={chainIntro.body} />

        <div className="relative mt-16 lg:mt-24">
          {/* Fills as you scroll through the stages. */}
          <div aria-hidden className="absolute top-0 bottom-0 -left-4 w-px bg-rule sm:-left-6 lg:-left-10">
            <span data-progress className="block h-full w-full origin-top bg-accent" />
          </div>
        <ol data-reveal-stagger className="border-t border-rule">
          {chain.map((stage, i) => (
            <li key={stage.title} className="grid gap-4 border-b border-rule py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-24 lg:py-12">
              <div>
                <span className="text-[1.25rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-heading">{stage.title}</h3>
              </div>
              <p className="max-w-[40rem] text-lead text-muted lg:pt-9">{stage.summary}</p>
            </li>
          ))}
        </ol>
        </div>
      </Container>
    </section>
  );
}
