import Image from "next/image";
import type { SiteImage } from "@/content/types";

/** Renders a content image by kind. A missing image renders nothing (the owner
 *  asked for no placeholder boxes), so callers should lay out without it. Only
 *  real photos get a caption. */
export function ImageSlot({
  image,
  sizes,
  className = "",
  priority = false,
  showCaption = true,
}: {
  image: SiteImage;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Cards that carry their own headline can hide a real photo's caption. */
  showCaption?: boolean;
}) {
  if (image.kind === "missing") return null;

  const img = (
    <div className={`relative overflow-hidden rounded-card ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
    </div>
  );

  if (image.kind === "real" && showCaption) {
    return (
      <figure>
        {img}
        <figcaption className="mt-2 text-[0.8rem] text-muted">{image.caption}</figcaption>
      </figure>
    );
  }
  return img;
}
