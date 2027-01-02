import { createFileRoute, Link } from "@tanstack/react-router";

import { PostList } from "@/components/site/PostList";
import { recentPosts } from "@/content/posts";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME } from "@/content/site";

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
          〔没想好要写啥，先放几个链接占位置。为了好看
          
          https://www.stanford.edu
          https://zh.z-library.sk
          
          〕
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

      <section className="section contact" aria-labelledby="contact-title">
        <header className="section__head">
          <h2 className="section__title" id="contact-title">
            Contact
          </h2>
        </header>
        <p className="contact__text">想聊聊，或者有合作的想法，欢迎给我写邮件。</p>
        <a className="text-link contact__mail" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </section>
    </>
  );
}
