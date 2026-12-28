import { createFileRoute } from "@tanstack/react-router";

import { PostList } from "@/components/site/PostList";
import { posts } from "@/content/posts";
import { SITE_NAME } from "@/content/site";

const POSTS_DESCRIPTION = "全部文章列表，按日期从新到旧排列。";

export const Route = createFileRoute("/posts/")({
  head: () => ({
    meta: [
      { title: `Posts · ${SITE_NAME}` },
      { name: "description", content: POSTS_DESCRIPTION },
      { property: "og:title", content: `Posts · ${SITE_NAME}` },
      { property: "og:description", content: POSTS_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PostsPage,
});

function PostsPage() {
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">Posts</h1>
      </header>

      <PostList posts={posts} />
    </>
  );
}
