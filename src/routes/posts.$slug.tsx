import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { getPostBySlug, posts, readingMinutes } from "@/content/posts";
import { SITE_NAME } from "@/content/site";

export const Route = createFileRoute("/posts/$slug")({
  head: ({ params }) => {
    const post = getPostBySlug(params.slug);
    const title = post ? `${post.title} · ${SITE_NAME}` : `Posts · ${SITE_NAME}`;
    const description = post ? post.title : "文章";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: PostPage,
});

const BLOCK_CSS = `
@import url("https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/lxgwwenkai-bold.css");
.post-article .page-title, .post-article .prose h2 { font-family: "LXGW WenKai", "Kaiti SC", KaiTi, serif; font-weight: 700; letter-spacing: 0.02em; }
.post-article .page-title { font-size: 2.5rem; line-height: 1.45; }
.post-article .prose h2 { font-size: 1.4rem; }
.prose ul { margin: 0 0 1.7em; padding-left: 1.3em; list-style: disc; }
.prose pre { margin: 0 0 1.7em; padding: 14px 16px; overflow-x: auto; border: 1px solid var(--line); font-size: 0.85rem; line-height: 1.7; }
`;

/** One body entry: "## " heading, "- " list, ``` code block, otherwise a paragraph. */
function Block({ text }: { text: string }) {
  const value = text.replace(/\r/g, "").trim();
  if (value.startsWith("## ")) return <h2>{value.slice(3)}</h2>;
  if (value.startsWith("```")) {
    return (
      <pre>
        <code>{value.replace(/^```.*\n?/, "").replace(/\n?```$/, "")}</code>
      </pre>
    );
  }
  if (value.startsWith("- ")) {
    return (
      <ul>
        {value.split("\n").map((line, i) => (
          <li key={i}>{line.replace(/^- /, "")}</li>
        ))}
      </ul>
    );
  }
  return <p>{text}</p>;
}

/** Short divider plus links to the older and newer post. */
function PostNav({ slug }: { slug: string }) {
  const index = posts.findIndex((item) => item.slug === slug);
  const older = posts[index + 1];
  const newer = index > 0 ? posts[index - 1] : undefined;

  return (
    <nav style={{ marginTop: 48 }}>
      <hr style={{ width: "100%", margin: "0 auto 28px", border: 0, borderTop: "1px solid var(--muted)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 24 }}>
        <div>
          {older ? (
            <Link className="text-link" to="/posts/$slug/" params={{ slug: older.slug }}>
              ← 上一篇：{older.title}
            </Link>
          ) : null}
        </div>
        <div style={{ textAlign: "right" }}>
          {newer ? (
            <Link className="text-link" to="/posts/$slug/" params={{ slug: newer.slug }}>
              下一篇：{newer.title} →
            </Link>
          ) : null}
        </div>
      </div>
    </nav>
  );
}

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPostBySlug(slug);
  if (!post) throw notFound();

  return (
    <article className="post-article">
      <header className="page-head">
        <h1 className="page-title">{post.title}</h1>
        <p className="post-article__meta">
          <time dateTime={post.date}>{post.date}</time>
          <span> · 阅读约 {readingMinutes(post.body)} 分钟</span>
        </p>
        {post.tags?.length ? (
          <p className="post-article__tags">
            {post.tags.map((tag) => (
              <span key={tag} className="post-tag">
                {tag}
              </span>
            ))}
          </p>
        ) : null}
      </header>

      <div className="prose">
        <style>{BLOCK_CSS}</style>
        {post.body.map((block, index) => (
          <Block key={index} text={block} />
        ))}
      </div>
      <PostNav slug={post.slug} />
      <p className="post-article__back">
        <Link className="text-link" to="/">
          ← 返回首页
        </Link>
      </p>
    </article>
  );
}
