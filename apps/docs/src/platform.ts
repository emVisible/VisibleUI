export type DocsPlatform = "web" | "mobile";

/** Routes with a Mobile (React Native) tab in the right-hand content area. */
export const MOBILE_DOC_SLUGS = [
  "start/quick-start",
  "components/chart",
  "components/button",
  "components/icon-button",
  "components/badge",
  "components/card",
  "components/separator",
  "components/field",
  "components/text-field",
  "components/text-area",
  "components/checkbox",
  "components/switch",
  "components/tabs",
  "components/dialog",
  "components/drawer",
  "components/toast",
] as const;

export function supportsMobile(slug: string): boolean {
  return (MOBILE_DOC_SLUGS as readonly string[]).includes(slug);
}

export function platformFromSearch(search: string): DocsPlatform {
  return new URLSearchParams(search).get("platform") === "mobile" ? "mobile" : "web";
}

/** Append the shareable platform query for supported pages. */
export function hrefWithPlatform(path: string, platform: DocsPlatform, slug: string): string {
  return platform === "mobile" && supportsMobile(slug) ? `${path}?platform=mobile` : path;
}
