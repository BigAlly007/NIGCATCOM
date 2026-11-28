import type { Metadata } from "next";
import { publishedNews } from "@/lib/publish";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { NewsCard, sortNews } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "News",
  description: "Signings, meetings and milestones of the NIGCATCOM programme.",
};

export default function NewsPage() {
  return (
    <>
      <Header current="/news" />
      <main id="main">
        <PageHero id="news-title" title="News" intro="One post per signing or milestone, newest first." />
        <section aria-label="All news" className="bg-card py-20 lg:py-28">
          <Container>
            <ul data-reveal-stagger className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {sortNews(publishedNews).map((post) => (
                <li key={post.slug}>
                  <NewsCard post={post} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
