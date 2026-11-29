import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { publishedNews as news, showDate } from "@/lib/publish";
import { names } from "@/content/site";
import { formatDate } from "@/lib/format";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NewsCard, sortNews } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";
import { CowContours } from "@/components/ui/CowContours";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function generateStaticParams() {
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = news.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.summary } : {};
}

/** "Blog Post" template: centred hero, photo overlapping the hero, a by/date/
 *  category row, an 852px text column, then more posts on a white band. */
export default async function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = news.find((p) => p.slug === slug);
  if (!post) notFound();

  const hasPhoto = post.image.kind !== "missing";
  const more = sortNews(news.filter((p) => p.slug !== post.slug)).slice(0, 3);

  return (
    <>
      <Header current="/news" />
      <main id="main">
        <section
          data-tone="dark"
          aria-labelledby="post-title"
          className={`has-contours relative isolate overflow-hidden bg-forest pt-40 text-white lg:pt-[230px] ${hasPhoto ? "pb-48 lg:pb-[340px]" : "pb-24 lg:pb-32"}`}
        >
          <CowContours className="h-[140%]" />
          <Container className="flex flex-col items-center text-center">
            <h1 id="post-title" className="max-w-[18ch] text-display tracking-[-0.01em] text-white">
              {post.title}
            </h1>
            <p className="mt-8 max-w-[670px] text-[1rem] leading-[1.9] text-rule">{post.summary}</p>
          </Container>
        </section>

        <div className="bg-surface pb-24 lg:pb-[160px]">
          {hasPhoto && post.image.kind !== "missing" && (
            <Container className="relative -mt-36 lg:-mt-[260px]">
              {/* Shown at the photo's own 3:2 shape, anchored to the top and without
                  parallax zoom, so people's heads are never cropped. */}
              <div className="relative mx-auto aspect-[3/2] max-h-[80vh] overflow-hidden rounded-card bg-rule">
                <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width: 1300px) 1220px, 100vw" className="object-cover object-top" />
              </div>
            </Container>
          )}

          <Container className="max-w-[945px] pt-16 lg:pt-24">
            <dl className="grid grid-cols-1 gap-6 border-b border-subtle pb-10 sm:grid-cols-3">
              <div>
                <dt className="text-[1rem] font-medium text-muted">Published by</dt>
                <dd className="mt-2 text-[1.35rem] font-medium text-ink">{names.company}</dd>
              </div>
              {showDate(post) && (
                <div className="sm:text-center">
                  <dt className="text-[1rem] font-medium text-muted">Date</dt>
                  <dd className="mt-2 text-[1.35rem] font-medium text-ink">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </dd>
                </div>
              )}
              <div className="sm:text-right">
                <dt className="text-[1rem] font-medium text-muted">Category</dt>
                <dd className="mt-2 text-[1.35rem] font-medium text-ink">{post.category}</dd>
              </div>
            </dl>

            <div className="mx-auto max-w-[852px] pt-16">
              <p className="text-[1rem] leading-[1.9] text-muted">{post.summary}</p>
              {post.image.kind === "real" && post.image.caption !== "TBC" && (
                <p className="mt-8 text-[0.95rem] text-muted">Photo: {post.image.caption}</p>
              )}
              <div className="mt-14">
                <TextLink href="/news">All news</TextLink>
              </div>
            </div>
          </Container>
        </div>

        {more.length > 0 && (
          <section aria-labelledby="more-news" className="bg-card py-24 lg:py-[140px]">
            <Container>
              <SectionHeading id="more-news">More news</SectionHeading>
              <ul data-reveal-stagger className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
                {more.map((p) => (
                  <li key={p.slug}>
                    <NewsCard post={p} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
