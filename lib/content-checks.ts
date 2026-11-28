import { gallery } from "@/content/gallery";
import { news } from "@/content/home";
import { photoEvents } from "@/content/photos";
import { partners } from "@/content/partners";
import { headlineStats, impactStats } from "@/content/stats";

// Names that must not appear as partners until the sponsor confirms in writing.
const EXCLUDED_NAMES = ["Afreximbank"];

/** Problems that would make a production deployment publish something it shouldn't. */
export function publicationProblems(): string[] {
  const problems: string[] = [];

  for (const stat of [...headlineStats, ...impactStats]) {
    if (!stat.approved) problems.push(`Stat "${stat.value} ${stat.label}" is not sponsor-approved.`);
  }
  for (const partner of partners) {
    if (EXCLUDED_NAMES.some((name) => partner.name.includes(name))) {
      problems.push(`Partner "${partner.name}" may not be published.`);
    }
    if (partner.logo && !partner.logoApproved) {
      problems.push(`Logo for "${partner.name}" has no permission.`);
    }
  }
  for (const photo of gallery) {
    if (!photo.caption) problems.push(`Gallery photo ${photo.src} has no approved caption.`);
  }
  for (const post of news) {
    if (post.dateConfirmed === false) problems.push(`News "${post.title}" date ${post.date} is unconfirmed.`);
    if (post.summary.startsWith("TBC")) problems.push(`News "${post.title}" has placeholder text.`);
  }
  for (const event of photoEvents) {
    if (!event.caption) problems.push(`Gallery event "${event.title}" has no approved caption.`);
  }
  return problems;
}

/** Fails a Vercel production build; local and preview builds only show markers. */
export function assertPublishable(): void {
  if (process.env.VERCEL_ENV !== "production") return;
  const problems = publicationProblems();
  if (problems.length > 0) {
    throw new Error(`Content is not ready to publish:\n- ${problems.join("\n- ")}`);
  }
}
