import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export type Fact = { label: string; value: ReactNode };

/** Heading left, label/value rows right; the "at a glance" block on inner pages. */
export function FactSection({ id, heading, facts }: { id: string; heading: string; facts: Fact[] }) {
  return (
    <section aria-labelledby={id} className="bg-surface py-24 lg:py-[10rem]">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-24">
        <SectionHeading id={id}>{heading}</SectionHeading>
        <dl data-reveal-stagger className="border-t border-rule">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="text-muted">{fact.label}</dt>
              <dd className="text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
