// Runs after both Vite builds. Writes one finished HTML file per route, plus
// 404.html, sitemap.xml, robots.txt and llms.txt. Nothing here needs
// JavaScript in the visitor's browser to show the page.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildPage } from "./page.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const app = await import(
  pathToFileURL(join(ROOT, "dist-server", "entry-server.js")).href
);

// Put the stylesheet in the page: one less round trip before anything shows.
let template = readFileSync(join(DIST, "index.html"), "utf8");
const link = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!link)
  throw new Error(
    "[prerender] stylesheet link not found in the built template"
  );
// The headline face travels inside the page. It is 15 KB, and it means a big
// headline is never set twice, so nothing jumps on a slow phone.
const chicle = readFileSync(join(DIST, "fonts/chicle.woff2")).toString("base64");
const css = readFileSync(join(DIST, link[1]), "utf8").replace(/\/fonts\/chicle\.woff2/g, `data:font/woff2;base64,${chicle}`);
template = template.replace(link[0], () => `<style>${css}</style>`);

for (const path of app.routes) {
  const out = join(DIST, path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, buildPage(template, app, path));
}
writeFileSync(join(DIST, "404.html"), buildPage(template, app, "/404/"));

const indexable = app.routes.filter(p => !app.metaFor(p).noindex);
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map(p => `  <url><loc>${app.SITE_URL}${p}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
writeFileSync(
  join(DIST, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${app.SITE_URL}/sitemap.xml\n`
);
writeFileSync(join(DIST, "llms.txt"), app.llms());

rmSync(join(ROOT, "dist-server"), { recursive: true, force: true });
console.log(
  `[prerender] ${app.routes.length} pages, 404, sitemap (${indexable.length} urls), css inlined (${(css.length / 1024).toFixed(1)} KB)`
);
