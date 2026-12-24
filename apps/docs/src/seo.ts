import { DOCS_LOCALES, type DocsLocale } from "./routes.ts";

export const SITE_NAME = "VisibleUI";

export interface PageSeo {
  locale: DocsLocale;
  slug: string;
  path: string;
  title: string;
  description: string;
  siteUrl: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function absoluteUrl(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  if (path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function alternatePath(locale: DocsLocale, slug: string): string {
  if (slug === "overview") return locale === "en" ? "/" : "/zh";
  return locale === "en" ? `/${slug}` : `/zh/${slug}`;
}

export function markdownPath(locale: DocsLocale, slug: string): string {
  return locale === "en" ? `/llms/${slug}.md` : `/zh/llms/${slug}.md`;
}

export function llmsIndexPath(locale: DocsLocale): string {
  return locale === "en" ? "/llms.txt" : "/zh/llms.txt";
}

export function buildPageHead(seo: PageSeo): string {
  const { locale, slug, path, title, description, siteUrl } = seo;
  const canonical = absoluteUrl(siteUrl, path);
  const enUrl = absoluteUrl(siteUrl, alternatePath("en", slug));
  const zhUrl = absoluteUrl(siteUrl, alternatePath("zh-CN", slug));
  const mdUrl = absoluteUrl(siteUrl, markdownPath(locale, slug));
  const llmsUrl = absoluteUrl(siteUrl, llmsIndexPath(locale));
  const ogLocale = locale === "zh-CN" ? "zh_CN" : "en_US";
  const ogLocaleAlt = locale === "zh-CN" ? "en_US" : "zh_CN";

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl(siteUrl, "/"),
    inLanguage: ["en", "zh-CN"],
  };
  const blocks: unknown[] = [website];
  if (slug === "overview") {
    const app = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: absoluteUrl(siteUrl, "/"),
      description,
    };
    blocks.push(app);
  } else {
    const article = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      inLanguage: locale,
      url: canonical,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl(siteUrl, "/") },
    };
    const crumbs = [
      { "@type": "ListItem", position: 1, name: "VisibleUI", item: absoluteUrl(siteUrl, "/") },
      { "@type": "ListItem", position: 2, name: title, item: canonical },
    ];
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs,
    };
    blocks.push(article, breadcrumb);
  }
  const jsonLd = blocks
    .map(
      (block) =>
        `<script type="application/ld+json">${JSON.stringify(block).replaceAll(
          "<",
          "\\u003c"
        )}</script>`
    )
    .join("\n    ");

  const tags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />`,
    `<link rel="alternate" hreflang="zh-CN" href="${escapeHtml(zhUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}" />`,
    `<link rel="alternate" type="text/markdown" href="${escapeHtml(mdUrl)}" />`,
    `<link rel="describedby" href="${escapeHtml(llmsUrl)}" />`,
    `<meta property="og:type" content="${slug === "overview" ? "website" : "article"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${ogLocaleAlt}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="theme-color" content="#F7F6F4" />`,
    jsonLd,
  ];
  return tags.join("\n    ");
}

export interface NotFoundHeadInput {
  locale: DocsLocale;
  title: string;
  description: string;
  siteUrl: string;
}

export function buildNotFoundHead({ locale, title, description, siteUrl }: NotFoundHeadInput): string {
  return [
    `<meta name="robots" content="noindex" />`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="theme-color" content="#F7F6F4" />`,
    `<title>${escapeHtml(title)}</title>`,
  ].join("\n    ");
}

export function buildSitemap(siteUrl: string, entries: { locale: DocsLocale; slug: string; path: string }[]): string {
  const urls = entries
    .map((entry) => {
      const canonical = absoluteUrl(siteUrl, entry.path);
      const en = absoluteUrl(siteUrl, alternatePath("en", entry.slug));
      const zh = absoluteUrl(siteUrl, alternatePath("zh-CN", entry.slug));
      return [
        "  <url>",
        `    <loc>${escapeHtml(canonical)}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(en)}" />`,
        `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeHtml(zh)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(en)}" />`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

export const SITEMAP_LOCALES = DOCS_LOCALES;
