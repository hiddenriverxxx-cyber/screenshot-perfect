import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
const pages = [
  ['index.html', '静态导出测试首页', '这段首页正文在构建时写入 HTML'],
  ['posts/static-test/index.html', '一篇用于验证的静态文章', '这篇测试文章的正文直接包含在独立的 HTML 文件中'],
];
for (const [path, title, body] of pages) {
  const html = await readFile(`dist/client/${path}`, 'utf8');
  if (!html.includes(`<h1>${title}</h1>`) || !html.includes(body)) {
    throw new Error(`Missing prerendered content in ${path}`);
  }
}
await rm('dist/static', { recursive: true, force: true });
await mkdir('dist/static', { recursive: true });
await cp('dist/client', 'dist/static', { recursive: true });
await writeFile('dist/static/.nojekyll', '');
console.log('Verified complete page HTML. Deploy ONLY dist/static to GitHub Pages.');
