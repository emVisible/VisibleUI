import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { routePath } from "../src/routes";

export interface RouteInfo {
  slug: string;
  heading: string;
  navLabel: string;
  isComponent?: boolean;
}

export const ROUTES: RouteInfo[] = [
  { slug: "overview", heading: "VisibleUI", navLabel: "简介" },
  { slug: "start/quick-start", heading: "快速开始", navLabel: "快速开始" },
  { slug: "start/desktop", heading: "桌面端", navLabel: "桌面端" },
  { slug: "start/style-prompt", heading: "风格提示词", navLabel: "风格提示词" },
  { slug: "start/components", heading: "组件索引", navLabel: "组件索引" },
  { slug: "foundations/colors", heading: "颜色", navLabel: "颜色" },
  { slug: "foundations/typography", heading: "字体排印", navLabel: "字体排印" },
  { slug: "foundations/motion", heading: "动效", navLabel: "动效" },
  { slug: "foundations/tokens", heading: "令牌", navLabel: "令牌" },
  { slug: "foundations/contracts", heading: "契约", navLabel: "契约" },
  { slug: "foundations/theming", heading: "主题", navLabel: "主题" },
  {
    slug: "components/field",
    heading: "Field",
    navLabel: "Field",
    isComponent: true,
  },
  { slug: "components/button", heading: "Button", navLabel: "Button", isComponent: true },
  {
    slug: "components/icon-button",
    heading: "IconButton",
    navLabel: "IconButton",
    isComponent: true,
  },
  { slug: "components/link", heading: "Link", navLabel: "Link", isComponent: true },
  {
    slug: "components/text-field",
    heading: "TextField",
    navLabel: "TextField",
    isComponent: true,
  },
  {
    slug: "components/text-area",
    heading: "TextArea",
    navLabel: "TextArea",
    isComponent: true,
  },
  { slug: "components/select", heading: "Select", navLabel: "Select", isComponent: true },
  {
    slug: "components/combobox",
    heading: "Combobox",
    navLabel: "Combobox",
    isComponent: true,
  },
  {
    slug: "components/number-field",
    heading: "NumberField",
    navLabel: "NumberField",
    isComponent: true,
  },
  {
    slug: "components/checkbox",
    heading: "Checkbox",
    navLabel: "Checkbox",
    isComponent: true,
  },
  { slug: "components/switch", heading: "Switch", navLabel: "Switch", isComponent: true },
  { slug: "components/badge", heading: "Badge", navLabel: "Badge", isComponent: true },
  { slug: "components/chart", heading: "Chart", navLabel: "Chart", isComponent: true },
  { slug: "components/kbd", heading: "Kbd", navLabel: "Kbd", isComponent: true },
  { slug: "components/table", heading: "Table", navLabel: "Table", isComponent: true },
  {
    slug: "components/code-block",
    heading: "CodeBlock",
    navLabel: "CodeBlock",
    isComponent: true,
  },
  {
    slug: "components/data-table",
    heading: "DataTable",
    navLabel: "DataTable",
    isComponent: true,
  },
  { slug: "components/alert", heading: "Alert", navLabel: "Alert", isComponent: true },
  { slug: "components/toast", heading: "Toast", navLabel: "Toast", isComponent: true },
  { slug: "components/card", heading: "Card", navLabel: "Card", isComponent: true },
  {
    slug: "components/separator",
    heading: "Separator",
    navLabel: "Separator",
    isComponent: true,
  },
  {
    slug: "components/skeleton",
    heading: "Skeleton",
    navLabel: "Skeleton",
    isComponent: true,
  },
  {
    slug: "components/nav-list",
    heading: "NavList",
    navLabel: "NavList",
    isComponent: true,
  },
  {
    slug: "components/scroll-area",
    heading: "ScrollArea",
    navLabel: "ScrollArea",
    isComponent: true,
  },
  {
    slug: "components/popover",
    heading: "Popover",
    navLabel: "Popover",
    isComponent: true,
  },
  { slug: "components/menu", heading: "Menu", navLabel: "Menu", isComponent: true },
  {
    slug: "components/accordion",
    heading: "Accordion",
    navLabel: "Accordion",
    isComponent: true,
  },
  { slug: "components/tabs", heading: "Tabs", navLabel: "Tabs", isComponent: true },
  { slug: "components/dialog", heading: "Dialog", navLabel: "Dialog", isComponent: true },
  { slug: "components/drawer", heading: "Drawer", navLabel: "Drawer", isComponent: true },
  { slug: "components/tooltip", heading: "Tooltip", navLabel: "Tooltip", isComponent: true },
  { slug: "components/radio-group", heading: "RadioGroup", navLabel: "RadioGroup", isComponent: true },
  { slug: "components/slider", heading: "Slider", navLabel: "Slider", isComponent: true },
  { slug: "components/progress", heading: "Progress", navLabel: "Progress", isComponent: true },
  { slug: "components/avatar", heading: "Avatar", navLabel: "Avatar", isComponent: true },
  { slug: "components/empty-state", heading: "EmptyState", navLabel: "EmptyState", isComponent: true },
  { slug: "components/breadcrumb", heading: "Breadcrumb", navLabel: "Breadcrumb", isComponent: true },
  { slug: "components/pagination", heading: "Pagination", navLabel: "Pagination", isComponent: true },
  { slug: "patterns", heading: "模式", navLabel: "模式" },
];

export function routeInfo(slug: string): RouteInfo {
  const info = ROUTES.find((route) => route.slug === slug);
  if (!info) throw new Error(`Unknown route in test helper: ${slug}`);
  return info;
}

export type TestLocale = "en" | "zh-CN";

export const TEST_LOCALES: TestLocale[] = ["zh-CN", "en"];

export async function openRoute(
  page: Page,
  slug: string,
  locale: TestLocale = "zh-CN"
): Promise<void> {
  const info = routeInfo(slug);
  await page.goto(routePath(locale, slug));
  if (locale === "zh-CN") {
    await expect(
      page.getByRole("heading", { level: 1, name: info.heading, exact: true })
    ).toBeVisible();
  } else {
    await expect(page.locator("#docs-main h1").first()).toBeVisible();
  }
}

export async function setMode(page: Page, mode: "light" | "dark"): Promise<void> {
  const group = page.getByRole("group", { name: /颜色模式|Color mode/ });
  await group.getByRole("button", { name: mode === "light" ? "Light" : "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", mode);
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      })
  );
}

export function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
  });
  return errors;
}
