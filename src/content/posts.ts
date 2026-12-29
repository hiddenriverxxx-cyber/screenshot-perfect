import postsData from "./posts.json";

export type Post = {
  slug: string;
  title: string;
  /** Optional line shown under the title. */
  subtitle?: string;
  /** Optional labels such as "life" or "ai". */
  tags?: string[];
  /** ISO date, YYYY-MM-DD. Used for sorting and for the <time> element. */
  date: string;
  /** One string per paragraph, rendered in order inside the article. */
  body: string[];
};

/** Reading time in minutes: ~400 Chinese/Japanese chars or ~200 words per minute. */
export function readingMinutes(body: readonly string[]): number {
  const text = body.join(" ");
  const cjk = text.match(/[\u3040-\u30ff\u3400-\u9fff]/g)?.length ?? 0;
  const words = text.match(/[A-Za-z0-9]+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(cjk / 400 + words / 200));
}

/** How many posts the homepage "Recent Posts" block shows. */
export const RECENT_POSTS_LIMIT = 5;

/** Newest first. Returns a new array; the input is not mutated. */
export function sortPostsByDateDesc(posts: readonly Post[]): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

/** Every post in the site, newest first. This is the single source of truth. */
export const posts: readonly Post[] = sortPostsByDateDesc(postsData.posts);

/** The latest `limit` posts, newest first. */
export function recentPosts(
  limit: number = RECENT_POSTS_LIMIT,
  all: readonly Post[] = posts,
): Post[] {
  return all.slice(0, Math.max(0, limit));
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
