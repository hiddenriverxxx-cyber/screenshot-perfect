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
        <p>
        你好，我是一名学生。但我也平时会做一些学生之外的事情。我在求学期间逐渐对技术展现出了兴趣。自学了几门编程语言。
        我除了每天坐在教室里、工作之外，我喜欢阅读、音乐、游泳。
        </p>
        <p>
        做这个是想要有一个自己的小角落，没事传一些自己的posts。
        记录学习，还有一些小想法
        </p>
        <p>
        欢迎路过，可以通过一下方式联系我
        hidden.river.xxx@gmail.com
        </p>
      </div>
    </>
  );
}
