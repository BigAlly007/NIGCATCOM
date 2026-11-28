import type { Metadata } from "next";
import Image from "next/image";
import { photoEvents } from "@/content/photos";
import { Container } from "@/components/ui/Container";
import { PendingMark } from "@/components/ui/PendingMark";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of NIGCATCOM signings, meetings and conferences.",
};

export default function GalleryPage() {
  return (
    <>
      <Header current="/gallery" />
      <main id="main">
        <PageHero id="gallery-title" title="Gallery" intro="Signings, meetings and conferences as the project moves towards financial close." />

        {photoEvents.map((event, e) => (
          <section key={event.slug} aria-labelledby={`event-${event.slug}`} className={`py-20 lg:py-28 ${e % 2 ? "bg-card" : "bg-surface"}`}>
            <Container>
              <div className="flex flex-col gap-4 border-b border-rule pb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span aria-hidden className="block h-0.5 w-20 bg-accent" />
                  <h2 id={`event-${event.slug}`} className="mt-6 text-heading tracking-[-0.01em]">
                    {event.title}
                  </h2>
                  <div className="mt-3 text-muted">{event.caption ?? <PendingMark label="Caption awaiting sponsor" />}</div>
                </div>
                <p className="text-muted">{event.photos.length} photos</p>
              </div>

              <ul data-reveal-stagger className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {event.photos.map((photo) => (
                  <li key={photo.src}>
                    {/* Opens the full photo; no lightbox script needed. */}
                    <a href={photo.src} target="_blank" rel="noopener" className="group block overflow-hidden rounded-card bg-rule">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
