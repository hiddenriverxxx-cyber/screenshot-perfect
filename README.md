# 个人网站（静态多页面）

首页、About、Posts 和每篇文章都在构建时预渲染成完整 HTML，部署到 GitHub Pages。没有后端服务、数据库、登录、server functions 或 API 路由。

## 页面与路由

| 路径 | 路由文件 | 内容 |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | 一句自我介绍 + Recent Posts（自动取最近 5 篇，按日期倒序，每行标题 + 日期）+「全部文章 →」链接 |
| `/about` | `src/routes/about.tsx` | 关于页，目前是占位文案 |
| `/posts` | `src/routes/posts.index.tsx` | 全部文章列表，按日期倒序 |
| `/posts/<slug>` | `src/routes/posts.$slug.tsx` | 文章页，正文在构建时写入 HTML |

顶部导航（Home / Posts / About）和页脚版权由 `src/components/site/SiteLayout.tsx` 统一渲染，挂在 `src/routes/__root.tsx` 上，每个页面共用同一份；样式在 `src/components/site/site.css`（配色、字体沿用原首页）。

## 文章数据

文章全部放在 `src/content/posts.json`，每条字段：

- `slug`：网址用的短名，对应 `/posts/<slug>/`
- `title`：标题
- `date`：`YYYY-MM-DD`，用来按日期倒序排序
- `body`：段落数组，每个字符串渲染成一个 `<p>`

`src/content/posts.ts` 负责排序、取最近 5 篇、按 slug 查找。新增文章只需在 `posts.json` 里加一条：首页 Recent Posts、`/posts` 列表、文章页和预渲染清单都会自动包含它。站点名等占位元数据在 `src/content/site.ts`。

## 独立构建

需要 Bun 和 Node.js，无需账号、密钥或运行中的网站服务器。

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
about/index.html
posts/index.html
posts/<slug>/index.html
assets/…
favicon.ico
.nojekyll
```

每个 HTML 在构建时包含完整正文；不是仅生成 SPA 空壳。`vite.config.ts` 的 `pages` 列表由固定页面（`/`、`/about`、`/posts`）加上 `posts.json` 里的每篇文章自动生成。导出脚本 `scripts/export-static.mjs` 会逐页检查标题、正文、共享导航/页脚、文章倒序和已删除的旧单页内容，缺失或残留就报错。预渲染期间生成的 `dist/server/` 仅用于构建，不部署；`dist/static/` 不包含该目录。GitHub Pages 设置使用 GitHub Actions 时，将 `dist/static` 作为 Pages artifact 上传。

`SITE_BASE` 必须带前后斜线，例如 `/my-site/`。Vite 资源前缀与 TanStack Router 前缀同步；生成的页面链接带尾斜线，对应真实的 `about/index.html`、`posts/index.html`、`posts/<slug>/index.html`，无需 SPA fallback 或重写规则。当前最多允许 1000 个页面。

## 普通静态服务器验证

根路径构建后：

```sh
python3 -m http.server 4173 --directory dist/static
# http://localhost:4173/
# http://localhost:4173/about/
# http://localhost:4173/posts/
# http://localhost:4173/posts/static-test/
```

模拟仓库子路径（此处使用明确的测试仓库名 `example-repo`）：

```sh
SITE_BASE=/example-repo/ bun run build:static
mkdir -p /tmp/pages-check/example-repo
cp -R dist/static/. /tmp/pages-check/example-repo/
python3 -m http.server 4174 --directory /tmp/pages-check
# http://localhost:4174/example-repo/
# http://localhost:4174/example-repo/about/
# http://localhost:4174/example-repo/posts/
# http://localhost:4174/example-repo/posts/static-test/
```

## 本地开发与测试

```sh
bun run dev
bun run test --maxWorkers=2
```

开发预览在根路径运行。子路径只通过构建命令设置，不要把测试仓库名前缀写死在源代码中。

## 范围

使用标准 Vite/TanStack Start 构建插件，不使用 Lovable 专属服务。React/TanStack 的浏览器代码仍用于导航，但正文在禁用 JavaScript 时也可阅读和通过链接切换。
