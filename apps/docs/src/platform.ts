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

export const PLATFORM_STORAGE_KEY = "vis-docs-platform";

/** Explicit `?platform=mobile|web` override, or null when absent. */
export function platformPreferenceFromSearch(search: string): DocsPlatform | null {
  const value = new URLSearchParams(search).get("platform");
  return value === "mobile" || value === "web" ? value : null;
}

export function readStoredPlatform(): DocsPlatform | null {
  try {
    const value = window.localStorage.getItem(PLATFORM_STORAGE_KEY);
    return value === "mobile" || value === "web" ? value : null;
  } catch {
    return null;
  }
}

export function storePlatform(platform: DocsPlatform): void {
  try {
    window.localStorage.setItem(PLATFORM_STORAGE_KEY, platform);
  } catch {
    /* private mode or blocked storage: preference still applies for this session */
  }
}

/** Append the shareable platform query for supported pages. */
export function hrefWithPlatform(path: string, platform: DocsPlatform, slug: string): string {
  return platform === "mobile" && supportsMobile(slug) ? `${path}?platform=mobile` : path;
}
