import type { ReactNode } from "react";
import { Words } from "@/components/motion/Words";

/** The template's heading: short accent rule above a large heading.
 *  Crest-green rule; the brighter green on dark sections. */
export function SectionHeading({
  id,
  children,
  tone = "light",
  className = "",
}: {
  id: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={className}>
      <span data-line aria-hidden className={`block h-0.5 w-32 ${tone === "dark" ? "bg-sun" : "bg-accent"}`} />
      <h2 id={id} data-split className={`mt-8 max-w-[18ch] text-heading tracking-[-0.01em] ${tone === "dark" ? "text-white" : ""}`}>
        <Words>{children}</Words>
      </h2>
    </div>
  );
}

/** Heading left, lead paragraph right, as in the template's section intros. */
export function SplitIntro({
  id,
  heading,
  body,
  tone = "light",
}: {
  id: string;
  heading: string;
  body: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-end lg:gap-24">
      <SectionHeading id={id} tone={tone}>
        {heading}
      </SectionHeading>
      <p data-reveal style={{ ["--reveal-delay" as string]: "120ms" }} className={`max-w-[40rem] text-lead ${tone === "dark" ? "text-rule" : "text-muted"}`}>{body}</p>
    </div>
  );
}
