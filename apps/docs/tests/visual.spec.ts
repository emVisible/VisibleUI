import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { openRoute, setMode } from "./helpers";

async function settle(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
}

// Static, motion-reduced frame keeps animation timers (ScrollArea fade, field
// field intro, hero reveal) deterministic across runs and CI hosts.
test.use({ reducedMotion: "reduce" });

test.describe("visual baselines", () => {
  test("overview light and dark", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openRoute(page, "overview");
    await expect(page.locator("[data-hero-field]")).toHaveAttribute(
      "data-hero-field",
      "static"
    );
    await settle(page);
    await expect(page).toHaveScreenshot("overview-light.png");

    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("overview-dark.png");
  });

  test("style prompt page light and dark plus English", async ({ page }) => {
    await openRoute(page, "start/style-prompt");
    await settle(page);
    await expect(page).toHaveScreenshot("style-prompt-light.png");
    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("style-prompt-dark.png");
    await setMode(page, "light");
    await openRoute(page, "start/style-prompt", "en");
    await settle(page);
    await expect(page).toHaveScreenshot("en-style-prompt-light.png");
  });

  test("foundations: colors light and dark", async ({ page }) => {
    await openRoute(page, "foundations/colors");
    await settle(page);
    await expect(page).toHaveScreenshot("colors-light.png");

    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("colors-dark.png");
  });

  test("foundations: icons light and dark", async ({ page }) => {
    await openRoute(page, "foundations/icons");
    await settle(page);
    await expect(page).toHaveScreenshot("icons-light.png");

    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("icons-dark.png");
  });

  test("foundations: theming light and dark", async ({ page }) => {
    await openRoute(page, "foundations/theming");
    await settle(page);
    await expect(page).toHaveScreenshot("theming-light.png");
    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("theming-dark.png");
  });

  test("foundations: typography, motion and tokens", async ({ page }) => {
    await openRoute(page, "foundations/typography");
    await settle(page);
    await expect(page).toHaveScreenshot("typography-light.png");

    await openRoute(page, "foundations/motion");
    await settle(page);
    await expect(page).toHaveScreenshot("motion-light.png");

    await openRoute(page, "foundations/tokens");
    await settle(page);
    await expect(page).toHaveScreenshot("tokens-light.png");
  });

  test("Button page light and dark", async ({ page }) => {
    await openRoute(page, "components/button");
    await settle(page);
    await expect(page).toHaveScreenshot("button-light.png");

    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("button-dark.png");
  });

  test("Field and contracts pages", async ({ page }) => {
    await openRoute(page, "components/field");
    await settle(page);
    await expect(page).toHaveScreenshot("field-light.png");
    await expect(page.locator(".docs-states")).toHaveScreenshot("field-states.png");
    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("field-dark.png");

    await setMode(page, "light");
    await openRoute(page, "foundations/contracts");
    await settle(page);
    await expect(page).toHaveScreenshot("contracts-light.png");
    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("contracts-dark.png");
  });

  test("form components: TextField, Select and Checkbox", async ({ page }) => {
    await openRoute(page, "components/text-field");
    await page.getByLabel("工作区名称").fill("Ametrine");
    await page.getByRole("switch", { name: "错误态" }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("text-field-error.png");

    await openRoute(page, "components/select");
    await page.getByRole("combobox", { name: "字体栈" }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("select-open.png");
    await page.keyboard.press("Escape");

    await openRoute(page, "components/checkbox");
    await settle(page);
    await expect(page).toHaveScreenshot("checkbox-light.png");
  });

  test("feedback components: Alert and Badge", async ({ page }) => {
    await openRoute(page, "components/alert");
    await settle(page);
    await expect(page).toHaveScreenshot("alert-light.png");

    await openRoute(page, "components/badge");
    await settle(page);
    await expect(page).toHaveScreenshot("badge-light.png");
  });

  test("Tabs with tokens tab active", async ({ page }) => {
    await openRoute(page, "components/tabs");
    const demo = page.locator(".docs-demo").first();
    await demo.getByRole("tablist", { name: "令牌范围" }).getByRole("tab", { name: "令牌" }).click();
    await expect(demo.getByText("color", { exact: true })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("tabs-tokens.png");
  });

  test("Dialog open in light and dark", async ({ page }) => {
    await openRoute(page, "components/dialog");
    const trigger = page
      .locator(".docs-demo")
      .first()
      .getByRole("button", { name: "重命名工作区" });
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "重命名工作区" })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("dialog-open-light.png");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();

    await setMode(page, "dark");
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "重命名工作区" })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("dialog-open-dark.png");
  });

  test("shape primitives: Link, Kbd and Skeleton", async ({ page }) => {
    await openRoute(page, "components/link");
    await settle(page);
    await expect(page).toHaveScreenshot("link-light.png");

    await openRoute(page, "components/kbd");
    await settle(page);
    await expect(page).toHaveScreenshot("kbd-light.png");

    await openRoute(page, "components/skeleton");
    await settle(page);
    await expect(page).toHaveScreenshot("skeleton-loading.png");
    await page.getByRole("switch", { name: "加载中" }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("skeleton-loaded.png");
  });

  test("overlay and data slice: Popover, Menu, Accordion and Table", async ({ page }) => {
    await openRoute(page, "components/popover");
    await page.locator(".docs-demo").first().getByRole("button", { name: "筛选" }).click();
    await expect(page.locator(".vis-popover").last()).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("popover-open.png");
    await page.keyboard.press("Escape");

    await openRoute(page, "components/menu");
    await page.locator(".docs-demo").first().getByRole("button", { name: "操作" }).click();
    await expect(page.getByRole("menu")).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("menu-open.png");
    await page.keyboard.press("Escape");

    await openRoute(page, "components/accordion");
    await settle(page);
    await expect(page).toHaveScreenshot("accordion-light.png");

    await openRoute(page, "components/table");
    await settle(page);
    await expect(page).toHaveScreenshot("table-light.png");
  });

  test("v0.4 forms: Combobox and NumberField", async ({ page }) => {
    await openRoute(page, "components/combobox");
    await settle(page);
    await expect(page).toHaveScreenshot("combobox-light.png");
    await page
      .locator(".docs-demo")
      .first()
      .getByRole("button", { name: "展开选项" })
      .first()
      .click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("combobox-open.png");
    await page.keyboard.press("Escape");
    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("combobox-dark.png");
    await setMode(page, "light");

    await openRoute(page, "components/number-field");
    await settle(page);
    await expect(page).toHaveScreenshot("number-field-light.png");
  });

  test("v0.4 feedback and overlay: Toast and Drawer", async ({ page }) => {
    await openRoute(page, "components/toast");
    await settle(page);
    await page.locator(".docs-demo").first().getByRole("button", { name: "保存成功" }).click();
    await expect(page.getByRole("dialog", { name: "设置已保存" })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("toast-open.png");
    await page.locator(".docs-demo").first().getByRole("button", { name: "全部关闭" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await openRoute(page, "components/drawer");
    await settle(page);
    await expect(page).toHaveScreenshot("drawer-light.png");
    await page.locator(".docs-demo").first().getByRole("button", { name: "邀请成员" }).click();
    await expect(page.getByRole("dialog", { name: "邀请成员" })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("drawer-open.png");
    await page.keyboard.press("Escape");
  });

  test("v0.4 DataTable page", async ({ page }) => {
    await openRoute(page, "components/data-table");
    await settle(page);
    await expect(page).toHaveScreenshot("data-table-light.png");
  });

  test("v0.4 patterns: settings, form errors, confirm undo, table toolbar", async ({ page }) => {
    await openRoute(page, "patterns");
    await settle(page);
    await expect(page).toHaveScreenshot("settings-light.png");
    await setMode(page, "dark");
    await settle(page);
    await expect(page).toHaveScreenshot("settings-dark.png");
    await setMode(page, "light");

    await page.getByRole("tab", { name: "表单错误与提交" }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("form-errors-light.png");

    await page.getByRole("tab", { name: "确认与撤销" }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("confirm-undo-light.png");
    await page
      .locator(".vis-tabs__panel:not([hidden]) .docs-demo")
      .first()
      .getByRole("button", { name: "吊销" })
      .first()
      .click();
    await expect(page.getByRole("alertdialog", { name: "吊销「生产部署令牌」？" })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("confirm-dialog.png");
    await page.keyboard.press("Escape");

    await page.getByRole("tab", { name: "表格工具栏与筛选" }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("table-toolbar-light.png");
  });

  test("Tooltip open", async ({ page }) => {
    await openRoute(page, "components/tooltip");
    await page.getByRole("button", { name: "复制（上方提示）" }).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("tooltip-open.png");
  });
  test("English representative pages light and dark", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openRoute(page, "overview", "en");
    await expect(page.locator("[data-hero-field]")).toHaveAttribute(
      "data-hero-field",
      "static"
    );
    await settle(page);
    await expect(page).toHaveScreenshot("en-overview-light.png");
    await openRoute(page, "components/button", "en");
    await settle(page);
    await expect(page).toHaveScreenshot("en-button-light.png");
    await openRoute(page, "components/code-block", "en");
    await settle(page);
    await expect(page).toHaveScreenshot("en-code-block-light.png");
    await openRoute(page, "components/data-table", "en");
    await settle(page);
    await expect(page).toHaveScreenshot("en-data-table-light.png");
    await openRoute(page, "foundations/typography", "en");
    await settle(page);
    await expect(page).toHaveScreenshot("en-typography-light.png");
    await setMode(page, "dark");
    await settle(page);
    await openRoute(page, "overview", "en");
    await settle(page);
    await expect(page).toHaveScreenshot("en-overview-dark.png");
  });
});

test.describe("mobile visual baselines", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("mobile overview and navigation drawer", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openRoute(page, "overview");
    await expect(page.locator("[data-hero-field]")).toHaveAttribute(
      "data-hero-field",
      "static"
    );
    await settle(page);
    await expect(page).toHaveScreenshot("mobile-overview.png");

    await page.getByRole("button", { name: "打开导航" }).click();
    await expect(page.locator("#docs-sidebar")).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("mobile-nav-open.png");
  });

});

test.describe("multi-platform pages", () => {
  test.use({ reducedMotion: "reduce" });

  test("Chart page light and dark", async ({ page }) => {
    await openRoute(page, "components/chart");
    await settle(page);
    await page.waitForTimeout(250);
    await expect(page).toHaveScreenshot("chart-light.png");
    await setMode(page, "dark");
    await settle(page);
    await page.waitForTimeout(250);
    await expect(page).toHaveScreenshot("chart-dark.png");
  });

  test("Desktop guide and mobile platform view", async ({ page }) => {
    await openRoute(page, "start/desktop");
    await settle(page);
    await expect(page).toHaveScreenshot("desktop-light.png");

    await page.goto("/zh/components/button?platform=mobile");
    await expect(page.locator('.docs-mobile-doc[data-mobile-doc="components/button"]')).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("platform-mobile-button.png");
  });
});
