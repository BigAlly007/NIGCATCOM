import { impactIntro } from "@/content/home";
import type { Stat } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { PendingMark } from "@/components/ui/PendingMark";
import { CountUp } from "@/components/motion/CountUp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function Impact({ stats }: { stats: Stat[] }) {
  return (
    <section aria-labelledby="impact-heading" className="bg-surface py-24 lg:py-[14rem]">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-24">
        <SectionHeading id="impact-heading">
          {impactIntro.heading}
        </SectionHeading>

        <div className="lg:pt-10">
          <p className="max-w-[40rem] text-lead text-muted">{impactIntro.body}</p>
          <dl data-reveal-stagger className="mt-12 grid gap-10 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 border-t border-rule pt-6">
                <dt className="text-text">
                  {stat.label}
                  {!stat.approved && (
                    <span className="mt-2 block">
                      <PendingMark />
                    </span>
                  )}
                </dt>
                <dd className="text-stat tracking-[-0.02em] text-accent"><CountUp value={stat.value} /></dd>
              </div>
            ))}
          </dl>
          <div className="mt-12">
            <TextLink href="/impact">Read about the impact</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
