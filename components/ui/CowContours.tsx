import Image from "next/image";

/** Topographic contour lines that trace the cow head from the Cattle to Commerce
 *  crest, then spread outward like terrain. Generated from the crest artwork into
 *  public/hero-cow-contours.svg. */
export function CowContours({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/hero-cow-contours.svg"
      alt=""
      aria-hidden
      width={1449}
      height={1490}
      priority
      unoptimized
      className={`pointer-events-none absolute top-1/2 -right-40 -z-20 h-[115%] w-auto max-w-none -translate-y-1/2 animate-drift opacity-[0.14] sm:-right-24 lg:right-[-2%] ${className}`}
    />
  );
}
