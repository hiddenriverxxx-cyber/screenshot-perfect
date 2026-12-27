import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/static-test")({
  head: () => ({ meta: [
    { title: "测试文章 · 静态导出验证" },
    { name: "description", content: "验证文章正文预渲染、直接访问和刷新。" },
    { property: "og:title", content: "测试文章 · 静态导出验证" },
    { property: "og:description", content: "文章正文在构建时生成，无需 API 或服务器。" },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TestArticle,
});

function TestArticle() {
  return <main className="static-proof">
    <p>测试文章 / 非正式内容</p>
    <h1>一篇用于验证的静态文章</h1>
    <article>
      <p>这篇测试文章的正文直接包含在独立的 HTML 文件中。</p>
      <p>即使关闭 JavaScript，直接访问文章地址或刷新页面，正文和返回首页链接仍可使用。</p>
    </article>
    <Link to="/" className="proof-link">返回测试首页</Link>
  </main>;
}
