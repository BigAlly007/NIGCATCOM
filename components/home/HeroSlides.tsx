"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

type Slide = { src: string; alt: string; caption: string | null };

const INTERVAL = 6000;

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getReduced = () => window.matchMedia(REDUCED).matches;

/** Hero photo carousel: crossfading slides with a slow zoom, shown in natural
 *  colour with a light neutral shade only behind the text. Auto-advances every 6s, pauses on
 *  hover/focus or via the pause button, and never auto-plays under reduced
 *  motion. Controls sit bottom-right; the active bar fills over the interval. */
export function HeroSlides({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);
  const playing = !paused && !hovered && !reduced && slides.length > 1;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [playing, index, go]);

  const current = slides[index];

  return (
    <>
      {/* Slides */}
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover ${i === index && !reduced ? "animate-[kenburns_9s_ease-out_both]" : ""}`}
            />
          </div>
        ))}
      </div>
      {/* Photos show in natural colour; a light neutral shade sits only where
          text is (left side, top bar, bottom controls) to keep it readable. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-transparent to-black/45" />

      {/* Controls and caption */}
      <div
        className="absolute inset-x-0 bottom-6 z-10 lg:bottom-10"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
          <p className="min-h-6 max-w-[28rem] text-[0.9rem] text-rule" aria-live="polite">
            <span className="sr-only">{`Photo ${index + 1} of ${slides.length}: ${current.alt} `}</span>
            {current.caption}
          </p>
          <div className="flex items-center gap-4">
            <div role="group" aria-label="Choose photo" className="flex gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === index}
                  className="group/bar flex h-11 w-10 items-center sm:w-14"
                >
                  <span className="relative block h-[3px] w-full overflow-hidden bg-white/30">
                    <span
                      key={i === index ? `${index}-${playing}` : undefined}
                      className={`absolute inset-y-0 left-0 bg-sun ${
                        i === index ? (playing ? "animate-[fillbar_6s_linear_both]" : "w-full") : i < index ? "w-full bg-white/70" : "w-0"
                      }`}
                    />
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="flex size-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-sun hover:text-sun"
            >
              {paused ? (
                <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              ) : (
                <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
              )}
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="flex size-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-sun hover:text-sun"
            >
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
