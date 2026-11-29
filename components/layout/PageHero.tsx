import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { CowContours } from "@/components/ui/CowContours";
import { Words } from "@/components/motion/Words";

/** Inner-page hero from the "Portfolio Single" template: a 624px forest-green
 *  band with the crest contour pattern, title at the bottom. Optional children
 *  sit under the intro (e.g. a project's location and stage). */
export function PageHero({ id, title, intro, children }: { id: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section
      data-tone="dark"
      data-hero
      aria-labelledby={id}
      className="has-contours relative isolate flex items-end overflow-hidden bg-forest pt-36 pb-16 text-white lg:min-h-[624px] lg:pt-52 lg:pb-24"
    >
      <CowContours className="h-[160%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest/40 via-forest/20 to-transparent" />
      <Container>
        <span aria-hidden className="block h-0.5 w-32 origin-left animate-draw bg-sun" />
        <h1 id={id} data-split className="mt-8 max-w-[20ch] text-display tracking-[-0.01em] text-white">
          <Words>{title}</Words>
        </h1>
        {intro && <p className="mt-6 max-w-[41rem] animate-rise text-lead text-rule [animation-delay:150ms]">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
