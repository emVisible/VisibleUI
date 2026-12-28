import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { collectPageErrors, openRoute, setMode } from "./helpers";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Mode switches flip CSS variables; components animate color transitions for
// 120ms. Reduced motion shortens those transitions to 0.01ms so axe never
// samples an intermediate blended color.
test.use({ reducedMotion: "reduce" });

async function seriousViolations(page: import("@playwright/test").Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations
    .filter((violation) => violation.impact === "critical" || violation.impact === "serious")
    .map(
      (violation) =>
        `${violation.id} (${violation.impact}): ${violation.help} :: ${violation.nodes
          .slice(0, 4)
          .map((node) => node.target.join(" "))
          .join(" | ")}`
    );
}

test.describe("Visible Icons page", () => {
  test("lists 72 icons, filters by category and switches preview size", async ({ page }) => {
    const errors = collectPageErrors(page);
    await openRoute(page, "foundations/icons");
    const cells = page.locator(".docs-icon-cell");
    await expect(cells).toHaveCount(72);
    await expect(page.locator(".docs-icon-count")).toContainText("72 / 72");
    await expect(page.getByRole("heading", { level: 2, name: "几何规范" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "图标浏览器" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "原始 SVG 与 manifest" })).toBeVisible();

    const sizeGroup = page.getByRole("group", { name: "预览尺寸" });
    await expect(sizeGroup.getByRole("button", { name: "24" })).toHaveAttribute("aria-pressed", "true");
    await sizeGroup.getByRole("button", { name: "32" }).click();
    await expect(sizeGroup.getByRole("button", { name: "32" })).toHaveAttribute("aria-pressed", "true");
    const searchCell = page.locator(".docs-icon-cell").filter({ hasText: "Search" }).first();
    await expect(searchCell.locator("svg")).toHaveAttribute("width", "32");
    await expect(searchCell.locator("svg")).toHaveAttribute("height", "32");
    await sizeGroup.getByRole("button", { name: "16" }).click();
    await expect(searchCell.locator("svg")).toHaveAttribute("width", "16");

    const filters = page.getByRole("group", { name: "按分类筛选" });
    await filters.getByRole("button", { name: /^导航/ }).click();
    await expect(cells).toHaveCount(10);
    await expect(page.locator(".docs-icon-count")).toContainText("10 / 72");
    await filters.getByRole("button", { name: /^时间/ }).click();
    await expect(cells).toHaveCount(2);
    await filters.getByRole("button", { name: /^全部/ }).click();
    await expect(cells).toHaveCount(72);

    const search = page.getByRole("textbox", { name: "搜索图标" });
    await search.fill("搜索");
    await expect(cells.first()).toContainText("Search");
    expect(await cells.count()).toBeLessThan(72);
    await search.fill("zzzz");
    await expect(cells).toHaveCount(0);
    await expect(page.locator(".docs-empty")).toContainText("没有匹配「zzzz」的图标");
    await page.getByRole("button", { name: "清除搜索" }).click();
    await expect(cells).toHaveCount(72);
    expect(errors).toEqual([]);
  });

  test("opens detail, copies React and SVG snippets and supports ?icon= deep links", async ({
    page,
  }) => {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await openRoute(page, "foundations/icons");
    await page.locator(".docs-icon-cell").filter({ hasText: "Trash" }).first().click();
    const detail = page.locator(".docs-icon-detail");
    await expect(detail).toBeVisible();
    await expect(detail.getByRole("heading", { name: "Trash", exact: true })).toBeVisible();
    await expect(detail).toContainText("垃圾桶，表示删除与移除。");
    await expect(detail).toContainText("Trash2");
    await expect(page).toHaveURL(/\/zh\/foundations\/icons\?icon=trash$/);
    await expect(page.locator(".docs-icon-cell[data-selected]")).toHaveCount(1);

    await detail.getByRole("button", { name: "复制 React" }).click();
    await expect(detail.getByRole("button", { name: "已复制" }).first()).toBeVisible();
    const reactClipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(reactClipboard).toContain('import { Trash } from "@visible-ui/icons";');
    expect(reactClipboard).toContain("<Trash size={24} />");

    await detail.getByRole("button", { name: "复制 SVG" }).click();
    await expect(detail.getByRole("button", { name: "已复制" })).toHaveCount(1);
    const svgClipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(svgClipboard).toContain("<svg ");
    expect(svgClipboard).toContain('viewBox="0 0 24 24"');
    expect(svgClipboard).toContain('stroke-width="1.5"');

    await detail.getByRole("button", { name: "关闭详情" }).click();
    await expect(detail).toBeHidden();
    await expect(page).not.toHaveURL(/icon=/);

    await page.goto("/zh/foundations/icons?icon=search");
    const direct = page.locator(".docs-icon-detail");
    await expect(direct.getByRole("heading", { name: "Search", exact: true })).toBeVisible();
    await expect(direct).toContainText("放大镜，用于搜索与查找。");
    await expect(direct).toContainText("0.7.0-beta.1");
  });

  test("detail and browser are axe-clean in Light and Dark and fit 390px", async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto("/zh/foundations/icons?icon=search");
    await expect(page.locator(".docs-icon-detail")).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
    await setMode(page, "dark");
    await page.waitForTimeout(250);
    expect(await seriousViolations(page)).toEqual([]);

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".docs-icon-detail")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
    expect(await seriousViolations(page)).toEqual([]);
  });
});
