import { chromium } from "@playwright/test";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { localizedNavGroups } from "../src/i18n/nav.ts";
import { DOCS_LOCALES, routePath } from "../src/routes.ts";
import { supportsMobile } from "../src/platform.ts";

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(docsRoot, "public");
const llmsDir = join(publicDir, "llms");
const checkMode = process.argv.includes("--check");
const port = 4188;
const baseUrl = `http://127.0.0.1:${port}`;

const SITE_URL = (process.env.SITE_URL ?? "http://localhost:4173").replace(/\/+$/, "");

const localeDir = (locale) => (locale.code === "en" ? "" : "zh");

const itemsByLocale = Object.fromEntries(
  DOCS_LOCALES.map((locale) => {
    const groups = localizedNavGroups(locale.code);
    return [
      locale.code,
      {
        groups,
        items: groups.flatMap((group) =>
          group.items.map((item) => ({ ...item, group: group.title }))
        ),
      },
    ];
  })
);

function normalizeMarkdown(markdown) {
  return (
    markdown
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
}

const extractPage = () => {
  const main = document.querySelector("#docs-main .docs-page");
  if (!main) return "";

  const SKIP_SELECTOR = [
    "svg",
    ".vis-tabs__list",
    ".docs-footer",
    ".docs-demo__controls",
    ".docs-demo__preview",
    ".docs-specimen__stage",
    ".docs-link-card__preview",
    ".docs-visually-hidden",
    ".docs-sim-controls",
    ".docs-task-page",
    ".docs-contract-demo",
    ".docs-platform-switch",
    ".docs-icons-toolbar",
    ".docs-icon-filters",
    ".docs-icons-layout",
    ".docs-icon-count",
  ].join(", ");

  const isSkipped = (node) =>
    node.nodeType === Node.ELEMENT_NODE && Boolean(node.closest(SKIP_SELECTOR));

  const inlineText = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    if (isSkipped(node)) return "";
    const tag = node.tagName.toLowerCase();
    if (tag === "code") {
      const code = (node.textContent ?? "").replace(/\s+/g, " ").trim();
      if (!code) return "";
      return code.includes("`") ? `\`\` ${code} \`\`` : `\`${code}\``;
    }
    if (tag === "kbd") {
      const key = (node.textContent ?? "").trim();
      return key ? `\`${key}\`` : "";
    }
    if (tag === "a") {
      const label = inlineChildren(node).trim();
      const href = node.getAttribute("href");
      if (!href) return label;
      return label ? `[${label}](${href})` : "";
    }
    if (tag === "strong" || tag === "b") {
      const text = inlineChildren(node).trim();
      return text ? `**${text}**` : "";
    }
    if (tag === "em" || tag === "i") {
      const text = inlineChildren(node).trim();
      return text ? `*${text}*` : "";
    }
    if (tag === "br") return " ";
    if (tag === "img") {
      const alt = node.getAttribute("alt") ?? "";
      const src = node.getAttribute("src") ?? "";
      return src ? `![${alt}](${src})` : alt;
    }
    return inlineChildren(node);
  };

  function inlineChildren(element) {
    return [...element.childNodes].map(inlineText).join("");
  }

  const inline = (element) =>
    inlineChildren(element)
      .replace(/\s+/g, " ")
      .replace(/ ([,.;:])/g, "$1")
      .trim();

  const codeBlock = (pre) => {
    const code = (pre.textContent ?? "").replace(/\s+$/, "");
    if (!code) return "";
    const fence = code.includes("```") ? "````" : "```";
    return `${fence}\n${code}\n${fence}\n\n`;
  };

  const tableBlock = (table) => {
    const rows = [...table.querySelectorAll("tr")];
    if (rows.length === 0) return "";
    const cellText = (cell) =>
      inline(cell).replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
    const matrix = rows.map((row) =>
      [...row.children].filter((cell) => /^(th|td)$/i.test(cell.tagName)).map(cellText),
    );
    const width = Math.max(...matrix.map((row) => row.length));
    if (width === 0) return "";
    const padded = matrix.map((row) => [...row, ...Array(width - row.length).fill("")]);
    const [head, ...body] = padded;
    const lines = [
      `| ${head.join(" | ")} |`,
      `| ${Array.from({ length: width }, () => "---").join(" | ")} |`,
      ...body.map((row) => `| ${row.join(" | ")} |`),
    ];
    return `${lines.join("\n")}\n\n`;
  };

  const listBlock = (list) => {
    const ordered = list.tagName.toLowerCase() === "ol";
    const lines = [...list.children]
      .filter((child) => child.tagName.toLowerCase() === "li")
      .map((item, index) => {
        const text = inline(item).replace(/\s+/g, " ").trim();
        if (!text) return "";
        return `${ordered ? `${index + 1}.` : "-"} ${text}`;
      })
      .filter(Boolean);
    return lines.length > 0 ? `${lines.join("\n")}\n\n` : "";
  };

  const isBlock = (element) =>
    /^(h[1-6]|p|ul|ol|table|pre|dl|blockquote|hr|section|div|article|header|footer|main|aside|figure)$/i.test(
      element.tagName,
    );

  const block = (element) => {
    if (isSkipped(element)) return "";
    if (element.matches(".docs-states, .docs-state-stack")) {
      const lines = [...element.querySelectorAll(":scope > .docs-state")]
        .map((state) => {
          const label = state.querySelector(".docs-state__label")?.textContent?.trim();
          const text = state.querySelector(".docs-state__text")?.textContent?.trim();
          if (!label) return "";
          return `- **${label}**${text ? `: ${text.replace(/\s+/g, " ").trim()}` : ""}`;
        })
        .filter(Boolean);
      return lines.length > 0 ? `${lines.join("\n")}\n\n` : "";
    }
    if (element.matches(".docs-state")) {
      const label = element.querySelector(".docs-state__label")?.textContent?.trim();
      const text = element.querySelector(".docs-state__text")?.textContent?.trim();
      if (!label) return "";
      return `- **${label}**${text ? `: ${text.replace(/\s+/g, " ").trim()}` : ""}\n\n`;
    }
    if (element.matches(".docs-demo")) {
      const code = element.querySelector(".docs-demo__code pre");
      return code ? codeBlock(code) : "";
    }
    if (element.matches(".docs-code-block, .vis-code-block")) {
      const filename = element.querySelector(".vis-code-block__filename")?.textContent?.trim();
      const pre = element.querySelector("pre");
      const body = pre ? codeBlock(pre) : "";
      if (!body) return "";
      return filename ? `**${filename}**\n\n${body}` : body;
    }
    const tag = element.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) {
      const text = inline(element);
      return text ? `${"#".repeat(Number(tag[1]))} ${text}\n\n` : "";
    }
    if (tag === "p") {
      const text = inline(element);
      return text ? `${text}\n\n` : "";
    }
    if (tag === "pre") return codeBlock(element);
    if (tag === "table") return tableBlock(element);
    if (tag === "ul" || tag === "ol") return listBlock(element);
    if (tag === "dl") {
      const rows = [...element.querySelectorAll(".docs-keys__row")];
      if (rows.length > 0) {
        return (
          rows
            .map((row) => {
              const dt = row.querySelector("dt");
              const keys = dt
                ? [...dt.querySelectorAll("kbd")].map((kbd) => kbd.textContent?.trim()).filter(Boolean)
                : [];
              const key = keys.length > 0
                ? keys.map((value) => `\`${value}\``).join(" + ")
                : inline(dt ?? row);
              const action = inline(row.querySelector("dd") ?? row);
              return key ? `- **${key}**: ${action}` : "";
            })
            .filter(Boolean)
            .join("\n") + "\n\n"
        );
      }
      const text = inline(element);
      return text ? `${text}\n\n` : "";
    }
    if (tag === "hr") return "---\n\n";
    return children(element);
  };

  const children = (element) => {
    let output = "";
    let inlineBuffer = "";
    const flush = () => {
      const text = inlineBuffer.replace(/\s+/g, " ").trim();
      if (text) output += `${text}\n\n`;
      inlineBuffer = "";
    };
    for (const node of element.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        inlineBuffer += node.textContent ?? "";
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (isSkipped(node)) continue;
        if (isBlock(node) || node.matches(".docs-demo, .docs-code-block, .vis-code-block, .docs-state")) {
          flush();
          output += block(node);
        } else {
          inlineBuffer += inlineText(node);
        }
      }
    }
    flush();
    return output;
  };

  return children(main);
};

function validateLinks(markdown, label, slugs, files, routePaths) {
  const errors = [];
  let count = 0;
  const linkPattern = /\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of markdown.matchAll(linkPattern)) {
    const target = match[1].trim();
    if (!target || target.startsWith("http://") || target.startsWith("https://") || target.startsWith("mailto:")) {
      continue;
    }
    count += 1;
    if (target.startsWith("#/")) {
      const slug = target.slice(2).replace(/\/+$/, "");
      if (!slugs.has(slug)) errors.push(`${label}: dead internal route link ${target}`);
      continue;
    }
    if (target.startsWith("#")) continue;
    if (target.startsWith("/")) {
      const pathname = target.split("#")[0].split("?")[0];
      const relativeTarget = pathname.replace(/^\/+/, "");
      if (routePaths.has(pathname.replace(/\/+$/, "") || "/")) continue;
      if (files.has(relativeTarget)) continue;
      errors.push(`${label}: dead public or route link ${target}`);
      continue;
    }
    errors.push(`${label}: unexpected relative link ${target}`);
  }
  return { errors, count };
}

function listMarkdownFiles(dir, prefix = "") {
  try {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const full = join(dir, entry.name);
      return entry.isDirectory() ? listMarkdownFiles(full, rel) : [rel];
    });
  } catch {
    return [];
  }
}

async function generate() {
  if (!readFileSync(join(docsRoot, "dist/index.html"), "utf8")) {
    throw new Error("docs dist missing");
  }
  const server = await preview({
    root: docsRoot,
    logLevel: "silent",
    preview: { port, strictPort: true, host: "127.0.0.1" },
  });
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
  const generatedFiles = new Map();
  const errors = [];
  let markdownCount = 0;
  const routePaths = new Set();

  try {
    for (const locale of DOCS_LOCALES) {
      const { groups, items } = itemsByLocale[locale.code];
      for (const item of items) routePaths.add(routePath(locale.code, item.slug));
    }

    for (const locale of DOCS_LOCALES) {
      const { groups, items } = itemsByLocale[locale.code];
      const page = await browser.newPage({
        viewport: { width: 1280, height: 860 },
        locale: locale.code === "zh-CN" ? "zh-CN" : "en-US",
      });
      try {
        for (let index = 0; index < items.length; index += 1) {
          const item = items[index];
          const path = routePath(locale.code, item.slug);
          await page.goto(`${baseUrl}${path}?llms=${index}`, { waitUntil: "networkidle" });
          await page.locator("#docs-main h1").first().waitFor({ timeout: 15_000 });
          const body = normalizeMarkdown(await page.evaluate(extractPage));
          const lines = body.split("\n");
          const h1Index = lines.findIndex((line) => line.startsWith("# "));
          const title = h1Index >= 0 ? lines[h1Index] : `# ${item.label}`;
          const rest = h1Index >= 0 ? lines.slice(h1Index + 1) : lines;
          let mobileSuffix = "";
          if (supportsMobile(item.slug)) {
            await page.goto(`${baseUrl}${path}?platform=mobile&llms=${index}`, {
              waitUntil: "networkidle",
            });
            await page
              .locator('#docs-main .docs-page[data-docs-platform="mobile"]')
              .waitFor({ timeout: 15_000 });
            const mobileBody = normalizeMarkdown(await page.evaluate(extractPage));
            const mobileLines = mobileBody.split("\n");
            const mobileH1 = mobileLines.findIndex((line) => line.startsWith("# "));
            const mobileRest = (mobileH1 >= 0 ? mobileLines.slice(mobileH1 + 1) : mobileLines)
              .join("\n")
              .trim();
            const heading =
              locale.code === "zh-CN" ? "## 移动端（React Native）" : "## Mobile (React Native)";
            mobileSuffix = `\n\n${heading}\n\n${mobileRest}`;
          }
          const dir = localeDir(locale);
          const indexHref = dir ? `/${dir}/llms.txt` : "/llms.txt";
          const backLabel = locale.code === "zh-CN" ? "返回文档索引" : "Back to docs index";
          const markdown = mobileSuffix
            ? normalizeMarkdown(
                `${title}\n\n${rest.join("\n").trim()}${mobileSuffix}\n---\n\n[${backLabel}](${indexHref})\n`,
              )
            : normalizeMarkdown(
                `${title}\n\n${rest.join("\n")}\n---\n\n[${backLabel}](${indexHref})\n`,
              );
          const file = dir ? `${dir}/llms/${item.slug}.md` : `llms/${item.slug}.md`;
          generatedFiles.set(file, markdown);
          markdownCount += 1;
        }
      } finally {
        await page.close();
      }

      const summaryEn =
        "VisibleUI — a token-first React 19 component library and design system with one unified theme Visible (Light / Dark), 37 accessible components, a single DTCG token source, Base UI behavior primitives and zero-runtime CSS. Mobile guides cover React Native and Skia v3 charts; desktop guidance covers Electron WebView shells.";
      const summaryZh =
        "VisibleUI — 令牌优先的 React 19 组件库与设计系统：一个主题 Visible（Light / Dark）两种模式、37 个可访问组件、单一 DTCG 令牌源、Base UI 行为层与零运行时 CSS；包含 React Native 移动端与 Skia v3 图表指南，以及 Electron 桌面端接入说明。";
      const indexLines = [
        "# VisibleUI",
        "",
        `> ${locale.code === "zh-CN" ? summaryZh : summaryEn}`,
        ">",
      ];
      if (locale.code === "zh-CN") {
        indexLines.push("> 本目录由 `apps/docs` 单一源生成：`zh/llms.txt` 是中文页面索引，每页 Markdown 位于 `/zh/llms/<slug>.md`。请勿手改。");
      } else {
        indexLines.push("> Generated from the `apps/docs` single source: this index lists English pages; each Markdown page lives at `/llms/<slug>.md`. Do not edit by hand. Use `/zh/llms.txt` for the Chinese index.");
      }
      indexLines.push("", `Base URL: ${SITE_URL}/`, "");
      for (const group of groups) {
        indexLines.push(`## ${group.title}`, "");
        for (const item of group.items) {
          const dir = localeDir(locale);
          const href = dir ? `/${dir}/llms/${item.slug}.md` : `/llms/${item.slug}.md`;
          indexLines.push(`- [${item.label}](${href}): ${item.summary ?? ""}`);
        }
        indexLines.push("");
      }
      if (locale.code === "en") {
        indexLines.push("## 中文", "", "- [简体中文索引](/zh/llms.txt)", "");
      } else {
        indexLines.push("## English", "", "- [English index](/llms.txt)", "");
      }
      const indexFile = localeDir(locale) ? `${localeDir(locale)}/llms.txt` : "llms.txt";
      generatedFiles.set(indexFile, normalizeMarkdown(indexLines.join("\n")));
    }
  } finally {
    await browser.close();
    await new Promise((resolveClose) => server.httpServer.close(resolveClose));
  }

  const slugs = new Set(itemsByLocale.en.items.map((item) => item.slug));
  let internalLinkCount = 0;
  for (const [file, content] of generatedFiles) {
    const result = validateLinks(content, file, slugs, generatedFiles, routePaths);
    errors.push(...result.errors);
    internalLinkCount += result.count;
  }

  const listGeneratedMarkdown = () => {
    const output = [];
    for (const locale of DOCS_LOCALES) {
      const dirName = localeDir(locale);
      const dir = dirName ? join(publicDir, dirName, "llms") : join(publicDir, "llms");
      for (const entry of listMarkdownFiles(dir)) {
        output.push(dirName ? `${dirName}/llms/${entry}` : `llms/${entry}`);
      }
    }
    return output;
  };

  if (checkMode) {
    const stale = [];
    for (const [file, content] of generatedFiles) {
      const fullPath = join(publicDir, file);
      let existing = null;
      try {
        existing = readFileSync(fullPath, "utf8");
      } catch {
        stale.push(`${file}: missing`);
        continue;
      }
      if (existing !== content) stale.push(`${file}: out of date`);
    }
    const existingFiles = new Set(listGeneratedMarkdown());
    for (const file of existingFiles) {
      if (!generatedFiles.has(file)) stale.push(`${file}: extra file`);
    }
    for (const entry of readdirSync(publicDir)) {
      if (entry.endsWith(".md") && entry !== "llms.txt") stale.push(`${entry}: extra root markdown file`);
    }
    if (stale.length > 0 || errors.length > 0) {
      for (const item of [...errors, ...stale]) console.error(`FAIL ${item}`);
      throw new Error(`docs llms check failed (${errors.length} link errors, ${stale.length} stale files)`);
    }
    console.log(
      `PASS docs llms check: ${markdownCount} markdown pages + 2 llms indexes match docs source; ${internalLinkCount} internal links valid`,
    );
    return;
  }

  if (errors.length > 0) {
    for (const error of errors) console.error(`FAIL ${error}`);
    throw new Error("docs llms generation found dead internal links");
  }
  rmSync(join(publicDir, "llms"), { recursive: true, force: true });
  rmSync(join(publicDir, "zh", "llms"), { recursive: true, force: true });
  writeFileSync(join(publicDir, "llms.txt"), generatedFiles.get("llms.txt"));
  mkdirSync(join(publicDir, "zh"), { recursive: true });
  writeFileSync(join(publicDir, "zh", "llms.txt"), generatedFiles.get("zh/llms.txt"));
  for (const [file, content] of generatedFiles) {
    if (file === "llms.txt" || file.endsWith("/llms.txt")) continue;
    const fullPath = join(publicDir, file);
    mkdirSync(dirname(fullPath), { recursive: true });
    writeFileSync(fullPath, content);
    console.log(`wrote ${relative(docsRoot, fullPath)} (${content.length} chars)`);
  }
  console.log(`Generated ${markdownCount} markdown pages + 2 llms indexes`);
}

try {
  await generate();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
