import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { DOCS_LOCALES, ROUTE_SLUGS, routePath } from "../src/routes.ts";

const docsRoot = resolve(import.meta.dirname, "..");
const distRoot = join(docsRoot, "dist");
const errors = [];
const htmlPath = (path) =>
  path === "/" ? join(distRoot, "index.html") : join(distRoot, path.slice(1), "index.html");

const textOfMain = (html) => {
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
  return main
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<pre[\s\S]*?<\/pre>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
};

for (const slug of ROUTE_SLUGS) {
  for (const locale of DOCS_LOCALES) {
    const path = routePath(locale.code, slug);
    let html = "";
    try {
      html = readFileSync(htmlPath(path), "utf8");
    } catch {
      errors.push(`${locale.code} ${path}: missing prerendered HTML`);
      continue;
    }
    const text = textOfMain(html);
    if (text.length < 20) errors.push(`${locale.code} ${path}: main content looks empty`);
    if (locale.code === "en") {
      const matches = text.match(/[\u4e00-\u9fff]+/g);
      if (matches && matches.length > 0) {
        errors.push(`en ${path}: CJK text remains — ${matches.slice(0, 6).join(" / ")}`);
      }
    }
    if (locale.code === "zh-CN" && !/[\u4e00-\u9fff]/.test(text)) {
      errors.push(`zh-CN ${path}: expected Chinese copy but found none`);
    }
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(`FAIL ${error}`);
  console.error(`i18n check failed with ${errors.length} error(s)`);
  process.exit(1);
}
console.log(
  `PASS i18n check: ${ROUTE_SLUGS.length} routes × ${DOCS_LOCALES.length} locales rendered, English main content is CJK-free, Chinese copy present`
);
