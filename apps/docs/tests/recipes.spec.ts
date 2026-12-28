import { expect, test } from "@playwright/test";
import { openRoute } from "./helpers";

test.describe("v0.7 task recipes", () => {
  test("auth form validates, signs in and saves workspace preferences", async ({ page }) => {
    await openRoute(page, "patterns");
    await expect(page.getByRole("tablist", { name: "模式示例" }).getByRole("tab")).toHaveCount(8);
    await page.getByRole("tab", { name: "登录与安全" }).click();
    const panel = page.locator(".vis-tabs__panel:not([hidden])");

    await panel.getByRole("button", { name: "登录", exact: true }).click();
    await expect(panel.getByText("请输入有效的工作邮箱。")).toBeVisible();
    await expect(panel.getByText("密码至少需要 8 个字符。")).toBeVisible();

    await panel.getByLabel("工作邮箱").fill("grace@acme.test");
    await panel.getByLabel("密码").fill("password123");
    await panel.getByRole("button", { name: "登录", exact: true }).click();
    await expect(panel.getByText("已登录：grace@acme.test")).toBeVisible();

    await panel.getByRole("button", { name: "保存偏好" }).click();
    await expect(panel.getByText("本会话偏好已保存。")).toBeVisible();
  });

  test("table CRUD adds and deletes a member through Dialogs", async ({ page }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "表格 CRUD" }).click();
    const panel = page.locator(".vis-tabs__panel:not([hidden])");

    await panel.getByRole("button", { name: "新增成员" }).click();
    const addDialog = page.getByRole("dialog", { name: "新增成员" });
    await expect(addDialog).toBeVisible();
    await addDialog.getByLabel("姓名").fill("New Member");
    await addDialog.getByLabel("邮箱").fill("new@acme.test");
    await addDialog.getByRole("button", { name: "保存成员" }).click();
    await expect(addDialog).toBeHidden();
    await expect(panel.getByRole("cell", { name: "New Member" })).toBeVisible();

    const row = panel.locator("tbody tr", { hasText: "New Member" });
    await row.getByRole("button", { name: "删除" }).click();
    const confirm = page.getByRole("dialog", { name: "删除成员？" });
    await expect(confirm).toBeVisible();
    await confirm.getByRole("button", { name: "删除" }).click();
    await expect(confirm).toBeHidden();
    await expect(panel.getByRole("cell", { name: "New Member" })).toHaveCount(0);
  });

  test("table CRUD keeps ids unique after deleting a row", async ({ page }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "表格 CRUD" }).click();
    const panel = page.locator(".vis-tabs__panel:not([hidden])");

    const grace = panel.locator("tbody tr", { hasText: "Grace Hopper" });
    await grace.getByRole("button", { name: "删除" }).click();
    const confirm = page.getByRole("dialog", { name: "删除成员？" });
    await confirm.getByRole("button", { name: "删除" }).click();
    await expect(confirm).toBeHidden();

    await panel.getByRole("button", { name: "新增成员" }).click();
    const addDialog = page.getByRole("dialog", { name: "新增成员" });
    await addDialog.getByLabel("姓名").fill("New Member");
    await addDialog.getByLabel("邮箱").fill("new@acme.test");
    await addDialog.getByRole("button", { name: "保存成员" }).click();
    await expect(addDialog).toBeHidden();
    await expect(panel.getByRole("cell", { name: "New Member" })).toBeVisible();

    const row = panel.locator("tbody tr", { hasText: "New Member" });
    await row.getByRole("button", { name: "删除" }).click();
    const confirmAgain = page.getByRole("dialog", { name: "删除成员？" });
    await confirmAgain.getByRole("button", { name: "删除" }).click();
    await expect(panel.getByRole("cell", { name: "New Member" })).toHaveCount(0);
    await expect(panel.getByRole("cell", { name: "Alan Turing" })).toBeVisible();
  });

  test("theme switch composes brand, density, shape and shadow", async ({ page }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "主题切换" }).click();
    const panel = page.locator(".vis-tabs__panel:not([hidden])");
    const preview = panel.getByTestId("theme-recipe-preview");
    const primary = preview.getByRole("button", { name: "保存更改" });
    const card = preview.locator(".vis-card");

    await expect(primary).toHaveCSS("height", "32px");
    await expect(primary).toHaveCSS("background-color", "rgb(36, 87, 197)");
    await expect(card).toHaveCSS("border-radius", "8px");
    await expect(card).not.toHaveCSS("box-shadow", "rgba(0, 0, 0, 0) 0px 0px 0px 0px");

    await panel.getByRole("button", { name: "舒适", exact: true }).click();
    await expect(primary).toHaveCSS("height", "36px");

    await panel.getByRole("button", { name: "直角", exact: true }).click();
    await expect(card).toHaveCSS("border-radius", "0px");

    await panel.getByRole("button", { name: "Visible", exact: true }).click();
    await expect(primary).toHaveCSS("background-color", "rgb(105, 97, 121)");

    await panel.getByRole("switch", { name: "启用阴影" }).click();
    await expect(card).toHaveCSS("box-shadow", "rgba(0, 0, 0, 0) 0px 0px 0px 0px");
  });

  test("new recipe tabs have no critical or serious axe violations", async ({ page }) => {
    await openRoute(page, "patterns");
    const { AxeBuilder } = await import("@axe-core/playwright");
    for (const tab of ["登录与安全", "表格 CRUD", "主题切换", "TanStack 网格"]) {
      await page.getByRole("tab", { name: tab }).click();
      await page.waitForTimeout(120);
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
      ).toEqual([]);
    }
  });

  test("TanStack grid sorts, toggles columns and pins a column", async ({ page }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "TanStack 网格" }).click();
    const panel = page.locator(".vis-tabs__panel:not([hidden])");
    const table = panel.getByRole("table");

    await expect(panel.getByRole("columnheader", { name: /席位/ })).toHaveCount(0);
    await panel.getByRole("checkbox", { name: "席位" }).click();
    await expect(panel.getByRole("columnheader", { name: /席位/ })).toBeVisible();

    await panel.getByRole("button", { name: "成员", exact: true }).click();
    await expect(table.locator("tbody tr").first()).toContainText("Ada Lovelace");
    await panel.getByRole("button", { name: /成员.*升序/ }).click();
    await expect(table.locator("tbody tr").first()).toContainText("Margaret Hamilton");

    const roleHeader = panel.locator("th", { hasText: "角色" });
    await roleHeader.getByRole("button", { name: "固定" }).click();
    await expect(roleHeader).toHaveClass(/docs-grid__pinned/);
    await expect(roleHeader.getByRole("button", { name: "取消固定" })).toHaveAttribute("aria-pressed", "true");

    await panel.getByRole("checkbox", { name: "角色" }).click();
    await expect(panel.getByRole("columnheader", { name: /角色/ })).toHaveCount(0);
  });
});
