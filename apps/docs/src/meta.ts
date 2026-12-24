import type { DocsLocale } from "./routes";

interface PageMetaCopy {
  metaTitle: string;
  metaDescription: string;
}

type MetaCopy = Record<DocsLocale, PageMetaCopy>;

function isMetaCopy(value: unknown): value is MetaCopy {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  const en = record.en as Record<string, unknown> | undefined;
  const zh = record["zh-CN"] as Record<string, unknown> | undefined;
  return Boolean(
    en &&
      zh &&
      typeof en.metaTitle === "string" &&
      typeof en.metaDescription === "string" &&
      typeof zh.metaTitle === "string" &&
      typeof zh.metaDescription === "string"
  );
}

const modules = import.meta.glob<Record<string, unknown>>(
  [
    "./content/overview.ts",
    "./content/start/*.ts",
    "./content/foundations/*.ts",
    "./content/components/*.ts",
    "./content/patterns.ts",
  ],
  { eager: true }
);

const registry = new Map<string, MetaCopy>();
for (const [path, module] of Object.entries(modules)) {
  const slug = path.replace(/^\.\/content\//, "").replace(/\.ts$/, "");
  const copy = Object.values(module).find(isMetaCopy);
  if (copy) registry.set(slug, copy);
}

export interface PageMeta {
  title: string;
  description: string;
}

export function getPageMeta(locale: DocsLocale, slug: string): PageMeta {
  const copy = registry.get(slug)?.[locale];
  const metaTitle = copy?.metaTitle ?? (slug === "overview" ? "VisibleUI" : slug);
  const description = copy?.metaDescription ?? "";
  const title =
    slug === "overview"
      ? locale === "zh-CN"
        ? "VisibleUI — 统一主题的设计系统"
        : "VisibleUI — A token-first design system"
      : `${metaTitle} · VisibleUI`;
  return { title, description };
}

export function hasMetaCopy(slug: string): boolean {
  return registry.has(slug);
}
