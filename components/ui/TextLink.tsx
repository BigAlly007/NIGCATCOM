import Link from "next/link";
import type { ReactNode } from "react";

/** The template's primary button: bold label, external-arrow icon, full-width rule beneath. */
export function TextLink({
  href,
  children,
  tone = "light",
  size = "lg",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const colour = tone === "dark" ? "text-white border-sun hover:text-sun" : "text-ink border-ink hover:text-accent hover:border-accent";
  return (
    <Link
      href={href}
      data-magnetic
      className={`group inline-flex min-h-11 items-center gap-3 border-b-2 pb-2 font-bold transition-colors ${colour} ${
        size === "lg" ? "text-[1.15rem] sm:text-[1.3rem]" : "text-[1rem]"
      }`}
    >
      {children}
      <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
