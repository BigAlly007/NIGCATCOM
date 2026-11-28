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

        <ol data-reveal-stagger className="mt-16 border-t border-rule lg:mt-24">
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
      </Container>
    </section>
  );
}
