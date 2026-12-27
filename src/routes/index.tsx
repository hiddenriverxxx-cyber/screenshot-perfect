import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/home/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "〔站点名称占位〕 · 示例首页" },
      {
        name: "description",
        content:
          "旧书风格的私人阅读手帖首页示例：原创藏书票、逐笔书写的页边手写动效。全部文字与条目均为占位内容。",
      },
      { property: "og:title", content: "〔站点名称占位〕 · 示例首页" },
      {
        property: "og:description",
        content: "旧书风格的私人阅读手帖首页示例：原创藏书票、逐笔书写的页边手写动效。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});
