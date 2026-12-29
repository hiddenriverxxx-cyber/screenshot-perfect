import { Link } from "@tanstack/react-router";

import type { Post } from "@/content/posts";

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

/** "2026-11-29" -> "29 Nov 2026" */
function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** Title + date rows, each linking to its /posts/<slug> page. */
export function PostList({ posts }: { posts: readonly Post[] }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to="/posts/$slug/" params={{ slug: post.slug }} className="post-row">
            <span className="post-row__main">
              <span className="post-row__title">{post.title}</span>
              <span className="post-row__leader" aria-hidden="true" />
              <time className="post-row__date" dateTime={post.date}>
                {formatDate(post.date)}
              </time>
            </span>
            {post.subtitle || post.tags?.length ? (
              <span className="post-row__sub">
                {post.subtitle ? <span>{post.subtitle}</span> : null}
                {post.tags?.map((tag) => (
                  <span key={tag} className="post-tag">
                    {tag}
                  </span>
                ))}
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
