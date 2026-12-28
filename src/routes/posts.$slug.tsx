import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { getPostBySlug, readingMinutes } from "@/content/posts";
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

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPostBySlug(slug);
  if (!post) throw notFound();

  return (
    <article className="post-article">
      <header className="page-head">
        <h1 className="page-title">{post.title}</h1>
        {post.subtitle ? <p className="post-article__subtitle">{post.subtitle}</p> : null}
        <p className="post-article__meta">
          <time dateTime={post.date}>{post.date}</time>
          <span> · 阅读约 {readingMinutes(post.body)} 分钟</span>
        </p>
      </header>

      <div className="prose">
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <p className="post-article__back">
        <Link className="text-link" to="/">
          ← 返回首页
        </Link>
      </p>
    </article>
  );
}
