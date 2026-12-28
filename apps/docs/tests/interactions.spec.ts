import { expect, test } from "@playwright/test";
import { openRoute } from "./helpers";

test.describe("component interactions", () => {
  test("Button playground switches variant, size, loading and disabled", async ({ page }) => {
    await openRoute(page, "components/button");
    const demo = page.locator(".docs-demo").first();
    const primary = demo.getByRole("button", { name: "保存更改" });
    await expect(primary).toHaveAttribute("data-variant", "primary");
    await expect(primary).toHaveAttribute("data-size", "md");

    await primary.click();
    await expect(demo.locator(".docs-live")).toHaveText("已点击 1 次");

    await demo.getByRole("combobox", { name: "variant" }).click();
    await page.getByRole("option", { name: "danger", exact: true }).click();
    await expect(primary).toHaveAttribute("data-variant", "danger");

    await demo.getByRole("combobox", { name: "size" }).click();
    await page.getByRole("option", { name: "lg · 40px", exact: true }).click();
    await expect(primary).toHaveAttribute("data-size", "lg");

    const loading = demo.getByRole("switch", { name: "loading" });
    await loading.click();
    await expect(primary).toBeDisabled();
    await expect(primary).toHaveAttribute("aria-busy", "true");
    await expect(demo.locator(".vis-spin")).toBeVisible();

    await loading.click();
    await expect(primary).toBeEnabled();
    await expect(primary).not.toHaveAttribute("aria-busy", "true");

    await demo.getByRole("switch", { name: "disabled" }).click();
    await expect(primary).toBeDisabled();
    await expect(primary).not.toHaveAttribute("aria-busy", "true");
  });

  test("IconButton playground + Tooltip feedback", async ({ page }) => {
    await openRoute(page, "components/icon-button");
    const demo = page.locator(".docs-demo").first();
    const copy = demo.getByRole("button", { name: "复制链接" });
    await expect(copy).toHaveAttribute("data-variant", "ghost");

    await demo.getByRole("combobox", { name: "variant" }).click();
    await page.getByRole("option", { name: "primary", exact: true }).click();
    await expect(copy).toHaveAttribute("data-variant", "primary");

    await copy.click();
    await expect(demo.locator(".docs-live")).toHaveText("已复制（示例反馈）");

    await page.mouse.move(0, 0);
    await copy.hover();
    await expect(page.getByRole("tooltip")).toHaveText("复制链接");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  });

  test("TextField updates value, error wiring and disabled state", async ({ page }) => {
    await openRoute(page, "components/text-field");
    const input = page.getByLabel("工作区名称");
    await input.fill("Ametrine");
    await expect(page.locator(".docs-demo .docs-live")).toHaveText("当前输入：Ametrine");
    await expect(input).not.toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription("显示在侧边栏与邀请邮件中。");

    await page.getByRole("switch", { name: "错误态" }).click();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(
      page.getByText("名称不能为空，请输入 2–32 个字符。")
    ).toBeVisible();
    await expect(input).toHaveAccessibleDescription("名称不能为空，请输入 2–32 个字符。");
    await expect(
      page.locator(".docs-demo__preview").getByText("显示在侧边栏与邀请邮件中。")
    ).toHaveCount(0);

    await page.getByRole("switch", { name: "禁用" }).click();
    await expect(input).toBeDisabled();
    await page.getByRole("switch", { name: "禁用" }).click();
    await expect(input).toBeEnabled();
  });

  test("TextArea counts characters, shows errors and disables", async ({ page }) => {
    await openRoute(page, "components/text-area");
    const textarea = page.getByLabel("使用说明");
    await textarea.fill("令牌已更新");
    await expect(page.locator(".docs-demo .docs-live")).toHaveText("5 个字符");

    await page.getByRole("switch", { name: "错误态" }).click();
    await expect(textarea).toHaveAttribute("aria-invalid", "true");
    await expect(textarea).toHaveAccessibleDescription("说明不能少于 10 个字符。");

    await page.getByRole("switch", { name: "禁用" }).click();
    await expect(textarea).toBeDisabled();
  });

  test("Select supports mouse and keyboard selection, disabled option and Escape", async ({
    page,
  }) => {
    await openRoute(page, "components/select");
    const demo = page.locator(".docs-demo").first();
    const trigger = demo.getByRole("combobox", { name: "字体栈" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toContainText("选择字体栈");

    // Mouse selection
    await trigger.click();
    const listbox = page.getByRole("listbox");
    await expect(listbox).toBeVisible();
    await expect(page.getByRole("option")).toHaveCount(4);
    await expect(page.getByRole("option", { name: /手写体/ })).toHaveAttribute(
      "aria-disabled",
      "true"
    );
    await page.getByRole("option", { name: "衬线 · Serif" }).click();
    await expect(trigger).toContainText("衬线 · Serif");
    await expect(demo.locator(".docs-live")).toHaveText("value: serif");
    await expect(listbox).toHaveCount(0);
    await expect(trigger).toBeFocused();

    // Keyboard selection (move the pointer away so hover cannot steer the highlight)
    await page.mouse.move(0, 0);
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();
    const serifOption = page.getByRole("option", { name: "衬线 · Serif" });
    await expect(serifOption).toHaveAttribute("data-highlighted", "");
    await expect(serifOption).toBeFocused();
    await page.keyboard.press("ArrowDown");
    const monoOption = page.getByRole("option", { name: "等宽 · Mono" });
    await expect(monoOption).toHaveAttribute("data-highlighted", "");
    await expect(monoOption).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(trigger).toContainText("等宽 · Mono");
    await expect(demo.locator(".docs-live")).toHaveText("value: mono");
    await expect(page.getByRole("listbox")).toHaveCount(0);

    // Escape closes and keeps focus on trigger
    await expect(trigger).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(trigger).toBeFocused();

    // Error + disabled controls
    await page.getByRole("switch", { name: "错误态" }).click();
    await expect(trigger).toHaveAttribute("aria-invalid", "true");
    await expect(trigger).toHaveAccessibleDescription("请选择一个可用的字体栈。");
    await page.getByRole("switch", { name: "禁用" }).click();
    await expect(trigger).toBeDisabled();
  });

  test("Checkbox select-all, indeterminate, label click and Space", async ({ page }) => {
    await openRoute(page, "components/checkbox");
    const demo = page.locator(".docs-demo").first();
    const all = demo.getByRole("checkbox", { name: /全部通知/ });
    const mail = demo.getByRole("checkbox", { name: "邮件通知" });
    const weekly = demo.getByRole("checkbox", { name: "每周摘要" });
    const updates = demo.getByRole("checkbox", { name: "产品更新" });

    await expect(all).toHaveAttribute("aria-checked", "mixed");
    await expect(mail).toHaveAttribute("aria-checked", "true");
    await expect(weekly).toHaveAttribute("aria-checked", "false");
    await expect(demo.locator(".docs-live")).toHaveText("已选 1 / 3 项");

    await all.click();
    await expect(all).toHaveAttribute("aria-checked", "true");
    await expect(weekly).toHaveAttribute("aria-checked", "true");
    await expect(updates).toHaveAttribute("aria-checked", "true");
    await expect(demo.locator(".docs-live")).toHaveText("已选 3 / 3 项");

    await weekly.click();
    await expect(all).toHaveAttribute("aria-checked", "mixed");
    await expect(weekly).toHaveAttribute("aria-checked", "false");
    await expect(demo.locator(".docs-live")).toHaveText("已选 2 / 3 项");

    await demo.getByText("每周摘要", { exact: true }).click();
    await expect(weekly).toHaveAttribute("aria-checked", "true");
    await expect(demo.locator(".docs-live")).toHaveText("已选 3 / 3 项");

    await updates.focus();
    await page.keyboard.press("Space");
    await expect(updates).toHaveAttribute("aria-checked", "false");
    await expect(all).toHaveAttribute("aria-checked", "mixed");
  });

  test("Switch toggles by click, label and Space", async ({ page }) => {
    await openRoute(page, "components/switch");
    const demo = page.locator(".docs-demo").first();
    const autoSave = demo.getByRole("switch", { name: /自动保存/ });
    const digest = demo.getByRole("switch", { name: /每周摘要/ });
    const updates = demo.getByRole("switch", { name: /产品更新/ });

    await expect(autoSave).toHaveAttribute("aria-checked", "true");
    await expect(demo.locator(".docs-live")).toHaveText("已启用 1 / 3 项");

    await digest.click();
    await expect(digest).toHaveAttribute("aria-checked", "true");
    await expect(demo.locator(".docs-live")).toHaveText("已启用 2 / 3 项");

    await demo.getByText("自动保存", { exact: true }).click();
    await expect(autoSave).toHaveAttribute("aria-checked", "false");
    await expect(demo.locator(".docs-live")).toHaveText("已启用 1 / 3 项");

    await updates.focus();
    await page.keyboard.press("Space");
    await expect(updates).toHaveAttribute("aria-checked", "true");
    await expect(demo.locator(".docs-live")).toHaveText("已启用 2 / 3 项");
  });

  test("Alert dismisses individually and restores all", async ({ page }) => {
    await openRoute(page, "components/alert");
    const demo = page.locator(".docs-demo").first();
    await expect(demo.locator(".vis-alert")).toHaveCount(4);
    await expect(demo.locator(".docs-demo__preview").getByRole("status")).toHaveCount(2);
    await expect(demo.getByRole("alert")).toHaveCount(2);

    await demo.getByRole("button", { name: "关闭对比度提示" }).click();
    await expect(demo.locator(".vis-alert")).toHaveCount(3);
    await expect(demo.getByText("对比度门禁通过")).toHaveCount(0);

    for (const label of ["关闭令牌构建提示", "关闭过期提示", "关闭失败提示"]) {
      await demo.getByRole("button", { name: label }).click();
    }
    await expect(demo.locator(".vis-alert")).toHaveCount(0);
    await expect(demo.getByText("全部提示已关闭")).toBeVisible();

    await demo.getByRole("button", { name: "恢复全部" }).click();
    await expect(demo.locator(".vis-alert")).toHaveCount(4);
  });

  test("Tabs activates on click, arrows (skipping disabled selection), Home and End", async ({
    page,
  }) => {
    await openRoute(page, "components/tabs");
    const demo = page.locator(".docs-demo").first();
    const tablist = demo.getByRole("tablist", { name: "令牌范围" });
    const overview = tablist.getByRole("tab", { name: "概览" });
    const tokens = tablist.getByRole("tab", { name: "令牌" });
    const a11y = tablist.getByRole("tab", { name: "无障碍" });
    const experimental = tablist.getByRole("tab", { name: "实验性" });

    await expect(overview).toHaveAttribute("aria-selected", "true");
    await expect(overview).toHaveAttribute("aria-controls");
    await expect(demo.getByText("VisibleUI 只有一个主题 Visible", { exact: false })).toBeVisible();

    await tokens.click();
    await expect(tokens).toHaveAttribute("aria-selected", "true");
    await expect(overview).toHaveAttribute("aria-selected", "false");
    await expect(demo.getByText("color", { exact: true })).toBeVisible();

    await tokens.focus();
    await page.keyboard.press("ArrowRight");
    await expect(a11y).toBeFocused();
    await expect(a11y).toHaveAttribute("aria-selected", "true");
    await expect(demo.getByText("标签列表使用", { exact: false })).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(experimental).toBeFocused();
    await expect(experimental).toHaveAttribute("aria-disabled", "true");
    await expect(experimental).toHaveAttribute("aria-selected", "false");
    await expect(demo.getByText("标签列表使用", { exact: false })).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(overview).toBeFocused();
    await expect(overview).toHaveAttribute("aria-selected", "true");

    await page.keyboard.press("End");
    await expect(experimental).toBeFocused();
    await expect(experimental).toHaveAttribute("aria-selected", "false");
    await page.keyboard.press("Home");
    await expect(overview).toBeFocused();
    await expect(overview).toHaveAttribute("aria-selected", "true");
  });

  test("Dialog traps focus, closes on Escape, Save, close button and backdrop", async ({
    page,
  }) => {
    await openRoute(page, "components/dialog");
    const demo = page.locator(".docs-demo").first();
    const trigger = demo.getByRole("button", { name: "重命名工作区" });

    await trigger.click();
    let dialog = page.getByRole("dialog", { name: "重命名工作区" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    await expect(dialog).toHaveAttribute("aria-describedby", /\S+/);
    await expect(dialog).toContainText("所有成员都会看到新名称");

    for (let index = 0; index < 8; index++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() =>
        Boolean(document.activeElement?.closest('[role="dialog"]'))
      );
      expect(inside).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    // Save closes the dialog and reports the new name
    await trigger.click();
    dialog = page.getByRole("dialog", { name: "重命名工作区" });
    await expect(dialog).toBeVisible();
    await dialog.getByLabel("工作区名称").fill("Ametrine UI");
    await dialog.getByRole("button", { name: "保存更改" }).click();
    await expect(dialog).toBeHidden();
    await expect(demo.locator(".docs-live")).toHaveText("已保存：Ametrine UI");
    await expect(trigger).toBeFocused();

    // Built-in close button
    await trigger.click();
    dialog = page.getByRole("dialog", { name: "重命名工作区" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "关闭" }).click();
    await expect(dialog).toBeHidden();

    // Backdrop click
    await trigger.click();
    dialog = page.getByRole("dialog", { name: "重命名工作区" });
    await expect(dialog).toBeVisible();
    await page.mouse.click(20, 400);
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    // Sizes
    const sizesDemo = page.locator(".docs-demo").nth(1);
    for (const size of ["sm", "md", "lg"] as const) {
      await sizesDemo.getByRole("button", { name: `size ${size}`, exact: true }).click();
      const sized = page.getByRole("dialog", { name: `尺寸 ${size}` });
      await expect(sized).toBeVisible();
      await expect(sized).toHaveAttribute("data-size", size);
      await sized.locator(".vis-dialog__close").click();
      await expect(sized).toBeHidden();
    }
  });

  test("Tooltip opens on hover and focus, links aria-describedby and closes with Escape", async ({
    page,
  }) => {
    await openRoute(page, "components/tooltip");
    const demo = page.locator(".docs-demo").first();
    const hoverTrigger = demo.getByRole("button", { name: "复制（上方提示）" });
    const focusTrigger = demo.getByRole("button", { name: "设置（下方提示）" });

    await expect(page.getByRole("tooltip")).toHaveCount(0);
    await expect(hoverTrigger).not.toHaveAttribute("aria-describedby");

    await hoverTrigger.hover();
    const tooltip = page.getByRole("tooltip");
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText("上方：复制链接");
    await expect(hoverTrigger).toHaveAttribute("aria-describedby", /\S+/);
    const describedBy = await hoverTrigger.getAttribute("aria-describedby");
    await expect(page.locator(`#${describedBy}`)).toHaveRole("tooltip");

    await page.keyboard.press("Escape");
    await expect(tooltip).toHaveCount(0);
    await expect(hoverTrigger).not.toHaveAttribute("aria-describedby");

    await focusTrigger.focus();
    await expect(page.getByRole("tooltip")).toHaveText("下方：打开设置");
    await expect(page.getByRole("tooltip")).toBeVisible();
    await focusTrigger.blur();
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  });

  test("Button playground controls are keyboard accessible from the Select trigger", async ({
    page,
  }) => {
    await openRoute(page, "components/button");
    const demo = page.locator(".docs-demo").first();
    const variant = demo.getByRole("combobox", { name: "variant" });
    await variant.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.waitForTimeout(150);
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await expect(variant).toContainText("danger");
    await expect(demo.getByRole("button", { name: "保存更改" })).toHaveAttribute(
      "data-variant",
      "danger"
    );
  });

  test("Link demo toggles external mode with target, rel and icon", async ({ page }) => {
    await openRoute(page, "components/link");
    const demo = page.locator(".docs-demo").first();
    const link = demo.getByRole("link", { name: /Button 组件文档/ });
    await expect(link).not.toHaveAttribute("target");
    await expect(link.locator(".vis-link__external")).toHaveCount(0);

    await demo.getByRole("switch", { name: "外链模式" }).click();
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAttribute("aria-label", "Button 组件文档 （在新标签页打开）");
    await expect(link.locator(".vis-link__external")).toBeVisible();
    await expect(demo.locator(".docs-live")).toContainText("外链（新标签页打开）");
  });

  test("Kbd captures pressed keys and switches size", async ({ page }) => {
    await openRoute(page, "components/kbd");
    const demo = page.locator(".docs-demo").first();
    const capture = demo.locator(".docs-key-capture");
    await capture.focus();
    await page.keyboard.press("k");
    await expect(capture).toContainText("上次按键");
    await expect(capture.locator(".vis-kbd")).toHaveText("K");

    await page.keyboard.press("ArrowUp");
    await expect(capture.locator(".vis-kbd")).toHaveText("↑");
    await page.keyboard.press("Escape");
    await expect(capture.locator(".vis-kbd")).toHaveText("Esc");

    await demo.getByRole("combobox", { name: "size" }).click();
    await page.getByRole("option", { name: "sm · 20px", exact: true }).click();
    await expect(capture.locator(".vis-kbd")).toHaveAttribute("data-size", "sm");
  });

  test("Skeleton demo toggles loading state with aria-busy", async ({ page }) => {
    await openRoute(page, "components/skeleton");
    const demo = page.locator(".docs-demo").first();
    const region = demo.locator(".docs-skeleton-demo");
    const toggle = demo.getByRole("switch", { name: "加载中" });
    await expect(region).toHaveAttribute("aria-busy", "true");
    await expect(demo.locator(".vis-skeleton").first()).toBeVisible();
    await expect(demo.locator(".docs-live")).toHaveText("加载中（骨架占位）");
    await expect(region).toContainText("正在加载令牌管线说明");

    await toggle.click();
    await expect(region).toHaveAttribute("aria-busy", "false");
    await expect(demo.locator(".vis-skeleton")).toHaveCount(0);
    await expect(region).toContainText("令牌管线");
    await expect(demo.locator(".docs-live")).toHaveText("已载入真实内容");

    await toggle.click();
    await expect(region).toHaveAttribute("aria-busy", "true");
    await expect(demo.locator(".vis-skeleton").first()).toBeVisible();
  });

  test("Popover demo applies filters, cancels, and closes with Escape", async ({ page }) => {
    await openRoute(page, "components/popover");
    const demo = page.locator(".docs-demo").first();
    const trigger = demo.getByRole("button", { name: "筛选" });
    const popover = page.getByRole("dialog", { name: "筛选组件" });

    await trigger.click();
    await expect(popover).toBeVisible();
    await expect(popover.getByRole("heading", { name: "筛选组件" })).toBeVisible();
    await expect(popover.getByRole("checkbox", { name: "表单" })).toHaveAttribute(
      "aria-checked",
      "true"
    );

    await popover.getByRole("checkbox", { name: "浮层" }).click();
    await popover.getByRole("button", { name: "应用" }).click();
    await expect(popover).toHaveCount(0);
    await expect(demo.locator(".docs-live")).toHaveText("已应用：表单、浮层");
    await expect(trigger).toBeFocused();

    await trigger.click();
    await expect(popover).toBeVisible();
    await expect(popover.getByRole("checkbox", { name: "浮层" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
    await popover.getByRole("checkbox", { name: "表单" }).click();
    await popover.getByRole("button", { name: "取消" }).click();
    await expect(popover).toHaveCount(0);
    await expect(demo.locator(".docs-live")).toHaveText("已应用：表单、浮层");

    await trigger.click();
    await expect(popover).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popover).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("Menu demo selects actions, skips disabled item and supports keyboard", async ({
    page,
  }) => {
    await openRoute(page, "components/menu");
    const demo = page.locator(".docs-demo").first();
    const trigger = demo.getByRole("button", { name: "操作" });

    await trigger.click();
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("menuitem", { name: "移动到归档" })).toHaveAttribute(
      "aria-disabled",
      "true"
    );
    await page.getByRole("menuitem", { name: /重命名/ }).click();
    await expect(menu).toHaveCount(0);
    await expect(demo.locator(".docs-live")).toHaveText("上次动作：重命名");

    await trigger.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await page.getByRole("menuitem", { name: /删除/ }).click();
    await expect(demo.locator(".docs-live")).toHaveText("上次动作：删除");

    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("Accordion toggles items, respects disabled item and moves focus with arrows", async ({
    page,
  }) => {
    await openRoute(page, "components/accordion");
    const demo = page.locator(".docs-demo").first();
    const tokens = demo.getByRole("button", { name: "令牌从哪里来？" });
    const theme = demo.getByRole("button", { name: "有哪些主题？" });
    const shape = demo.getByRole("button", { name: "为什么所有组件都是直角？" });
    const nested = demo.getByRole("button", { name: "支持嵌套子面板吗？" });

    await expect(tokens).toHaveAttribute("aria-expanded", "true");
    await expect(theme).toHaveAttribute("aria-expanded", "false");
    const preview = demo.locator(".docs-demo__preview");
    await expect(preview.getByText("唯一事实源是", { exact: false })).toBeVisible();
    await expect(nested).toBeDisabled();

    await theme.click();
    await expect(theme).toHaveAttribute("aria-expanded", "true");
    await expect(tokens).toHaveAttribute("aria-expanded", "false");
    await expect(preview.getByText("只有 Visible 一个主题", { exact: false })).toBeVisible();

    await tokens.focus();
    await page.keyboard.press("ArrowDown");
    await expect(theme).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(shape).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(tokens).toBeFocused();
    await page.keyboard.press("End");
    await expect(shape).toBeFocused();
    await page.keyboard.press("Space");
    await expect(shape).toHaveAttribute("aria-expanded", "true");
    await expect(preview.getByText("圆角令牌全部为 0", { exact: false })).toBeVisible();
  });

  test("Field demo validates required fields, server errors and saves", async ({ page }) => {
    await openRoute(page, "components/field");
    const demo = page.locator(".docs-demo").first();
    const name = demo.getByRole("textbox", { name: "工作区名称" });
    const email = demo.getByRole("textbox", { name: "邮箱" });
    const save = demo.getByRole("button", { name: "保存设置" });

    await expect(name).toHaveAccessibleDescription("显示在侧边栏与邀请邮件中。");
    await name.fill("");
    await save.click();
    await expect(demo.getByRole("alert")).toHaveText("名称为必填项。");
    await expect(name).toHaveAttribute("aria-invalid", "true");

    await name.fill("Ametrine");
    await demo.getByRole("switch", { name: "服务端错误" }).click();
    await save.click();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(demo.getByRole("alert")).toContainText("已被占用");
    await expect(demo.locator(".docs-live")).toHaveText("等待保存");

    await email.fill("ops@ametrine.dev");
    await expect(demo.getByRole("alert")).toHaveCount(0);
    await save.click();
    await expect(demo.locator(".docs-live")).toHaveText("已保存设置");
  });

  test("Combobox demo searches asynchronously, selects and handles directory errors", async ({
    page,
  }) => {
    await openRoute(page, "components/combobox");
    const demo = page.locator(".docs-demo").first();
    const approver = demo.getByRole("combobox", { name: "审批人" });
    await approver.fill("Grace");
    await page.getByRole("option", { name: /Grace Hopper/ }).click();
    await expect(demo.locator(".docs-demo__preview").getByRole("status")).toContainText("当前审批人：grace");

    await approver.fill("");
    await approver.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("option", { name: /Ada Lovelace/ })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toHaveCount(0);

    await demo.getByRole("switch", { name: "模拟目录错误" }).click();
    await approver.fill("Lin");
    await approver.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByText("目录服务暂不可用，请稍后重试。")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toHaveCount(0);

    const channelChips = demo.locator(".vis-combobox__chip");
    await expect(channelChips).toHaveCount(2);
    await demo.getByRole("button", { name: "移除 邮件" }).click();
    await expect(channelChips).toHaveCount(1);
  });

  test("NumberField demo steps, validates range and toggles disabled", async ({ page }) => {
    await openRoute(page, "components/number-field");
    const demo = page.locator(".docs-demo").first();
    const seats = demo.getByRole("textbox", { name: "席位数" });
    await expect(seats).toHaveValue("4");
    await demo.getByRole("button", { name: "增加" }).first().click();
    await expect(seats).toHaveValue("5");
    await seats.fill("25");
    await expect(demo.getByText("当前套餐最多 20 个席位。")).toBeVisible();
    await demo.getByRole("button", { name: "重置" }).click();
    await expect(seats).toHaveValue("4");

    await demo.getByRole("switch", { name: "禁用" }).click();
    await expect(seats).toBeDisabled();
    await expect(demo.getByRole("button", { name: "增加" }).first()).toBeDisabled();
  });

  test("Toast demo shows tones, dismisses, runs undo and promise states", async ({ page }) => {
    await openRoute(page, "components/toast");
    const demo = page.locator(".docs-demo").first();
    await demo.getByRole("button", { name: "保存成功" }).click();
    const saved = page.getByRole("dialog", { name: "设置已保存" });
    await expect(saved).toBeVisible();
    await saved.getByRole("button", { name: "关闭通知" }).click();
    await expect(saved).toHaveCount(0);

    await demo.getByRole("button", { name: "带撤销 action" }).click();
    const removed = page.getByRole("dialog", { name: "成员已移除" });
    await expect(removed).toBeVisible();
    await removed.getByRole("button", { name: "撤销" }).click();
    await expect(demo.locator(".docs-live")).toContainText("撤销次数：1");

    await demo.getByRole("button", { name: "Promise 进度" }).click();
    await expect(page.getByText("正在保存工作区设置…")).toBeVisible();
    await expect(page.getByText("已保存并生效")).toBeVisible({ timeout: 3000 });
    await demo.getByRole("button", { name: "全部关闭" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Drawer demo traps focus, validates and returns focus on Escape", async ({ page }) => {
    await openRoute(page, "components/drawer");
    const demo = page.locator(".docs-demo").first();
    const trigger = demo.getByRole("button", { name: "邀请成员" });
    await trigger.click();
    const drawer = page.getByRole("dialog", { name: "邀请成员" });
    await expect(drawer).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toHaveCount(0);
    await expect(trigger).toBeFocused();

    await trigger.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("button", { name: "发送邀请" }).click();
    await expect(drawer.getByText("请输入有效的邮箱地址。")).toBeVisible();
    await drawer.getByRole("textbox", { name: "邮箱" }).fill("new@ametrine.dev");
    await drawer.getByRole("button", { name: "发送邀请" }).click();
    await expect(drawer).toHaveCount(0);
    await expect(page.getByRole("dialog", { name: "邀请已发送" })).toBeVisible();
  });

  test("DataTable demo sorts, paginates, searches, selects and shows states", async ({
    page,
  }) => {
    await openRoute(page, "components/data-table");
    const demo = page.locator(".docs-demo").first();
    const table = demo.getByRole("table", { name: "工作区成员" });
    const firstRow = table.locator(".vis-table__body .vis-table__row").first();
    await expect(table.locator(".vis-table__body .vis-table__row")).toHaveCount(3);
    await expect(demo.getByText("1–3 / 8")).toBeVisible();

    const nameHeader = table.getByRole("columnheader", { name: "成员", exact: true });
    await nameHeader.getByRole("button", { name: "成员" }).click();
    await expect(nameHeader).toHaveAttribute("aria-sort", "ascending");
    await expect(firstRow).toContainText("Ada Lovelace");
    await nameHeader.getByRole("button", { name: "成员" }).click();
    await expect(nameHeader).toHaveAttribute("aria-sort", "descending");
    await expect(firstRow).toContainText("Margaret Hamilton");

    await demo.getByRole("button", { name: "下一页" }).click();
    await expect(demo.getByText("4–6 / 8")).toBeVisible();

    const search = demo.getByRole("textbox", { name: "搜索成员" });
    await search.fill("Grace");
    await expect(demo.getByText("1–1 / 1")).toBeVisible();
    await table.getByRole("checkbox", { name: "选择 Grace Hopper" }).click();
    await expect(demo.getByText("已选 1")).toBeVisible();
    await demo.getByRole("button", { name: "清空选择" }).click();
    await expect(demo.getByText("已选 1")).toHaveCount(0);
    await demo.getByRole("button", { name: "清空搜索" }).click();

    await demo.getByRole("switch", { name: "加载中" }).click();
    await expect(demo.locator(".docs-demo__preview").getByRole("status")).toContainText("正在加载成员");
    await demo.getByRole("switch", { name: "加载中" }).click();
    await demo.getByRole("switch", { name: "加载错误" }).click();
    await expect(demo.getByRole("alert")).toContainText("无法加载成员列表");
    await demo.getByRole("button", { name: "重试" }).click();
    await expect(demo.getByRole("alert")).toHaveCount(0);
    await expect(table).toBeVisible();
  });

  test("Settings pattern completes save, validation, server error, drawer and undo flow", async ({
    page,
  }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "设置页" }).click();
    const task = page.locator(".docs-task-page");
    const name = task.getByRole("textbox", { name: "工作区名称" });
    const save = task.getByRole("button", { name: "保存设置" });

    await name.fill("");
    await save.click();
    await expect(task.getByText("工作区名称为必填项。")).toBeVisible();
    await expect(task.getByRole("alert").first()).toContainText("请修正表单中的错误");

    await name.fill("Ametrine");
    await task.getByRole("switch", { name: "服务端错误" }).click();
    await save.click();
    await expect(task.getByText("名称「Ametrine」已被其他工作区使用。").first()).toBeVisible();
    await expect(task.locator(".docs-live")).toHaveText("保存失败");

    await task.getByRole("switch", { name: "服务端错误" }).click();
    await save.click();
    await expect(task.locator(".docs-live")).toHaveText("已保存", { timeout: 3000 });
    await expect(page.getByRole("dialog", { name: "工作区设置已保存" })).toBeVisible();

    await task.getByRole("button", { name: "添加成员" }).click();
    const addDrawer = page.getByRole("dialog", { name: "添加成员", exact: true });
    await expect(addDrawer).toBeVisible();
    await addDrawer.getByRole("button", { name: "发送邀请" }).click();
    await expect(addDrawer.getByText("请输入成员姓名。")).toBeVisible();
    await addDrawer.getByRole("textbox", { name: "姓名" }).fill("New Member");
    await addDrawer.getByRole("textbox", { name: "邮箱" }).fill("new@ametrine.dev");
    await addDrawer.getByRole("button", { name: "发送邀请" }).click();
    await expect(addDrawer).toHaveCount(0, { timeout: 3000 });
    await expect(page.getByRole("dialog", { name: "已添加成员" })).toBeVisible();

    const search = task.getByRole("textbox", { name: "搜索成员" });
    await search.fill("New Member");
    await expect(task.getByText("New Member", { exact: true })).toBeVisible();
    await task.getByRole("checkbox", { name: "选择 New Member" }).click();
    await task.getByRole("button", { name: "移除所选" }).click();
    const confirm = page.getByRole("alertdialog", { name: "移除 1 名成员？" });
    await expect(confirm).toBeVisible();
    await confirm.getByRole("button", { name: "确认移除" }).click();
    await expect(confirm).toHaveCount(0);
    await expect(task.getByText("没有匹配的成员")).toBeVisible();
    const removedToast = page.getByRole("dialog", { name: "已移除 1 名成员" });
    await expect(removedToast).toBeVisible();
    await removedToast.getByRole("button", { name: "撤销" }).click();
    await expect(task.getByText("New Member", { exact: true })).toBeVisible();
    await expect(page.getByRole("dialog", { name: "已恢复成员" })).toBeVisible();
  });

  test("Form errors pattern handles field, server and success states", async ({ page }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "表单错误与提交" }).click();
    const demo = page.locator(".vis-tabs__panel:not([hidden]) .docs-demo").first();
    const submit = demo.getByRole("button", { name: "发送邀请" });
    await submit.click();
    await expect(demo.getByText("请输入有效的邮箱地址。")).toBeVisible();

    await demo.getByRole("textbox", { name: "邮箱" }).fill("ops@ametrine.dev");
    await demo.getByRole("switch", { name: "模拟服务端错误" }).click();
    await submit.click();
    await expect(
      demo.getByText("该邮箱已被邀请，请更换邮箱或检查待处理邀请。").first(),
    ).toBeVisible({ timeout: 3000 });
    await expect(demo.getByRole("alert").first()).toContainText("服务端拒绝了请求");

    await demo.getByRole("switch", { name: "模拟服务端错误" }).click();
    await submit.click();
    await expect(demo.locator(".docs-demo__preview").getByRole("status")).toContainText("邀请已发送", { timeout: 3000 });
    await expect(page.getByRole("dialog", { name: "邀请已发送" })).toBeVisible();
  });

  test("Confirm undo pattern traps focus, confirms with pending and restores", async ({
    page,
  }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "确认与撤销" }).click();
    const demo = page.locator(".vis-tabs__panel:not([hidden]) .docs-demo").first();
    const list = demo.getByRole("group", { name: "API 令牌列表" });
    const trigger = demo.getByRole("button", { name: "吊销" }).first();
    await trigger.click();
    const dialog = page.getByRole("alertdialog", { name: "吊销「生产部署令牌」？" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "取消" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();

    await trigger.click();
    await dialog.getByRole("button", { name: "确认吊销" }).click();
    await expect(dialog).toHaveCount(0, { timeout: 3000 });
    await expect(list.getByText("生产部署令牌")).toHaveCount(0);
    await expect(list).toBeFocused();
    const toast = page.getByRole("dialog", { name: "已吊销 生产部署令牌" });
    await expect(toast).toBeVisible();
    await toast.getByRole("button", { name: "撤销" }).click();
    await expect(list.getByText("生产部署令牌")).toBeVisible();
    await expect(demo.locator(".docs-demo__preview").getByRole("status")).toContainText("已恢复 1 次");
  });

  test("Table toolbar pattern filters, clears empty state and handles loading/error", async ({
    page,
  }) => {
    await openRoute(page, "patterns");
    await page.getByRole("tab", { name: "表格工具栏与筛选" }).click();
    const demo = page.locator(".vis-tabs__panel:not([hidden]) .docs-demo").first();
    const search = demo.getByRole("textbox", { name: "搜索成员" });
    await search.fill("zzz");
    await expect(demo.locator(".vis-data-table__state").getByText("没有匹配的成员")).toBeVisible();
    await demo.getByRole("button", { name: "清除筛选" }).click();
    await expect(demo.locator(".vis-data-table__state")).toHaveCount(0);
    await expect(demo.getByRole("table", { name: "工作区成员" })).toBeVisible();

    await demo.getByRole("combobox", { name: "角色" }).click();
    await page.getByRole("option", { name: "管理员", exact: true }).click();
    await expect(demo.getByText("1–2 / 2")).toBeVisible();
    await demo.getByRole("combobox", { name: "角色" }).click();
    await page.getByRole("option", { name: "全部角色", exact: true }).click();
    await expect(demo.getByText("1–3 / 8")).toBeVisible();

    await demo.getByRole("switch", { name: "加载中" }).click();
    await expect(demo.locator(".docs-demo__preview").getByRole("status")).toContainText("正在加载成员");
    await demo.getByRole("switch", { name: "加载中" }).click();
    await demo.getByRole("switch", { name: "加载错误" }).click();
    await expect(demo.getByRole("alert")).toContainText("无法加载成员列表");
    await demo.getByRole("button", { name: "重试" }).click();
    await expect(demo.getByRole("alert")).toHaveCount(0);
  });

  test("Table demo filters rows and updates live count", async ({ page }) => {
    await openRoute(page, "components/table");
    const demo = page.locator(".docs-demo").first();
    const rows = demo.locator(".vis-table__body .vis-table__row");
    await expect(rows).toHaveCount(4);
    await expect(demo.locator(".docs-live")).toContainText("显示 4 / 4 行");

    await demo.getByRole("combobox", { name: "状态筛选" }).click();
    await page.getByRole("option", { name: "待生成", exact: true }).click();
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("native.ts");
    await expect(rows.first()).toContainText("待生成");
    await expect(demo.locator(".docs-live")).toContainText("显示 1 / 4 行");

    await demo.getByRole("combobox", { name: "状态筛选" }).click();
    await page.getByRole("option", { name: "已生成", exact: true }).click();
    await expect(rows).toHaveCount(3);
    await expect(demo.locator(".docs-live")).toContainText("显示 3 / 4 行");

    await demo.getByRole("combobox", { name: "状态筛选" }).click();
    await page.getByRole("option", { name: "全部", exact: true }).click();
    await expect(rows).toHaveCount(4);
  });

  test("ScrollArea demo draws a thumb, scrolls by wheel/rail and stays a named region", async ({
    page,
  }) => {
    await openRoute(page, "components/scroll-area");
    await page.waitForTimeout(300);
    const root = page.locator(".docs-demo .vis-scroll-area").first();
    const viewport = root.locator(".vis-scroll-area__viewport");
    const thumb = root.locator(".vis-scroll-area__thumb");
    await expect(viewport).toHaveAttribute("role", "region");
    await expect(viewport).toHaveAccessibleName("纵向滚动示例");
    await expect(root).toHaveAttribute("data-overflow-y", "true");
    await expect(thumb).toHaveCSS("width", "4px");

    const firstTransform = await thumb.evaluate((el) => (el as HTMLElement).style.transform);
    await viewport.hover();
    await page.mouse.wheel(0, 120);
    await expect
      .poll(async () => thumb.evaluate((el) => (el as HTMLElement).style.transform))
      .not.toBe(firstTransform);
    expect(await viewport.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);

    await viewport.evaluate((el) => {
      el.scrollTop = 0;
    });
    await expect
      .poll(async () => thumb.evaluate((el) => (el as HTMLElement).style.transform))
      .toBe(firstTransform);
    const rail = root.locator(".vis-scroll-area__rail[data-orientation='vertical']");
    const railBox = await rail.boundingBox();
    expect(railBox).not.toBeNull();
    if (railBox) {
      await page.mouse.click(railBox.x + railBox.width / 2, railBox.y + railBox.height - 12);
    }
    await expect.poll(async () => viewport.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);

    const thumbBox = await thumb.boundingBox();
    expect(thumbBox).not.toBeNull();
    if (thumbBox) {
      await viewport.evaluate((el) => {
        el.scrollTop = 0;
      });
      await expect
        .poll(async () => thumb.evaluate((el) => (el as HTMLElement).style.transform))
        .toBe(firstTransform);
      const box = await thumb.boundingBox();
      if (box) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 48, { steps: 4 });
        await page.mouse.up();
      }
      await expect.poll(async () => viewport.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    }
  });

  test("CodeBlock copies source with visible and announced feedback", async ({ page }) => {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await openRoute(page, "components/code-block");
    const demo = page.locator(".docs-demo").first();
    const block = demo.locator(".docs-demo__preview .vis-code-block");
    const copy = block.getByRole("button", { name: "复制" });
    await expect(block.locator(".vis-code-block__token--keyword").first()).toBeVisible();
    await copy.click();
    await expect(block.getByRole("button", { name: "已复制" })).toBeVisible();
    await expect(block.getByRole("status")).toHaveText("已复制");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      'import { Button } from "@visible-ui/react/button";'
    );
    await expect(block.getByRole("button", { name: "复制" })).toBeVisible({ timeout: 3000 });
  });

  test("Style prompt copies full and compact prompts with feedback", async ({ page }) => {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await openRoute(page, "start/style-prompt");
    const tabs = page.getByRole("tablist", { name: "提示词版本" });
    const fullTab = tabs.getByRole("tab", { name: "完整版" });
    const compactTab = tabs.getByRole("tab", { name: "精简版" });
    await expect(fullTab).toHaveAttribute("aria-selected", "true");

    const panels = page.locator(".vis-tabs__panel");
    const fullBlock = panels.nth(0).locator(".vis-code-block");
    await expect(panels.nth(0)).toBeVisible();
    await expect(fullBlock).toContainText("0 圆角");
    await expect(fullBlock).toContainText("packages/react/src/styles/visible-ui.css");
    await fullBlock.getByRole("button", { name: "复制" }).click();
    await expect(fullBlock.getByRole("button", { name: "已复制" })).toBeVisible();
    await expect(fullBlock.getByRole("status")).toHaveText("已复制");
    const fullText = await page.evaluate(() => navigator.clipboard.readText());
    expect(fullText).toContain("# VisibleUI 风格提示词");
    expect(fullText).toContain("packages/react/src/styles/visible-ui.css");
    expect(fullText).toContain("VisibleUIProvider");
    await expect(fullBlock.getByRole("button", { name: "复制" })).toBeVisible({ timeout: 3000 });

    await fullTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(compactTab).toHaveAttribute("aria-selected", "true");
    const compactBlock = panels.nth(1).locator(".vis-code-block");
    await expect(panels.nth(0)).toBeHidden();
    await expect(panels.nth(1)).toBeVisible();
    await expect(compactBlock).toContainText("VisibleUI 尚未提供");
    await compactBlock.getByRole("button", { name: "复制" }).click();
    await expect(compactBlock.getByRole("button", { name: "已复制" })).toBeVisible();
    await expect(compactBlock.getByRole("status")).toHaveText("已复制");
    const compactText = await page.evaluate(() => navigator.clipboard.readText());
    expect(compactText).toContain("VisibleUIProvider");
    expect(compactText).not.toContain("# VisibleUI 风格提示词");
    expect(compactText.length).toBeLessThan(fullText.length);
  });
});
