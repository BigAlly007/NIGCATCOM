"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks [data-reveal] and [data-reveal-stagger] elements with data-revealed as
 *  they scroll into view; CSS in globals.css does the animating. Re-scans on each
 *  route change. Stagger delays come from CSS (nth-child), never from inline
 *  styles: touching React-rendered markup before hydration causes mismatches. */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | undefined;

    // Start a frame later so the page segment has finished hydrating.
    const frame = requestAnimationFrame(() => {
      const els = document.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-revealed]), [data-reveal-stagger]:not([data-revealed])",
      );
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !("IntersectionObserver" in window)) {
        els.forEach((el) => el.setAttribute("data-revealed", ""));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-revealed", "");
              observer.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      els.forEach((el) => observer.observe(el));
      io = observer;
    });

    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
