# 静态个人网站基础验证

当前只有测试首页和测试文章，未开始正式设计。测试文字不是个人资料。

## 独立构建

需要 Bun 和 Node.js，无需 Lovable 账号、密钥或运行中的网站服务器。

```sh
bun install
# 根域名部署（例如 username.github.io）
bun run build:static

# GitHub Pages 项目仓库部署（仓库名替换成实际值）
SITE_BASE=/repository-name/ bun run build:static
```

**部署目录：`dist/static/`。** 上传这个目录的内容，不是目录本身。里面包括：

```text
index.html
posts/static-test/index.html
assets/…
favicon.ico
.nojekyll
```

每个 HTML 在构建时包含完整正文；不是仅生成 SPA 空壳。导出步骤会验证两个页面的标题和正文，缺失就报错。预渲染期间生成的 `dist/server/` 仅用于构建，不部署；`dist/static/` 不包含该目录。GitHub Pages 设置使用 GitHub Actions 时，将 `dist/static` 作为 Pages artifact 上传。这里只验证输出，没有向 GitHub 上传或启用 Pages。

`SITE_BASE` 必须带前后斜线，例如 `/my-site/`。Vite 资源前缀与 TanStack Router 前缀同步；生成的文章链接带尾斜线，对应真实的 `posts/static-test/index.html`，无需 SPA fallback 或重写规则。新增页面时必须把路径加入 `vite.config.ts` 的 `pages` 列表，同时更新导出内容验证；当前最多允许 1000 个页面。

## 普通静态服务器验证

根路径构建后：

```sh
python3 -m http.server 4173 --directory dist/static
# http://localhost:4173/
# http://localhost:4173/posts/static-test/
```

模拟仓库子路径（此处使用明确的测试仓库名 `example-repo`）：

```sh
SITE_BASE=/example-repo/ bun run build:static
mkdir -p /tmp/pages-check/example-repo
cp -R dist/static/. /tmp/pages-check/example-repo/
python3 -m http.server 4174 --directory /tmp/pages-check
# http://localhost:4174/example-repo/
# http://localhost:4174/example-repo/posts/static-test/
```

## 本地开发与测试

```sh
bun run dev
bun run test --maxWorkers=2
```

开发预览在根路径运行。子路径只通过构建命令设置，不要把测试仓库名前缀写死在源代码中。

## 范围

没有后端服务、数据库、登录、server functions 或 API 路由。使用标准 Vite/TanStack Start 构建插件，不使用 Lovable 专属服务。React/TanStack 的浏览器代码仍用于导航，但正文在禁用 JavaScript 时也可阅读和通过链接切换。
