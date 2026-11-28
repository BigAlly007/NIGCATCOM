import { news } from "@/content/home";
import type { NewsPost } from "@/content/types";

/** True on the live Vercel production deployment. Locally and on preview
 *  deployments everything shows, with "awaiting sponsor" markers, so the team
 *  can see what is outstanding; on live, unconfirmed content is left out. */
export const isLive = process.env.VERCEL_ENV === "production";

/** News that may appear: on live, posts whose text is still a TBC placeholder
 *  are left out. */
export const publishedNews: NewsPost[] = isLive ? news.filter((p) => !p.summary.startsWith("TBC")) : news;

/** Whether a post's date may be shown: on live, only confirmed dates. */
export const showDate = (post: NewsPost) => !isLive || post.dateConfirmed !== false;
