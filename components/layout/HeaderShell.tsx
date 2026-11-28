"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fixed header frame that matches the section behind it: green with white text
 *  over sections marked data-tone="dark", white with dark text over the rest.
 *  At the very top it stays transparent over the green hero. Children style
 *  themselves with group-data-[theme=light]: and group-data-[scrolled=true]:. */
export function HeaderShell({ children, initialTheme = "dark" }: { children: ReactNode; initialTheme?: "dark" | "light" }) {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(initialTheme);
  // Exact background of the section behind, so the bar has no visible edge.
  const [bg, setBg] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      // Sample the section sitting under the middle of the header.
      const y = (ref.current?.offsetHeight ?? 80) / 2;
      let tone: "dark" | "light" = "light";
      let colour: string | null = null;
      for (const el of document.querySelectorAll<HTMLElement>("main section, footer")) {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) {
          tone = el.dataset.tone === "dark" ? "dark" : "light";
          const c = getComputedStyle(el).backgroundColor;
          colour = c === "rgba(0, 0, 0, 0)" || c === "transparent" ? null : c;
          break;
        }
      }
      setTheme(tone);
      setBg(colour ?? getComputedStyle(document.body).backgroundColor);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      ref={ref}
      data-scrolled={scrolled}
      data-theme={theme}
      style={scrolled || theme === "light" ? { backgroundColor: bg ?? undefined } : undefined}
      className="group fixed inset-x-0 top-0 z-30 transition-[background-color,color] duration-300"
    >
      {children}
    </header>
  );
}
