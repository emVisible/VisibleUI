import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { collectPageErrors, openRoute } from "./helpers";
import { MOBILE_DOC_SLUGS } from "../src/platform";
import { routePath } from "../src/routes";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
test.use({ reducedMotion: "reduce" });

async function seriousViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations
    .filter((violation) => violation.impact === "critical" || violation.impact === "serious")
    .map((violation) => `${violation.id}: ${violation.help}`);
}

test.describe("header platform switch", () => {
  test("swaps Web / Mobile content in place, updates the URL and survives reload", async ({ page }) => {
    const errors = collectPageErrors(page);
    await openRoute(page, "components/button");
    const tabs = page.locator(".docs-header").getByRole("tablist", { name: "文档平台" });
    await expect(tabs).toBeVisible();
    await expect(page.locator(".docs-route .docs-platform-switch")).toHaveCount(0);
    const webTab = tabs.getByRole("tab", { name: "Web", exact: true });
    const mobileTab = tabs.getByRole("tab", { name: "移动端", exact: true });
    await expect(webTab).toHaveAttribute("aria-selected", "true");
    await expect(mobileTab).toHaveAttribute("aria-selected", "false");
    await expect(page.locator(".docs-demo").first()).toBeVisible();
    await expect(page.locator("[data-mobile-doc]")).toHaveCount(0);
    // Sidebar is untouched: 50 links, no Mobile group.
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(50);
    await expect(page.locator("#docs-sidebar")).not.toContainText("Mobile");

    await mobileTab.click();
    await expect(page).toHaveURL(/\/zh\/components\/button\?platform=mobile$/);
    await expect(mobileTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { level: 1, name: "Button", exact: true })).toBeVisible();
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]')).toBeVisible();
    await expect(page.locator(".docs-demo")).toHaveCount(0);
    await expect(page.locator("#docs-sidebar .vis-nav-list__link")).toHaveCount(50);
    await expect(
      page.locator("#docs-sidebar .vis-nav-list__link[aria-current='page']")
    ).toHaveAttribute("href", "/zh/components/button?platform=mobile");

    await page.reload();
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]')).toBeVisible();
    await expect(
      page.getByRole("tablist", { name: "文档平台" }).getByRole("tab", { name: "移动端", exact: true })
    ).toHaveAttribute("aria-selected", "true");

    // Persisted platform follows sidebar navigation to another supported page.
    await page.locator('#docs-sidebar .vis-nav-list__link[href="/zh/components/card?platform=mobile"]').click();
    await expect(page).toHaveURL(/\/zh\/components\/card\?platform=mobile$/);
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/card"]')).toBeVisible();

    // Switching back to Web drops the query and restores the original page.
    const webTabCard = page.getByRole("tablist", { name: "文档平台" }).getByRole("tab", { name: "Web", exact: true });
    await webTabCard.click();
    await expect(page).toHaveURL(/\/zh\/components\/card$/);
    await expect(page.locator(".docs-demo").first()).toBeVisible();
    await expect(page.locator("[data-mobile-doc]")).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("supports keyboard switching and preserves the platform on the language switch", async ({ page }) => {
    await page.goto("/zh/components/button?platform=mobile");
    const mobileDoc = page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]');
    await expect(mobileDoc).toBeVisible();
    const tabs = page.getByRole("tablist", { name: "文档平台" });
    const webTab = tabs.getByRole("tab", { name: "Web", exact: true });
    const mobileTab = tabs.getByRole("tab", { name: "移动端", exact: true });
    await expect(webTab).toHaveAttribute("tabindex", "-1");
    await expect(mobileTab).toHaveAttribute("tabindex", "0");
    await webTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(mobileTab).toBeFocused();
    await expect(page).toHaveURL(/\/zh\/components\/button\?platform=mobile$/);

    const langGroup = page.getByRole("group", { name: "语言" });
    await expect(langGroup.getByRole("link", { name: "EN" })).toHaveAttribute(
      "href",
      "/components/button?platform=mobile"
    );
    await langGroup.getByRole("link", { name: "EN" }).click();
    await expect(page).toHaveURL(/\/components\/button\?platform=mobile$/);
    await expect(page.locator(".docs-mobile-doc[data-mobile-doc='components/button']")).toContainText(
      "Native action button"
    );
    await expect(page.locator(".docs-mobile-doc")).toContainText("Touch and accessibility");

    const enMobileTab = page.getByRole("tab", { name: "Mobile", exact: true });
    await enMobileTab.focus();
    await page.keyboard.press("Home");
    await expect(page.getByRole("tab", { name: "Web", exact: true })).toBeFocused();
    await expect(page).toHaveURL(/\/components\/button$/);
  });

  test("unsupported pages ignore the mobile query, show no switch and keep the preference", async ({ page }) => {
    await page.goto("/zh/components/menu?platform=mobile");
    await expect(page.getByRole("heading", { level: 1, name: "Menu", exact: true })).toBeVisible();
    await expect(page.getByRole("tablist", { name: "文档平台" })).toHaveCount(0);
    await expect(page.locator("[data-mobile-doc]")).toHaveCount(0);
    await expect(page.locator(".docs-platform-note")).toContainText("仅提供 Web 文档");
    await expect(
      page.locator('#docs-sidebar .vis-nav-list__link[href="/zh/components/button?platform=mobile"]')
    ).toBeVisible();
  });

  test("persists Mobile preference across unsupported pages and reloads until Web is chosen", async ({ page }) => {
    await openRoute(page, "components/button");
    const tabs = page.locator(".docs-header").getByRole("tablist", { name: "文档平台" });
    await tabs.getByRole("tab", { name: "移动端", exact: true }).click();
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]')).toBeVisible();

    await page.locator('#docs-sidebar .vis-nav-list__link[href="/zh/components/menu"]').click();
    await expect(page).toHaveURL(/\/zh\/components\/menu$/);
    await expect(page.getByRole("heading", { level: 1, name: "Menu", exact: true })).toBeVisible();
    await expect(page.getByRole("tablist", { name: "文档平台" })).toHaveCount(0);
    await expect(page.locator(".docs-platform-note")).toBeVisible();

    await page.locator('#docs-sidebar .vis-nav-list__link[href="/zh/components/button?platform=mobile"]').click();
    await expect(page).toHaveURL(/\/zh\/components\/button\?platform=mobile$/);
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]')).toBeVisible();
    await page.reload();
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]')).toBeVisible();

    await page.getByRole("tab", { name: "Web", exact: true }).click();
    await expect(page).toHaveURL(/\/zh\/components\/button$/);
    await expect(page.locator(".docs-demo").first()).toBeVisible();
    await page.reload();
    await expect(page.locator(".docs-demo").first()).toBeVisible();
    await expect(page.locator("[data-mobile-doc]")).toHaveCount(0);
  });

  test("mobile component guides keep a distinct mobile specimen plate and section spacing", async ({ page }) => {
    await page.goto("/zh/components/button?platform=mobile");
    const mobile = page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]');
    await expect(mobile).toBeVisible();
    const plate = mobile.locator('[data-specimen="components/button"]');
    await expect(plate).toBeVisible();
    await expect(plate).toHaveAttribute("data-specimen-variant", "mobile");
    await expect(plate.locator(".docs-specimen__meta")).toContainText("REACT NATIVE · PREVIEW");
    await expect(plate.locator(".docs-mobile-device")).toBeVisible();
    await expect(plate.locator(".docs-mobile-device__status")).toContainText("9:41");
    await expect(mobile).toHaveCSS("display", "flex");
    await expect(mobile).toHaveCSS("row-gap", "40px");
  });

  test("chart page renders the web presets and switches to the Skia v3 guide", async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto("/zh/components/chart");
    await expect(page.getByRole("heading", { level: 1, name: "Chart", exact: true })).toBeVisible();
    const chartGrid = page.locator(".docs-chart-card");
    await expect(chartGrid.locator(".vis-chart")).toHaveCount(5);
    await expect(chartGrid.locator('.vis-chart .vis-chart__surface[data-renderer="canvas"]').first()).toBeVisible();
    await expect(chartGrid.locator(".vis-chart__svg").first()).toBeVisible();
    const firstPlot = chartGrid.locator(".vis-chart__plot").first();
    await firstPlot.focus();
    await page.keyboard.press("ArrowRight");
    await expect(chartGrid.locator(".vis-chart__tooltip").first()).toBeVisible();
    await expect(chartGrid.locator(".vis-chart__tooltip").first()).toContainText("Jan");
    await expect(chartGrid.locator(".vis-chart__sr table").first()).toContainText("Desktop");

    await page.getByRole("tab", { name: "移动端", exact: true }).click();
    await expect(page).toHaveURL(/\/zh\/components\/chart\?platform=mobile$/);
    const mobile = page.locator('.docs-mobile-doc[data-mobile-doc="components/chart"]');
    await expect(mobile.locator('[data-specimen="components/chart"]')).toBeVisible();
    await expect(mobile).toContainText("react-native-skia@^3");
    await expect(mobile).toContainText("Vulkan 1.1");
    await expect(mobile).toContainText("CustomMark");
    await expect(page.locator(".docs-chart-card .vis-chart")).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("desktop guide page documents Electron and the platform matrix", async ({ page }) => {
    await openRoute(page, "start/desktop");
    await expect(page.getByRole("heading", { level: 1, name: "桌面端", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Electron 接入" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "平台支持矩阵" })).toBeVisible();
    await expect(page.locator(".docs-table")).toContainText("Electron macOS");
    await expect(page.locator(".docs-table")).toContainText("未验证");
    await expect(page.locator(".docs-table")).toContainText("Tauri 2");
    await expect(page.getByRole("tablist", { name: "文档平台" })).toHaveCount(0);
  });
});

test.describe("mobile docs accessibility", () => {
  test("every mobile guide has no critical or serious axe violations", async ({ page }) => {
    test.setTimeout(120_000);
    for (const slug of MOBILE_DOC_SLUGS) {
      await page.goto(`${routePath("zh-CN", slug)}?platform=mobile`);
      await expect(
        page.locator(`.docs-mobile-doc[data-mobile-doc="${slug}"]`)
      ).toBeVisible();
      const violations = await seriousViolations(page);
      expect(violations, `zh ${slug}?platform=mobile`).toEqual([]);
    }
    await page.goto(`${routePath("en", "components/chart")}?platform=mobile`);
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/chart"]')).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  });
});
