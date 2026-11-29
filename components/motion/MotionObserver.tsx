"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isHydrated } from "./hydrated";

const SELECTOR = "[data-reveal]:not([data-revealed]), [data-reveal-stagger]:not([data-revealed])";

/** Marks [data-reveal] and [data-reveal-stagger] elements with data-revealed as
 *  they scroll into view; CSS in globals.css does the animating. Elements are
 *  only touched once React has hydrated them (see hydrated.ts), and the page is
 *  re-scanned until every block has been picked up, including ones React adds
 *  later, so nothing can stay hidden. Stagger delays come from CSS (nth-child). */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = (el: Element) => el.setAttribute("data-revealed", "");

    const io =
      reduce || !("IntersectionObserver" in window)
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  reveal(entry.target);
                  io?.unobserve(entry.target);
                }
              }
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
          );

    const watched = new WeakSet<Element>();
    // Returns true when every block on the page has been handed over.
    const scan = () => {
      let waiting = false;
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (watched.has(el)) return;
        if (!isHydrated(el)) {
          waiting = true;
          return;
        }
        watched.add(el);
        if (io) io.observe(el);
        else reveal(el);
      });
      return !waiting;
    };

    // Poll until React has hydrated everything (up to ~10s), then rely on the
    // MutationObserver for anything added later.
    let timer = 0;
    let tries = 0;
    const poll = () => {
      if (!scan() && tries++ < 100) timer = window.setTimeout(poll, 100);
    };
    poll();
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer);
      tries = 0;
      poll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(timer);
      mo.disconnect();
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
