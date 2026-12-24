import { createContext, useContext } from "react";
import type { DocsLocale } from "../routes";

export const DocsLocaleContext = createContext<DocsLocale>("en");

export function useDocsLocale(): DocsLocale {
  return useContext(DocsLocaleContext);
}

/** Pick the copy for the current docs locale. */
export function pickCopy<T>(locale: DocsLocale, copy: Record<DocsLocale, T>): T {
  return copy[locale] ?? copy.en;
}
