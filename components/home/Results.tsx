import { resultsIntro } from "@/content/home";
import type { Stat } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { PendingMark } from "@/components/ui/PendingMark";
import { CountUp } from "@/components/motion/CountUp";
import { SplitIntro } from "@/components/ui/SectionHeading";

/** The template's dark "results" band with big numbers. Numbers are white, as in
 *  the template. */
export function Results({ stats }: { stats: Stat[] }) {
  return (
    <section data-tone="dark" aria-labelledby="results-heading" className="bg-forest py-24 text-white lg:py-[17.5rem]">
      <Container>
        <SplitIntro id="results-heading" heading={resultsIntro.heading} body={resultsIntro.body} tone="dark" />

        <dl data-reveal-stagger className="mt-16 grid grid-cols-1 gap-12 border-t border-white/20 pt-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:pt-24">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-3">
              <dt className="text-[1.15rem] text-subtle">
                {stat.label}
                {!stat.approved && (
                  <span className="mt-3 block">
                    <PendingMark tone="dark" />
                  </span>
                )}
              </dt>
              <dd className="whitespace-nowrap text-big tracking-[-0.02em] text-white"><CountUp value={stat.value} /></dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
