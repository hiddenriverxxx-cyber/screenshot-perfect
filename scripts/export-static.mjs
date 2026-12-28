import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const base = process.env.SITE_BASE ?? "/";
const SITE_NAME = "〔站点名称占位〕";
const RECENT_LIMIT = 5;

const { posts } = JSON.parse(await readFile("src/content/posts.json", "utf8"));
const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
const recent = sorted.slice(0, RECENT_LIMIT);
const older = sorted.slice(RECENT_LIMIT);

// Header and footer shared by every page through src/components/site/SiteLayout.tsx.
const shared = [
  'class="site-head"',
  `href="${base}"`,
  `href="${base}posts/"`,
  `href="${base}about/"`,
  ">Home</a>",
  ">Posts</a>",
  ">About</a>",
  `© 2026 ${SITE_NAME}`,
];

// Copy and markup that belonged to the old single-page anchor layout.
const removed = [
  'href="#frontispiece"',
  'href="#notes"',
  'href="#shelf"',
  'href="#closing"',
  "卷首",
  "札记",
  "书架",
  "尾页",
  "书桌",
  "卷次",
  "Ex Libris",
  "EX LIBRIS",
  "data-hw-root",
  "margin-hand",
  "shelf-item",
  "closing-note",
];

const postRows = (list) =>
  list.map((post) => `<a class="post-row" href="${base}posts/${post.slug}/">`);

const pages = [
  {
    path: "index.html",
    markers: [
      ...shared,
      "Recent Posts",
      ">全部文章 →</a>",
      "〔这里是一句自我介绍占位：用两三行写下这个网站收藏什么、记录什么，以及你希望读者带走什么。正式文案待补充。〕",
      ...postRows(recent),
      ...recent.map((post) => post.title),
      ...recent.map(
        (post) => `<time class="post-row__date" dateTime="${post.date}">${post.date}</time>`,
      ),
    ],
    // Homepage rows must be newest first.
    order: recent.map((post) => post.title),
    absent: [...removed, ...older.map((post) => post.title)],
  },
  {
    path: "about/index.html",
    markers: [
      ...shared,
      '<h1 class="page-title">About</h1>',
      "〔这里写关于你的介绍占位：你是谁、正在做什么、对什么感兴趣。正式内容待补充。〕",
    ],
    absent: removed,
  },
  {
    path: "posts/index.html",
    markers: [
      ...shared,
      '<h1 class="page-title">Posts</h1>',
      ...postRows(sorted),
      ...sorted.map((post) => post.title),
      ...sorted.map(
        (post) => `<time class="post-row__date" dateTime="${post.date}">${post.date}</time>`,
      ),
    ],
    order: sorted.map((post) => post.title),
    absent: removed,
  },
  ...sorted.map((post) => ({
    path: `posts/${post.slug}/index.html`,
    markers: [
      ...shared,
      `<h1 class="page-title">${post.title}</h1>`,
      `<time dateTime="${post.date}">${post.date}</time>`,
      ...post.body,
      "← 返回首页",
    ],
    absent: removed,
  })),
];

for (const page of pages) {
  const html = await readFile(`dist/client/${page.path}`, "utf8");
  const missing = page.markers.filter((marker) => !html.includes(marker));
  if (missing.length > 0) {
    throw new Error(`Missing prerendered content in ${page.path}: ${missing.join(" | ")}`);
  }
  const leftover = (page.absent ?? []).filter((marker) => html.includes(marker));
  if (leftover.length > 0) {
    throw new Error(`Removed UI or copy still present in ${page.path}: ${leftover.join(" | ")}`);
  }
  let previousIndex = -1;
  for (const marker of page.order ?? []) {
    const index = html.indexOf(marker);
    if (index <= previousIndex) {
      throw new Error(`Posts are not in newest-first order in ${page.path} at: ${marker}`);
    }
    previousIndex = index;
  }
}

await rm("dist/static", { recursive: true, force: true });
await mkdir("dist/static", { recursive: true });
await cp("dist/client", "dist/static", { recursive: true });
await writeFile("dist/static/.nojekyll", "");

await access("dist/static/.nojekyll");

console.log(
  `Verified ${pages.length} prerendered pages (/, /about, /posts and ${sorted.length} post pages). Deploy ONLY dist/static to GitHub Pages.`,
);
