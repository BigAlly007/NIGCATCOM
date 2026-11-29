import type { ReactNode } from "react";

/** Renders text as masked words for the reveal animation in MotionEngine:
 *  each word sits in an overflow-hidden wrapper so it can rise into view. The
 *  split happens at render time, so server and client HTML always match (GSAP
 *  only animates; it never rewrites React's markup). Non-string children are
 *  rendered unchanged. */
export function Words({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return <>{children}</>;
  const words = children.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
