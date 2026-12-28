import { Link } from "@tanstack/react-router";

import type { Post } from "@/content/posts";

/** Title + date rows, each linking to its /posts/<slug> page. */
export function PostList({ posts }: { posts: readonly Post[] }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to="/posts/$slug/" params={{ slug: post.slug }} className="post-row">
            <span className="post-row__title">{post.title}</span>
            <time className="post-row__date" dateTime={post.date}>
              {post.date}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
