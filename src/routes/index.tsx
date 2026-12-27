import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "首页 · 静态导出验证" },
    { name: "description", content: "用于验证完整静态 HTML 和 GitHub Pages 子路径的测试首页。" },
    { property: "og:title", content: "首页 · 静态导出验证" },
    { property: "og:description", content: "静态导出验证，不是最终网站设计。" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

function Index() {
  return <main className="static-proof">
    <p>基础项目 / 暂未开始设计</p>
    <h1>静态导出测试首页</h1>
    <p>这段首页正文在构建时写入 HTML，不需要运行网站服务器，也不需要 JavaScript 才能阅读。</p>
    <Link to="/posts/static-test/" className="proof-link">阅读测试文章</Link>
  </main>;
}
