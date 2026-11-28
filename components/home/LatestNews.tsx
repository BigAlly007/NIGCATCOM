import type { NewsPost } from "@/content/types";
import { NewsCard, sortNews } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function LatestNews({ posts }: { posts: NewsPost[] }) {
  const latest = sortNews(posts).slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section aria-labelledby="news-heading" className="bg-card py-24 lg:py-[14rem]">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="news-heading">Latest news</SectionHeading>
          <TextLink href="/news" size="md">
            All news
          </TextLink>
        </div>

        <ul data-reveal-stagger className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:mt-20">
          {latest.map((post) => (
            <li key={post.slug}>
              <NewsCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
