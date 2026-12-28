import postsData from "./posts.json";

export type Post = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. Used for sorting and for the <time> element. */
  date: string;
  /** One string per paragraph, rendered in order inside the article. */
  body: string[];
};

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
