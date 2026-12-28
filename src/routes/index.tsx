import { createFileRoute, Link } from "@tanstack/react-router";

import { PostList } from "@/components/site/PostList";
import { recentPosts } from "@/content/posts";
import { SITE_DESCRIPTION, SITE_NAME } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_NAME },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_NAME },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const latest = recentPosts();

  return (
    <>
      <section className="intro">
        <h1 className="intro__lead">
          〔这里是一句自我介绍占位：用两三行写下这个网站收藏什么、记录什么，以及你希望读者带走什么。正式文案待补充。〕
        </h1>
      </section>

      <section className="section" aria-labelledby="recent-posts-title">
        <header className="section__head">
          <h2 className="section__title" id="recent-posts-title">
            Recent Posts
          </h2>
          <Link className="text-link" to="/posts/">
            全部文章 →
          </Link>
        </header>
        <PostList posts={latest} />
      </section>
    </>
  );
}
