import { renderToString } from "react-dom/server";
import { App, PAGE_LOADERS, type PageOverride } from "./App";
import { chromeCopy } from "./content/chrome";
import { getPageMeta } from "./meta";
import {
  DEFAULT_LOCALE,
  DOCS_LOCALES,
  ROUTE_SLUGS,
  localeConfig,
  resolveLocation,
  routePath,
} from "./routes";
import {
  absoluteUrl,
  alternatePath,
  buildNotFoundHead,
  buildPageHead,
  buildSitemap,
} from "./seo";

export const PRERENDER_ROUTES = DOCS_LOCALES.flatMap((locale) =>
  ROUTE_SLUGS.map((slug) => ({
    locale: locale.code,
    slug,
    path: routePath(locale.code, slug),
  }))
);

export interface PrerenderResult {
  html: string;
  lang: string;
  title: string;
  head: string;
}

export async function render(url: string, siteUrl = "http://localhost:4173"): Promise<PrerenderResult> {
  const resolved = resolveLocation(url);
  if (!resolved) {
    const notFoundLocale = url === "/zh" || url.startsWith("/zh/") ? "zh-CN" : "en";
    const html = renderToString(<App initialPath={url} />);
    const description = chromeCopy[notFoundLocale].notFoundLead;
    return {
      html,
      lang: localeConfig(notFoundLocale).htmlLang,
      title: chromeCopy[notFoundLocale].notFoundTitle,
      head: buildNotFoundHead({
        locale: notFoundLocale,
        title: chromeCopy[notFoundLocale].notFoundTitle,
        description,
        siteUrl,
      }),
    };
  }

  const locale = resolved.locale;
  let pageOverride: PageOverride | undefined;
  const loader = PAGE_LOADERS[resolved.slug];
  if (loader) {
    const module = await loader();
    pageOverride = { slug: resolved.slug, Component: module.default };
  }
  const html = renderToString(<App initialPath={url} pageOverride={pageOverride} />);
  const meta = getPageMeta(locale, resolved.slug);
  const path = routePath(locale, resolved.slug);
  const head = buildPageHead({
    locale,
    slug: resolved.slug,
    path,
    title: meta.title,
    description: meta.description,
    siteUrl,
  });
  return {
    html,
    lang: localeConfig(locale).htmlLang,
    title: meta.title,
    head,
  };
}

export function sitemapXml(siteUrl: string): string {
  return buildSitemap(siteUrl, PRERENDER_ROUTES);
}

export function alternateUrls(siteUrl: string, slug: string): { en: string; zh: string } {
  return {
    en: absoluteUrl(siteUrl, alternatePath("en", slug)),
    zh: absoluteUrl(siteUrl, alternatePath("zh-CN", slug)),
  };
}

export { DEFAULT_LOCALE };
