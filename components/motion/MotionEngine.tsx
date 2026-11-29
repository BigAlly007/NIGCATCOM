"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isHydrated } from "./hydrated";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const EASE = "expo.out";

/** Site-wide motion, driven by data attributes so pages stay server components:
 *   data-split               masked word reveal of [data-word] spans (see Words.tsx)
 *   data-line                 accent rule that draws in from the left
 *   data-parallax             wrapper whose [data-parallax-inner] (around the image) drifts on scroll
 *   data-hero-out             hero content that lifts and fades as you scroll past
 *   data-progress             element that scales 0→1 vertically while its parent scrolls through
 *   data-magnetic             link that leans toward the cursor (fine pointers only)
 *  Plus Lenis smooth scrolling synced to GSAP's ticker. Nothing runs under
 *  prefers-reduced-motion; html.motion-ready unhides split text (see globals.css). */
export function MotionEngine() {
  const pathname = usePathname();

  // Smooth scrolling, once for the app.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: false, anchors: { offset: -140 }, lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Per-page animations; reverted automatically on route change.
  useGSAP(
    (context) => {
      const root = document.documentElement;
      let mm: gsap.MatchMedia | undefined;
      // Start only after the page has loaded and React has finished hydrating
      // every segment: GSAP writes inline styles, and writing them earlier makes
      // React report hydration mismatches.
      let timer = 0;
      let tries = 0;
      const begin = () => {
        context?.add(() => {
          mm = gsap.matchMedia();
          setup(mm);
          root.classList.add("motion-ready");
          ScrollTrigger.refresh();
        });
      };
      // Wait until React has hydrated every animated element (React stamps each
      // hydrated node); off-screen parts can hydrate well after "load".
      const start = () => {
        if (allHydrated() || tries++ > 50) begin();
        else timer = window.setTimeout(start, 100);
      };
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });

      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("load", start);
        mm?.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}

const ANIMATED = "[data-split], [data-line], [data-parallax-inner], [data-progress], [data-hero-out], [data-magnetic]";

/** True once React has hydrated every animated element (see hydrated.ts). */
function allHydrated() {
  return Array.from(document.querySelectorAll(ANIMATED)).every(isHydrated);
}

function setup(mm: gsap.MatchMedia) {
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Masked word reveals. Words are split at render time (Words.tsx), so
    // GSAP only animates transforms and never rewrites React's markup.
    document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      const words = el.querySelectorAll("[data-word]");
      if (!words.length) return;
      const inHero = !!el.closest("[data-hero-out], [data-hero]");
      gsap.from(words, {
        yPercent: 115,
        duration: inHero ? 1.2 : 1.05,
        ease: EASE,
        stagger: inHero ? 0.07 : 0.045,
        delay: inHero ? 0.15 : 0,
        scrollTrigger: inHero ? undefined : { trigger: el, start: "top 88%", once: true },
      });
    });

    // Accent rules draw in.
    gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: EASE,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    // Image parallax.
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((wrap) => {
      // Animate the wrapper around the image, never the <img> itself: next/image
      // manages that element's style, and touching it breaks hydration.
      const inner = wrap.querySelector("[data-parallax-inner]");
      if (!inner) return;
      gsap.fromTo(
        inner,
        { yPercent: -3.5, scale: 1.08 },
        { yPercent: 3.5, scale: 1.08, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    // Hero content lifts and fades as it scrolls away.
    gsap.utils.toArray<HTMLElement>("[data-hero-out]").forEach((el) => {
      gsap.to(el, {
        yPercent: -18,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el.closest("section") ?? el, start: "top top", end: "bottom top", scrub: true },
      });
    });

    // Progress lines (e.g. the six stages).
    gsap.utils.toArray<HTMLElement>("[data-progress]").forEach((el) => {
      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
    });
  });

  // Magnetic links: desktop pointers only.
  mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  });
}
