import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const docsRoot = resolve(import.meta.dirname, "..");
const ssrEntry = join(docsRoot, ".ssr/entry-server.js");
const distRoot = join(docsRoot, "dist");
const template = readFileSync(join(distRoot, "index.html"), "utf8");
const { render, PRERENDER_ROUTES, sitemapXml } = await import(pathToFileURL(ssrEntry).href);
const siteUrl = (process.env.SITE_URL ?? "http://localhost:4173").replace(/\/+$/, "");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

if (!template.includes('<div id="root"></div>')) {
  throw new Error("prerender: dist/index.html must contain an empty #root container");
}
if (!template.includes("<title>VisibleUI</title>")) {
  throw new Error("prerender: dist/index.html must contain the <title>VisibleUI</title> placeholder");
}

const renderPage = (result) =>
  template
    .replace(/<html lang="[^"]*"/, `<html lang="${result.lang}"`)
    .replace(
      "<title>VisibleUI</title>",
      `${result.head.includes("<title>") ? "" : `<title>${escapeHtml(result.title)}</title>`}\n    ${result.head}`
    )
    .replace('<div id="root"></div>', `<div id="root">${result.html}</div>`);

for (const route of PRERENDER_ROUTES) {
  const result = await render(route.path, siteUrl);
  const file =
    route.path === "/"
      ? join(distRoot, "index.html")
      : join(distRoot, route.path.replace(/^\//, ""), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, renderPage(result));
}

const notFoundEn = await render("/__not-found__", siteUrl);
writeFileSync(join(distRoot, "404.html"), renderPage(notFoundEn));
const notFoundZh = await render("/zh/__not-found__", siteUrl);
mkdirSync(join(distRoot, "zh"), { recursive: true });
writeFileSync(join(distRoot, "zh", "404.html"), renderPage(notFoundZh));
writeFileSync(join(distRoot, "sitemap.xml"), sitemapXml(siteUrl));
writeFileSync(
  join(distRoot, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
);

console.log(
  `prerendered ${PRERENDER_ROUTES.length} pages + 404 + sitemap.xml + robots.txt (SITE_URL=${siteUrl})`
);
