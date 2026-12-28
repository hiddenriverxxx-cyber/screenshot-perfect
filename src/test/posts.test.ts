import { describe, expect, it } from "vitest";

import {
  RECENT_POSTS_LIMIT,
  getPostBySlug,
  posts,
  recentPosts,
  sortPostsByDateDesc,
  type Post,
} from "@/content/posts";

const makePost = (day: number): Post => ({
  slug: `post-${day}`,
  title: `Post ${day}`,
  date: `2026-01-${String(day).padStart(2, "0")}`,
  body: ["body"],
});

describe("posts data", () => {
  it("ships newest first with unique slugs and ISO dates", () => {
    expect(posts.length).toBeGreaterThan(0);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);

    for (const post of posts) {
      expect(post.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(post.date))).toBe(false);
      expect(post.body.length).toBeGreaterThan(0);
    }

    const dates = posts.map((post) => post.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("sorts an unsorted list by date descending without mutating it", () => {
    const input = [makePost(2), makePost(5), makePost(1), makePost(4), makePost(3)];
    const before = input.map((post) => post.slug);

    expect(sortPostsByDateDesc(input).map((post) => post.slug)).toEqual([
      "post-5",
      "post-4",
      "post-3",
      "post-2",
      "post-1",
    ]);
    expect(input.map((post) => post.slug)).toEqual(before);
  });

  it("returns only the latest five posts for the homepage", () => {
    const unsorted = Array.from({ length: 7 }, (_, index) => makePost(7 - index));

    expect(RECENT_POSTS_LIMIT).toBe(5);
    expect(
      recentPosts(RECENT_POSTS_LIMIT, sortPostsByDateDesc(unsorted)).map((post) => post.slug),
    ).toEqual(["post-7", "post-6", "post-5", "post-4", "post-3"]);
    expect(recentPosts().map((post) => post.slug)).toEqual(
      posts.slice(0, RECENT_POSTS_LIMIT).map((post) => post.slug),
    );
  });

  it("finds a post by slug and returns undefined for unknown slugs", () => {
    expect(getPostBySlug("static-test")?.title).toBe("一篇用于验证的静态文章");
    expect(getPostBySlug("does-not-exist")).toBeUndefined();
  });
});
