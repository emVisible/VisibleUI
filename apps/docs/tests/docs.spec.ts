import { expect, test } from "@playwright/test";
import { ROUTES, collectPageErrors, openRoute, routeInfo, setMode, TEST_LOCALES } from "./helpers";
import { routePath } from "../src/routes";

test.describe("docs shell & routing", () => {
  test("overview loads with hero, search, mode toggle and no console errors", async ({
    page,
  }) => {
    const errors = collectPageErrors(page);
    await openRoute(page, "overview");
    await expect(page).toHaveTitle("VisibleUI — 统一主题的设计系统");
    await expect(page.getByText("简约锐利的现代 UI 组件库", { exact: false }).first()).toBeVisible();
    await expect(page.getByRole("group", { name: "颜色模式" })).toBeVisible();
    await expect(page.getByLabel("搜索文档")).toBeVisible();
    await expect(page.locator('.docs-link-card[href^="/zh/start/quick-start"]')).toHaveCount(1);
    await expect(page.locator(".docs-manifest")).toContainText("单一令牌源");
    await expect(page.locator(".docs-manifest")).toContainText("直角与发丝线");
    await expect(page.getByRole("heading", { level: 2, name: "组件索引" })).toBeVisible();
    await expect(page.locator(".docs-link-card--specimen")).toHaveCount(38);
    await expect(page.locator(".docs-link-card--specimen .docs-link-card__link")).toHaveCount(38);
    const switchCard = page.locator(".docs-link-card--specimen").filter({
      has: page.locator('.docs-link-card__link[href="/zh/components/switch"]'),
    });
    const switchControl = switchCard.getByRole("switch", { name: "Weekly digest" });
    await expect(switchControl).toHaveAttribute("aria-checked", "true");
    await switchControl.click();
    await expect(switchControl).toHaveAttribute("aria-checked", "false");
    expect(errors).toEqual([]);
  });

  test("overview Visible Field loops with no visible controls", async ({ page }) => {
    await openRoute(page, "overview");
    const field = page.locator("[data-hero-field]");
    const status = await field.getAttribute("data-hero-field");
    expect(["running", "unavailable"]).toContain(status);
    await expect(page.locator(".docs-hero button")).toHaveCount(0);
    if (status === "running") {
      await expect(field).toHaveAttribute("data-ready", "true");
      const canvas = field.locator("canvas");
      const first = await canvas.screenshot();
      await page.waitForTimeout(900);
      const second = await canvas.screenshot();
      expect(first.equals(second)).toBe(false);
    }
  });

  test("overview Visible Field is a still frame under reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openRoute(page, "overview");
    const field = page.locator("[data-hero-field]");
    // Hydration applies the reduced-motion effect after first paint; retry.
    await expect(field).toHaveAttribute("data-hero-field", /^(static|unavailable)$/);
  });

  test("quick start includes installation and modes; removed component index route falls back to the introduction", async ({
    page,
  }) => {
    await openRoute(page, "start/quick-start");
    await expect(page.getByRole("heading", { level: 2, name: "安装" })).toBeVisible();
    await expect(page.locator(".docs-code-block").first()).toContainText(
      "pnpm add @visible-ui/tokens"
    );
    await expect(page.locator(".docs-mode-card[data-mode='light']")).toBeVisible();
    await expect(page.locator(".docs-mode-card[data-mode='dark']")).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "第一个组件" })).toBeVisible();

    await page.goto("/zh/start/components");
    await expect(page).toHaveURL(/\/zh$/);
    await expect(page.getByRole("heading", { level: 1, name: "VisibleUI" })).toBeVisible();
    await expect(page.locator(".docs-link-card--specimen")).toHaveCount(38);
  });

  test("patterns page switches eight task pages with tabs", async ({ page }) => {
    await openRoute(page, "patterns");
    const tabs = page.getByRole("tablist", { name: "模式示例" });
    await expect(tabs.getByRole("tab")).toHaveCount(8);
    await expect(page.getByRole("tab", { name: "设置页" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await expect(page.locator(".docs-task-page")).toBeVisible();

    await page.getByRole("tab", { name: "表格工具栏与筛选" }).click();
    await expect(page.getByRole("tab", { name: "表格工具栏与筛选" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await expect(page.locator(".vis-tabs__panel:not([hidden]) .docs-demo").first()).toBeVisible();
  });

  test("renders all 49 pages with required sections and updates title/nav", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors = collectPageErrors(page);
    for (const route of ROUTES) {
      await openRoute(page, route.slug);
      if (route.slug !== "overview") {
        await expect(page).toHaveTitle(`${route.navLabel} · VisibleUI`);
      }
      await expect(page.locator("#docs-sidebar .vis-nav-list__link[aria-current='page']")).toHaveAttribute(
        "href",
        routePath("zh-CN", route.slug)
      );
      await expect(page.locator("#docs-sidebar .vis-nav-list__link[aria-current='page']")).toHaveCount(1);

      if (route.isComponent) {
        for (const heading of ["实时示例", "Props", "Do / Don't"]) {
          await expect(
            page.getByRole("heading", { level: 2, name: heading, exact: true })
          ).toBeVisible();
        }
        await expect(
          page.getByRole("heading", { level: 2, name: /^状态/ }).first()
        ).toBeVisible();
        await expect(
          page.getByRole("heading", { level: 2, name: /^无障碍/ }).first()
        ).toBeVisible();
        await expect(page.locator(".docs-demo").first()).toBeVisible();
        await expect(page.locator(".docs-table-wrap table").first()).toBeVisible();
      }
      if (route.slug.startsWith("foundations/")) {
        await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
      }
    }
    expect(errors).toEqual([]);
  });

  test("unknown path shows a 404 page with a way back", async ({ page }) => {
    await page.goto("/does-not-exist");
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
    await expect(page).toHaveTitle("Page not found · VisibleUI");
    await page.getByRole("link", { name: "Back to introduction" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "VisibleUI" })).toBeVisible();
    await expect(page).toHaveTitle("VisibleUI — A token-first design system");
  });

  test("hash navigation moves focus to main content", async ({ page }) => {
    await openRoute(page, "overview");
    await page.locator('#docs-sidebar .vis-nav-list__link[href="/zh/components/button"]').click();
    const info = routeInfo("components/button");
    await expect(
      page.getByRole("heading", { level: 1, name: info.heading, exact: true })
    ).toBeVisible();
    await expect(page.locator("#docs-main")).toBeFocused();
  });

  test("theme toggle switches light/dark live and persists across reloads", async ({
    page,
  }) => {
    await openRoute(page, "overview");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-mode", "light");
    await expect(page.getByRole("button", { name: "Light", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await setMode(page, "dark");
    await expect(page.getByRole("button", { name: "Dark", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(14, 14, 13)");
    const darkAccent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--vis-color-accent-default").trim()
    );
    expect(darkAccent.toLowerCase()).toBe("#a99fc0");

    await page.reload();
    await expect(page.getByRole("heading", { level: 1, name: "VisibleUI" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");

    await setMode(page, "light");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(247, 246, 244)");
    const lightAccent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--vis-color-accent-default").trim()
    );
    expect(lightAccent.toLowerCase()).toBe("#696179");
  });

  test("llms.txt and Markdown docs are served as UTF-8 text", async ({ page }) => {
    for (const [url, type, needle] of [
      ["/llms.txt", "text/plain; charset=utf-8", "VisibleUI"],
      ["/zh/llms.txt", "text/plain; charset=utf-8", "组件"],
      ["/zh/llms/components/button.md", "text/markdown; charset=utf-8", "按钮"],
    ] as const) {
      const response = await page.request.get(url);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe(type);
      const bytes = Buffer.from(await response.body());
      expect(bytes.toString("utf8")).toContain(needle);
    }
  });

  test("sidebar search filters pages, shows empty state and clears", async ({ page }) => {
    await openRoute(page, "overview");
    const search = page.getByLabel("搜索文档");
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(49);

    await search.fill("对话框");
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(1);
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveText("Dialog");

    await search.fill("颜色");
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(1);
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveText("颜色");

    await search.fill("zzzz");
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(0);
    await expect(page.locator(".docs-nav__empty")).toContainText("没有匹配「zzzz」");

    await page.getByRole("button", { name: "清空搜索" }).click();
    await expect(search).toHaveValue("");
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(49);
  });

  test("tokens page filters the manifest table", async ({ page }) => {
    await openRoute(page, "foundations/tokens");
    const rows = page.locator(".docs-token-table tbody tr");
    const countBefore = await rows.count();
    expect(countBefore).toBeGreaterThan(150);
    await expect(page.locator(".docs-token-count")).toContainText("当前模式 light");

    await page.getByLabel("筛选令牌").fill("--vis-color-accent-default");
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("color.semantic.light.accent.default");

    await setMode(page, "dark");
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("color.semantic.dark.accent.default");
    await expect(rows.first()).toContainText("#A99FC0");

    await page.getByLabel("筛选令牌").fill("definitely-not-a-token");
    await expect(page.locator(".docs-empty")).toBeVisible();
  });
});

  test("English routes render with English chrome and language switch preserves the page", async ({
    page,
  }) => {
    const errors = collectPageErrors(page);
    await openRoute(page, "components/button", "en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveTitle("Button · VisibleUI");
    const langGroup = page.getByRole("group", { name: "Language" });
    await expect(langGroup.getByRole("link", { name: "EN" })).toHaveAttribute(
      "aria-current",
      "true"
    );
    const zhLink = langGroup.getByRole("link", { name: "中文" });
    await expect(zhLink).toHaveAttribute("href", "/zh/components/button");
    await zhLink.click();
    await expect(page).toHaveURL(/\/zh\/components\/button$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();
    const zhLangGroup = page.getByRole("group", { name: "语言" });
    await zhLangGroup.getByRole("link", { name: "EN" }).click();
    await expect(page).toHaveURL(/\/components\/button$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(errors).toEqual([]);
  });

  test("all English routes render without hash links or horizontal overflow", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const errors = collectPageErrors(page);
    for (const route of ROUTES) {
      await openRoute(page, route.slug, "en");
      await expect(page.locator('#docs-main .docs-route a[href^="#/"]')).toHaveCount(0);
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth - doc.clientWidth;
      });
      expect(overflow, `horizontal overflow on en ${route.slug}`).toBeLessThanOrEqual(1);
    }
    expect(errors).toEqual([]);
  });

  test("legacy hash and pattern URLs redirect to canonical paths", async ({ page }) => {
    await page.goto("/#/components/button");
    await expect(page).toHaveURL(/\/components\/button$/);
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();

    await page.goto("/#/patterns/table-toolbar");
    await expect(page).toHaveURL(/\/patterns$/);
    await expect(page.getByRole("tab", { name: "Table toolbar & filters" })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    await page.goto("/zh/start/installation");
    await expect(page).toHaveURL(/\/zh\/start\/quick-start$/);
    await expect(page.getByRole("heading", { level: 1, name: "快速开始" })).toBeVisible();

    await page.goto("/#/start/style-prompt");
    await expect(page).toHaveURL(/\/start\/style-prompt$/);
    await expect(page.getByRole("heading", { level: 1, name: "Style prompt" })).toBeVisible();
  });

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("drawer opens, navigates, closes on selection and Escape", async ({ page }) => {
    await openRoute(page, "overview");
    const sidebar = page.locator("#docs-sidebar");
    await expect(sidebar).toBeHidden();

    const menuButton = page.getByRole("button", { name: "打开导航" });
    await menuButton.click();
    await expect(sidebar).toBeVisible();
    await expect(page.getByRole("button", { name: "关闭导航" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    await page.keyboard.press("Escape");
    await expect(sidebar).toBeHidden();

    await page.getByRole("button", { name: "打开导航" }).click();
    await sidebar.getByRole("link", { name: "Select" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Select", exact: true })).toBeVisible();
    await expect(sidebar).toBeHidden();
  });
});
