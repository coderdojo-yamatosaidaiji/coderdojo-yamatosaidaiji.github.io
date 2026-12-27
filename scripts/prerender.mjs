import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  INITIAL_DATA_ID,
  getPages,
  render,
  siteTitle,
  siteUrl,
} from "../dist-ssr/entry-server.js";

const DIST = join(import.meta.dirname, "../dist");
const HEAD = "<!--app-head-->";
const ROOT = '<div id="root"></div>';

const template = await readFile(join(DIST, "index.html"), "utf8");
for (const marker of [HEAD, ROOT]) {
  if (!template.includes(marker)) throw new Error(`index.html に ${marker} がありません`);
}

async function write(file, content) {
  const target = join(DIST, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

const pages = await getPages();

for (const page of pages) {
  const { head, body } = render(page);
  if (!head.includes("<title>")) throw new Error(`${page.path} に title がありません`);

  const json = JSON.stringify(page.data).replaceAll("<", "\\u003c");
  const html = template
    .replace(HEAD, () => head)
    .replace(
      ROOT,
      () =>
        `<div id="root" data-prerendered="${page.path}">${body}</div>\n` +
        `    <script id="${INITIAL_DATA_ID}" type="application/json">${json}</script>`
    );
  await write(page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`, html);
}

await write("404.html", template.replace(HEAD, `<title>${siteTitle}</title>`));

const urls = pages.map(
  ({ path, lastmod }) =>
    `  <url><loc>${siteUrl}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`
);
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);
await write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`prerendered: ${pages.map(({ path }) => path).join(", ")}`);
