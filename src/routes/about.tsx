import { createFileRoute } from "@tanstack/react-router";

import { SITE_NAME } from "@/content/site";

const ABOUT_DESCRIPTION = "〔关于页面描述占位。〕";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About · ${SITE_NAME}` },
      { name: "description", content: ABOUT_DESCRIPTION },
      { property: "og:title", content: `About · ${SITE_NAME}` },
      { property: "og:description", content: ABOUT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">About</h1>
      </header>

      <div className="prose">
        <p>〔这里写关于你的介绍占位：你是谁、正在做什么、对什么感兴趣。正式内容待补充。〕</p>
        <p>
          〔这里可以继续添加段落，例如经历、联系方式，或其他想放在 About
          页的内容。正式内容待补充。〕
        </p>
      </div>
    </>
  );
}
