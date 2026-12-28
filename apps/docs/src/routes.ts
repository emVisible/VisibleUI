export type DocsLocale = "en" | "zh-CN";

export interface DocsLocaleConfig {
  code: DocsLocale;
  htmlLang: string;
  /** URL prefix without trailing slash; empty for the default locale. */
  prefix: string;
  /** BCP 47 locale forwarded to VisibleUIProvider. */
  providerLocale: string;
  label: string;
  shortLabel: string;
}

export const DOCS_LOCALES: readonly DocsLocaleConfig[] = [
  {
    code: "en",
    htmlLang: "en",
    prefix: "",
    providerLocale: "en-US",
    label: "English",
    shortLabel: "EN",
  },
  {
    code: "zh-CN",
    htmlLang: "zh-CN",
    prefix: "/zh",
    providerLocale: "zh-CN",
    label: "简体中文",
    shortLabel: "中文",
  },
];

export const DEFAULT_LOCALE: DocsLocale = "en";

export const ROUTE_SLUGS: string[] = [
  "overview",
  "start/quick-start",
  "start/desktop",
  "start/style-prompt",
  "foundations/colors",
  "foundations/typography",
  "foundations/icons",
  "foundations/motion",
  "foundations/tokens",
  "foundations/contracts",
  "foundations/theming",
  "components/button",
  "components/icon-button",
  "components/checkbox",
  "components/combobox",
  "components/field",
  "components/number-field",
  "components/select",
  "components/switch",
  "components/text-area",
  "components/text-field",
  "components/badge",
  "components/chart",
  "components/code-block",
  "components/data-table",
  "components/kbd",
  "components/table",
  "components/alert",
  "components/card",
  "components/scroll-area",
  "components/separator",
  "components/skeleton",
  "components/toast",
  "components/accordion",
  "components/link",
  "components/nav-list",
  "components/tabs",
  "components/dialog",
  "components/drawer",
  "components/menu",
  "components/popover",
  "components/tooltip",
  "components/radio-group",
  "components/slider",
  "components/progress",
  "components/avatar",
  "components/empty-state",
  "components/breadcrumb",
  "components/pagination",
  "patterns",
];

export function isDocsLocale(value: string | null | undefined): value is DocsLocale {
  return value === "en" || value === "zh-CN";
}

export function localeConfig(locale: DocsLocale): DocsLocaleConfig {
  return DOCS_LOCALES.find((item) => item.code === locale) ?? DOCS_LOCALES[0];
}

/** Canonical path for a route slug (root `/` for the English introduction). */
export function routePath(locale: DocsLocale, slug: string): string {
  const prefix = localeConfig(locale).prefix;
  if (slug === "overview") return prefix || "/";
  return `${prefix}/${slug}`;
}

export interface ResolvedLocation {
  locale: DocsLocale;
  slug: string;
}

function mapLegacySlug(slug: string): string | null {
  if (!slug) return "overview";
  if (slug === "overview") return "overview";
  if (slug === "start/installation") return "start/quick-start";
  if (slug === "start/components") return "overview";
  if (slug === "patterns" || slug.startsWith("patterns/")) return "patterns";
  return ROUTE_SLUGS.includes(slug) ? slug : null;
}

/** Resolve a pathname to locale + route slug; `null` means 404. */
export function resolveLocation(pathname: string): ResolvedLocation | null {
  let path = pathname.split("?")[0] ?? "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "");

  let locale: DocsLocale = DEFAULT_LOCALE;
  let rest = path;
  if (path === "/zh" || path.startsWith("/zh/")) {
    locale = "zh-CN";
    rest = path.slice(3) || "/";
  }
  const slug = mapLegacySlug(rest.replace(/^\/+/, ""));
  return slug ? { locale, slug } : null;
}

/** Resolve a legacy hash fragment (#/slug) to a canonical location. */
export function resolveLegacyHash(hash: string): ResolvedLocation | null {
  const raw = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  const slug = mapLegacySlug(raw);
  return slug ? { locale: DEFAULT_LOCALE, slug } : null;
}

/** Optional tab hint from legacy `#/patterns/<tab>` links. */
export function patternTabFromHash(hash: string): string | null {
  const match = hash.match(/^#\/patterns\/([^/?]+)/);
  return match?.[1] ?? null;
}
