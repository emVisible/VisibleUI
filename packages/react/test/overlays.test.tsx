import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Button,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../src";

describe("Popover", () => {
  it("opens from its trigger with title and description wiring", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" />}>筛选</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>筛选组件</PopoverTitle>
          <PopoverDescription>按分类过滤组件索引。</PopoverDescription>
          <p>面板内容</p>
        </PopoverContent>
      </Popover>
    );
    const trigger = screen.getByRole("button", { name: "筛选" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(document.querySelector(".vis-popover")).toBeNull();

    await user.click(trigger);
    expect(await screen.findByText("筛选组件")).toBeVisible();
    const popup = document.querySelector(".vis-popover") as HTMLElement;
    expect(popup).toBeVisible();
    expect(popup).toHaveTextContent("面板内容");
    expect(popup).toHaveAttribute("aria-labelledby");
    expect(popup).toHaveAttribute("aria-describedby");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" />}>打开</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>标题</PopoverTitle>
        </PopoverContent>
      </Popover>
    );
    const trigger = screen.getByRole("button", { name: "打开" });
    await user.click(trigger);
    await screen.findByText("标题");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.querySelector(".vis-popover")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("closes from PopoverClose and supports controlled state", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Popover onOpenChange={onOpenChange}>
        <PopoverTrigger render={<Button variant="secondary" />}>选项</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>选项</PopoverTitle>
          <PopoverClose render={<Button variant="ghost" />}>完成</PopoverClose>
        </PopoverContent>
      </Popover>
    );
    await user.click(screen.getByRole("button", { name: "选项" }));
    await screen.findByText("完成");
    await user.click(screen.getByRole("button", { name: "完成" }));
    await waitFor(() => expect(document.querySelector(".vis-popover")).toBeNull());
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it("carries the nearest data-mode into the portal and tracks changes while open", async () => {
    const user = userEvent.setup();
    function ModeDemo() {
      const [mode, setMode] = useState("light");
      return (
        <>
          <div data-mode={mode}>
            <Popover open>
              <PopoverTrigger render={<Button variant="secondary" />}>主题</PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>主题面板</PopoverTitle>
              </PopoverContent>
            </Popover>
          </div>
          <button type="button" onClick={() => setMode("dark")}>
            切换模式
          </button>
        </>
      );
    }
    render(<ModeDemo />);
    const popup = await waitFor(() => {
      const node = document.querySelector(".vis-popover");
      if (!node) throw new Error("popover not mounted");
      return node as HTMLElement;
    });
    expect(popup.closest("[data-mode]")).toHaveAttribute("data-mode", "light");
    await user.click(screen.getByRole("button", { name: "切换模式" }));
    expect(popup.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
  });

  it("opens with the keyboard and moves focus into the panel", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" />}>键盘打开</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>键盘面板</PopoverTitle>
          <button type="button">内部按钮</button>
        </PopoverContent>
      </Popover>
    );
    await user.tab();
    const trigger = screen.getByRole("button", { name: "键盘打开" });
    expect(trigger).toHaveFocus();
    await user.keyboard("{Enter}");
    await screen.findByText("键盘面板");
    await waitFor(() => {
      const popup = document.querySelector(".vis-popover") as HTMLElement;
      expect(popup.contains(document.activeElement)).toBe(true);
    });
  });
});

describe("Menu", () => {
  it("opens from its trigger, renders items and closes after selection", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    render(
      <Menu>
        <MenuTrigger render={<Button variant="secondary" />}>操作</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={onRename}>重命名</MenuItem>
          <MenuItem>复制链接</MenuItem>
        </MenuContent>
      </Menu>
    );
    const trigger = screen.getByRole("button", { name: "操作" });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    const menu = await screen.findByRole("menu");
    expect(menu).toBeVisible();
    expect(screen.getAllByRole("menuitem")).toHaveLength(2);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    await user.click(screen.getByRole("menuitem", { name: "重命名" }));
    expect(onRename).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("supports keyboard navigation, selection and Escape focus return", async () => {
    const user = userEvent.setup();
    const onFirst = vi.fn();
    const onSecond = vi.fn();
    render(
      <Menu>
        <MenuTrigger render={<Button variant="secondary" />}>排序</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={onFirst}>按名称</MenuItem>
          <MenuItem onClick={onSecond}>按更新时间</MenuItem>
        </MenuContent>
      </Menu>
    );
    const trigger = screen.getByRole("button", { name: "排序" });
    trigger.focus();
    await user.keyboard("{Enter}");
    await screen.findByRole("menu");
    const first = screen.getByRole("menuitem", { name: "按名称" });
    const second = screen.getByRole("menuitem", { name: "按更新时间" });
    await waitFor(() => expect(first).toHaveFocus());

    await user.keyboard("{ArrowDown}");
    expect(second).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onSecond).toHaveBeenCalledTimes(1);
    expect(onFirst).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());

    await user.keyboard("{ArrowDown}");
    await screen.findByRole("menu");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("supports danger tone, hints, disabled items and separators", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    const onDisabled = vi.fn();
    render(
      <Menu>
        <MenuTrigger render={<Button variant="secondary" />}>更多</MenuTrigger>
        <MenuContent>
          <MenuItem hint="⌘R">重命名</MenuItem>
          <MenuSeparator />
          <MenuItem disabled onClick={onDisabled}>
            移动到归档
          </MenuItem>
          <MenuItem tone="danger" hint="⌘⌫" onClick={onDelete}>
            删除
          </MenuItem>
        </MenuContent>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "更多" }));
    const menu = await screen.findByRole("menu");
    expect(menu.querySelector(".vis-menu__separator")).toBeInTheDocument();

    const rename = screen.getByRole("menuitem", { name: /重命名/ });
    expect(rename).toHaveTextContent("⌘R");
    const disabled = screen.getByRole("menuitem", { name: "移动到归档" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    await user.click(disabled);
    expect(onDisabled).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeVisible();

    const danger = screen.getByRole("menuitem", { name: /删除/ });
    expect(danger).toHaveAttribute("data-tone", "danger");
    expect(danger).toHaveTextContent("⌘⌫");
    await user.click(danger);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("carries the nearest data-mode into the portal and tracks changes while open", async () => {
    const user = userEvent.setup();
    function ModeDemo() {
      const [mode, setMode] = useState("light");
      return (
        <>
          <div data-mode={mode}>
            <Menu open>
              <MenuTrigger render={<Button variant="secondary" />}>主题菜单</MenuTrigger>
              <MenuContent>
                <MenuItem>项目</MenuItem>
              </MenuContent>
            </Menu>
          </div>
          <button type="button" onClick={() => setMode("dark")}>
            切换模式
          </button>
        </>
      );
    }
    render(<ModeDemo />);
    const menu = await screen.findByRole("menu");
    expect(menu.closest("[data-mode]")).toHaveAttribute("data-mode", "light");
    await user.click(screen.getByRole("button", { name: "切换模式" }));
    expect(menu.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
  });
});

describe("Accordion", () => {
  function Faq(props: { multiple?: boolean; defaultValue?: string[] }) {
    return (
      <Accordion {...props}>
        <AccordionItem value="tokens">
          <AccordionHeader>
            <AccordionTrigger>令牌从哪里来？</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>来自一份 DTCG JSON。</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="theme">
          <AccordionHeader>
            <AccordionTrigger>有哪些主题？</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>只有 Visible 一个主题，Light / Dark 两种模式。</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="disabled" disabled>
          <AccordionHeader>
            <AccordionTrigger>暂不可用</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>隐藏内容</AccordionPanel>
        </AccordionItem>
      </Accordion>
    );
  }

  it("renders accessible triggers and expands the default item", () => {
    render(<Faq defaultValue={["tokens"]} />);
    const first = screen.getByRole("button", { name: "令牌从哪里来？" });
    const second = screen.getByRole("button", { name: "有哪些主题？" });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "false");
    expect(first).toHaveAttribute("aria-controls");
    expect(screen.getByText("来自一份 DTCG JSON。")).toBeVisible();
    expect(screen.queryByText("只有 Visible 一个主题，Light / Dark 两种模式。")).not.toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });

  it("toggles on click and keeps a single item open by default", async () => {
    const user = userEvent.setup();
    render(<Faq defaultValue={["tokens"]} />);
    const first = screen.getByRole("button", { name: "令牌从哪里来？" });
    const second = screen.getByRole("button", { name: "有哪些主题？" });

    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(await screen.findByText("只有 Visible 一个主题，Light / Dark 两种模式。")).toBeVisible();

    await user.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });

  it("supports multiple open items and keyboard navigation", async () => {
    const user = userEvent.setup();
    render(<Faq multiple defaultValue={["tokens", "theme"]} />);
    const first = screen.getByRole("button", { name: "令牌从哪里来？" });
    const second = screen.getByRole("button", { name: "有哪些主题？" });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("来自一份 DTCG JSON。")).toBeVisible();
    expect(screen.getByText("只有 Visible 一个主题，Light / Dark 两种模式。")).toBeVisible();

    first.focus();
    await user.keyboard("{ArrowDown}");
    expect(second).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(second).toHaveAttribute("aria-expanded", "false");
    await user.keyboard(" ");
    expect(second).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{End}");
    expect(second).toHaveFocus();
    await user.keyboard("{Home}");
    expect(first).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(second).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(first).toHaveFocus();
  });

  it("honours loopFocus=false and orientation when moving between triggers", async () => {
    const user = userEvent.setup();
    function Demo({ orientation }: { orientation: "vertical" | "horizontal" }) {
      return (
        <Accordion loopFocus={false} orientation={orientation}>
          <AccordionItem value="a">
            <AccordionHeader>
              <AccordionTrigger>A</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>a</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionHeader>
              <AccordionTrigger>B</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>b</AccordionPanel>
          </AccordionItem>
        </Accordion>
      );
    }
    const { unmount } = render(<Demo orientation="vertical" />);
    const vFirst = screen.getByRole("button", { name: "A" });
    const vSecond = screen.getByRole("button", { name: "B" });
    vFirst.focus();
    await user.keyboard("{ArrowUp}");
    expect(vFirst).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(vSecond).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(vSecond).toHaveFocus();
    await user.keyboard("{Home}");
    expect(vFirst).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(vFirst).toHaveFocus();
    unmount();

    render(<Demo orientation="horizontal" />);
    const hFirst = screen.getByRole("button", { name: "A" });
    const hSecond = screen.getByRole("button", { name: "B" });
    hFirst.focus();
    await user.keyboard("{ArrowRight}");
    expect(hSecond).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(hSecond).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(hFirst).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(hFirst).toHaveFocus();
  });

  it("does not toggle disabled items", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const disabled = screen.getByRole("button", { name: "暂不可用" });
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute("data-disabled", "");
    await user.click(disabled);
    expect(disabled).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("隐藏内容")).not.toBeInTheDocument();
  });
});
