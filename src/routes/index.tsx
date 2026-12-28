import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/home/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "〔站点名称占位〕 · 示例首页" },
      {
        name: "description",
        content:
          "极简文字风格的私人阅读手帖首页示例：单栏排版、随滚动逐笔写出的页边手写，以及页底一支细线羽毛笔。全部文字与条目均为占位内容。",
      },
      { property: "og:title", content: "〔站点名称占位〕 · 示例首页" },
      {
        property: "og:description",
        content:
          "极简文字风格的私人阅读手帖首页示例：单栏排版、随滚动逐笔写出的页边手写，以及页底一支细线羽毛笔。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});
