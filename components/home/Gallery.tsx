import Image from "next/image";
import { gallery, galleryIntro } from "@/content/gallery";
import { Container } from "@/components/ui/Container";
import { PendingMark } from "@/components/ui/PendingMark";
import { SplitIntro } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { isLive } from "@/lib/publish";

/** Real photographs with captions. The first photo leads at double size. */
export function Gallery() {
  return (
    <section aria-labelledby="gallery-heading" className="bg-surface py-24 lg:py-[14rem]">
      <Container>
        <SplitIntro id="gallery-heading" heading={galleryIntro.heading} body={galleryIntro.body} />

        <ul data-reveal-stagger className="mt-16 grid auto-rows-[16rem] gap-4 sm:grid-cols-2 lg:mt-24 lg:auto-rows-[15rem] lg:grid-cols-4">
          {gallery.map((photo, i) => (
            <li key={photo.src} className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}>
              <figure data-parallax className="group relative h-full overflow-hidden rounded-card bg-rule">
                <div data-parallax-inner className="absolute inset-0">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                {(photo.caption || !isLive) && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 via-forest/50 to-transparent p-4 pt-12 text-[0.9rem] leading-snug text-white">
                  {photo.caption ?? <PendingMark label="Caption awaiting sponsor" tone="dark" />}
                </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex justify-center">
          <TextLink href="/gallery">View all photos</TextLink>
        </div>
      </Container>
    </section>
  );
}
