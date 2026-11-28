import Link from "next/link";
import type { NewsPost } from "@/content/types";
import { formatDate } from "@/lib/format";
import { showDate } from "@/lib/publish";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** One news post: photo (when there is one), date, headline, summary. The whole
 *  card is the link. */
export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <article className="group relative transition-transform duration-500 ease-out hover:-translate-y-1">
      <ImageSlot image={post.image} sizes="(min-width: 768px) 33vw, 100vw" className="mb-6 aspect-[3/2]" showCaption={false} />
      {showDate(post) && (
        <time dateTime={post.date} className="block text-[0.9rem] text-muted">
          {formatDate(post.date)}
        </time>
      )}
      <h3 className="mt-2 text-[1.35rem] leading-snug group-hover:text-accent">
        <Link href={`/news/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{post.summary}</p>
    </article>
  );
}

/** Newest first. */
export function sortNews(posts: NewsPost[]) {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}
