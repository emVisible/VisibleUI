import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  DOCS_LOCALES,
  ROUTE_SLUGS,
  localeConfig,
  routePath,
} from "../src/routes.ts";
import { absoluteUrl, alternatePath, markdownPath, llmsIndexPath } from "../src/seo.ts";

const docsRoot = resolve(import.meta.dirname, "..");
const distRoot = join(docsRoot, "dist");
const siteUrl = (process.env.SITE_URL ?? "http://localhost:4173").replace(/\/+$/, "");
const errors = [];
let checked = 0;

const fail = (message) => errors.push(message);

for (const locale of DOCS_LOCALES) {
  for (const slug of ROUTE_SLUGS) {
    const path = routePath(locale.code, slug);
    const file = path === "/" ? join(distRoot, "index.html") : join(distRoot, path.slice(1), "index.html");
    let html;
    try {
      html = readFileSync(file, "utf8");
    } catch {
      fail(`missing HTML for ${locale.code} ${path}`);
      continue;
    }
    checked += 1;
    const label = `${locale.code} ${path}`;
    const htmlLang = localeConfig(locale.code).htmlLang;
    if (!html.includes(`<html lang="${htmlLang}"`)) fail(`${label}: html lang ${htmlLang} missing`);
    if (!/<title>[^<]+<\/title>/.test(html)) fail(`${label}: missing <title>`);
    if (!/<meta name="description" content="[^"]+"/.test(html)) fail(`${label}: missing description`);
    const canonical = absoluteUrl(siteUrl, path);
    if (!html.includes(`<link rel="canonical" href="${canonical}" />`)) {
      fail(`${label}: canonical mismatch (${canonical})`);
    }
    const enUrl = absoluteUrl(siteUrl, alternatePath("en", slug));
    const zhUrl = absoluteUrl(siteUrl, alternatePath("zh-CN", slug));
    for (const [lang, href] of [
      ["en", enUrl],
      ["zh-CN", zhUrl],
      ["x-default", enUrl],
    ]) {
      if (!html.includes(`<link rel="alternate" hreflang="${lang}" href="${href}" />`)) {
        fail(`${label}: missing hreflang ${lang} -> ${href}`);
      }
    }
    const mdUrl = absoluteUrl(siteUrl, markdownPath(locale.code, slug));
    if (!html.includes(`<link rel="alternate" type="text/markdown" href="${mdUrl}" />`)) {
      fail(`${label}: missing markdown alternate ${mdUrl}`);
    }
    if (!html.includes(`<link rel="describedby" href="${absoluteUrl(siteUrl, llmsIndexPath(locale.code))}" />`)) {
      fail(`${label}: missing describedby llms link`);
    }
    if (!html.includes('property="og:title"') || !html.includes('property="og:description"')) {
      fail(`${label}: missing OG tags`);
    }
    if (!/content="#F7F6F4"|content="#0E0E0D"/.test(html)) fail(`${label}: missing theme-color meta`);
    const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (jsonLdMatches.length === 0) fail(`${label}: missing JSON-LD`);
    for (const match of jsonLdMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        if (!parsed["@type"]) fail(`${label}: JSON-LD without @type`);
      } catch {
        fail(`${label}: invalid JSON-LD`);
      }
    }
    if (html.includes("docs-loading")) fail(`${label}: prerender contains loading skeleton instead of content`);
    if (!/<h1[\s>]/.test(html)) fail(`${label}: missing SSR h1`);
    if (!html.includes('<div id="root"><')) fail(`${label}: #root was not prerendered`);
  }
}

const sitemap = readFileSync(join(distRoot, "sitemap.xml"), "utf8");
const urlCount = (sitemap.match(/<url>/g) ?? []).length;
if (urlCount !== DOCS_LOCALES.length * ROUTE_SLUGS.length) {
  fail(`sitemap has ${urlCount} urls, expected ${DOCS_LOCALES.length * ROUTE_SLUGS.length}`);
}
if (!sitemap.includes("xhtml:link")) fail("sitemap missing hreflang alternates");
const robots = readFileSync(join(distRoot, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) fail("robots.txt missing Sitemap directive");
const notFound = readFileSync(join(distRoot, "404.html"), "utf8");
if (!notFound.includes('name="robots" content="noindex"')) fail("404.html missing noindex");
if (!notFound.includes('lang="en"')) fail("404.html missing lang");

if (errors.length > 0) {
  for (const error of errors) console.error(`FAIL ${error}`);
  console.error(`SEO check failed with ${errors.length} error(s)`);
  process.exit(1);
}
console.log(
  `PASS SEO check: ${checked} prerendered pages (${DOCS_LOCALES.length} locales x ${ROUTE_SLUGS.length} routes), metadata/canonical/hreflang/OG/JSON-LD/markdown links, sitemap (${urlCount} urls), robots, 404`
);
