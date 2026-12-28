import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const pages = [
  {
    path: "index.html",
    title: "<title>〔站点名称占位〕 · 示例首页</title>",
    markers: [
      'class="hero__title"',
      "Ex Libris",
      "本页所有文字、文章与书架条目均为占位示例",
      'data-hw-root="margin-one"',
      'data-hw-root="margin-two"',
      'data-hw-root="margin-three"',
      'data-hw-root="margin-four"',
      'data-hw-root="closing-note"',
      "data-hw-stroke",
      "A little ink. A little wonder.",
    ],
    // The minimal restyle removed the old-book ornaments and boxed UI entirely.
    absent: [
      "bookplate-hero",
      "ornament-row",
      "writing-paper",
      "note-card",
      "shelf-card",
      "dropcap",
      "btn--primary",
    ],
  },
  {
    path: "posts/static-test/index.html",
    title: "<h1>一篇用于验证的静态文章</h1>",
    markers: ["这篇测试文章的正文直接包含在独立的 HTML 文件中"],
  },
];

for (const page of pages) {
  const html = await readFile(`dist/client/${page.path}`, "utf8");
  const missing = [page.title, ...page.markers].filter((marker) => !html.includes(marker));
  if (missing.length > 0) {
    throw new Error(`Missing prerendered content in ${page.path}: ${missing.join(" | ")}`);
  }
  const leftover = (page.absent ?? []).filter((marker) => html.includes(marker));
  if (leftover.length > 0) {
    throw new Error(`Removed UI still present in ${page.path}: ${leftover.join(" | ")}`);
  }
}

await rm("dist/static", { recursive: true, force: true });
await mkdir("dist/static", { recursive: true });
await cp("dist/client", "dist/static", { recursive: true });
await writeFile("dist/static/.nojekyll", "");

for (const license of ["licenses/EMS-Allure-Credits.txt", "licenses/EMS-Allure-OFL.txt"]) {
  await access(`dist/static/${license}`);
}

console.log(
  "Verified complete page HTML and font license files. Deploy ONLY dist/static to GitHub Pages.",
);
