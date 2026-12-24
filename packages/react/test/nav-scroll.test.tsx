import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NavList, NavListGroup, NavListLink, ScrollArea } from "../src";

describe("NavList", () => {
  it("renders a named navigation landmark with labelled groups", () => {
    render(
      <NavList aria-label="站点目录">
        <NavListGroup index="02" label="组件 · 操作" columns={2}>
          <NavListLink href="#/components/button" current>
            Button
          </NavListLink>
          <NavListLink href="#/components/icon-button" meta="12">
            IconButton
          </NavListLink>
        </NavListGroup>
      </NavList>
    );
    const nav = screen.getByRole("navigation", { name: "站点目录" });
    expect(nav).toHaveClass("vis-nav-list");
    const group = nav.querySelector(".vis-nav-list__group") as HTMLElement;
    expect(group).toHaveAttribute("data-columns", "2");
    const list = screen.getByRole("list", { name: "组件 · 操作" });
    expect(list).toHaveClass("vis-nav-list__items");
    expect(group.querySelector(".vis-nav-list__index")).toHaveTextContent("02");
    expect(group.querySelector(".vis-nav-list__label-text")).toHaveTextContent("组件 · 操作");
    const current = screen.getByRole("link", { name: "Button" });
    expect(current).toHaveAttribute("aria-current", "page");
    expect(current).toHaveClass("vis-nav-list__link");
    expect(screen.getByText("12")).toHaveClass("vis-nav-list__meta");
  });

  it("forwards ref, classes and anchor events on links", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLAnchorElement>();
    const onClick = vi.fn();
    render(
      <NavList>
        <NavListGroup label="Docs">
          <NavListLink ref={ref} className="consumer-link" href="#/docs" onClick={onClick}>
            Docs
          </NavListLink>
        </NavListGroup>
      </NavList>
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(ref.current).toBe(link);
    expect(link).toHaveClass("vis-nav-list__link", "consumer-link");
    expect(link).not.toHaveAttribute("aria-current");
    expect(link.closest("li")).toHaveClass("vis-nav-list__item");
    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps DOM order across two columns and defaults to one column", () => {
    render(
      <NavList>
        <NavListGroup label="One">
          <NavListLink href="#a">A</NavListLink>
        </NavListGroup>
        <NavListGroup label="Two" columns={2}>
          <NavListLink href="#b">B</NavListLink>
          <NavListLink href="#c">C</NavListLink>
        </NavListGroup>
      </NavList>
    );
    const groups = document.querySelectorAll(".vis-nav-list__group");
    expect(groups[0]).toHaveAttribute("data-columns", "1");
    expect(groups[1]).toHaveAttribute("data-columns", "2");
    const links = screen.getAllByRole("link").map((link) => link.textContent);
    expect(links).toEqual(["A", "B", "C"]);
  });
});

describe("ScrollArea", () => {
  it("defaults to the vertical axis and forwards refs and rest props", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ScrollArea ref={ref} className="panel" data-testid="scroll">
        <p>Content</p>
      </ScrollArea>
    );
    const area = screen.getByTestId("scroll");
    expect(area).toHaveClass("vis-scroll-area", "panel");
    expect(area).toHaveAttribute("data-axis", "vertical");
    expect(ref.current).toBe(area);
    expect(area).toContainElement(screen.getByText("Content"));
    expect(area.querySelector(".vis-scroll-area__viewport")).toContainElement(
      screen.getByText("Content")
    );
    expect(area.querySelector(".vis-scroll-area__rail[data-orientation='vertical']")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  });

  it("supports horizontal and both axes, plus tabIndex for keyboard scrolling", () => {
    const onScroll = vi.fn();
    const { rerender } = render(
      <ScrollArea axis="horizontal" tabIndex={0} aria-label="横向滚动" onScroll={onScroll}>
        <span>Wide</span>
      </ScrollArea>
    );
    const region = screen.getByRole("region", { name: "横向滚动" });
    expect(region).toHaveClass("vis-scroll-area__viewport");
    expect(region).toHaveAttribute("tabindex", "0");
    expect(region.closest(".vis-scroll-area")).toHaveAttribute("data-axis", "horizontal");
    expect(
      region.parentElement?.querySelector(".vis-scroll-area__rail[data-orientation='horizontal']")
    ).toBeInTheDocument();
    expect(
      region.parentElement?.querySelector(".vis-scroll-area__rail[data-orientation='vertical']")
    ).not.toBeInTheDocument();
    rerender(
      <ScrollArea axis="both" aria-label="双向滚动" onScroll={onScroll}>
        <span>Wide</span>
      </ScrollArea>
    );
    const both = screen.getByRole("region", { name: "双向滚动" });
    expect(both.closest(".vis-scroll-area")).toHaveAttribute("data-axis", "both");
    expect(both.parentElement?.querySelectorAll(".vis-scroll-area__rail")).toHaveLength(2);
  });

  it("batches scroll updates into an animation frame and keeps the thumb size stable", () => {
    const queued: FrameRequestCallback[] = [];
    const originalRaf = window.requestAnimationFrame;
    const originalCancel = window.cancelAnimationFrame;
    window.requestAnimationFrame = ((callback: FrameRequestCallback) => {
      queued.push(callback);
      return queued.length;
    }) as typeof window.requestAnimationFrame;
    window.cancelAnimationFrame = (() => undefined) as typeof window.cancelAnimationFrame;
    try {
      const onScroll = vi.fn();
      const { rerender } = render(
        <ScrollArea aria-label="调度滚动" onScroll={onScroll}>
          <p>Content</p>
        </ScrollArea>
      );
      const region = screen.getByRole("region", { name: "调度滚动" });
      Object.defineProperty(region, "scrollHeight", { value: 400, configurable: true });
      Object.defineProperty(region, "clientHeight", { value: 100, configurable: true });
      rerender(
        <ScrollArea aria-label="调度滚动" onScroll={onScroll}>
          <p>Content</p>
        </ScrollArea>
      );
      const root = region.closest(".vis-scroll-area") as HTMLElement;
      const thumb = root.querySelector(".vis-scroll-area__thumb") as HTMLElement;
      expect(root).toHaveAttribute("data-overflow-y", "true");
      expect(thumb.style.height).toBe("25px");
      expect(thumb.style.transform).toBe("translate3d(0px, 0px, 0px)");

      queued.length = 0;
      (region as HTMLElement).scrollTop = 300;
      fireEvent.scroll(region);
      fireEvent.scroll(region);
      expect(queued).toHaveLength(1);
      expect(onScroll).toHaveBeenCalledTimes(2);
      queued[0](0);
      expect(thumb.style.height).toBe("25px");
      expect(thumb.style.transform).toBe("translate3d(0px, 75px, 0px)");

      fireEvent.scroll(region);
      expect(queued).toHaveLength(2);
      queued[1](0);
      expect(thumb.style.height).toBe("25px");
    } finally {
      window.requestAnimationFrame = originalRaf;
      window.cancelAnimationFrame = originalCancel;
    }
  });

  it("supports hiding the drawn scrollbar while keeping the scroll viewport", () => {
    render(
      <ScrollArea scrollbar="hidden" tabIndex={0} aria-label="隐藏滚动条">
        <span>Still scrollable</span>
      </ScrollArea>
    );
    const region = screen.getByRole("region", { name: "隐藏滚动条" });
    const root = region.closest(".vis-scroll-area");
    expect(root).toHaveAttribute("data-scrollbar", "hidden");
    expect(root).toHaveAttribute("data-scrollbar-auto", "true");
    expect(region).toHaveClass("vis-scroll-area__viewport");
    expect(region).toHaveAttribute("tabindex", "0");
  });

  it("auto-hides the drawn scrollbar after idle and reveals it on scroll", () => {
    vi.useFakeTimers();
    try {
      render(
        <ScrollArea aria-label="自动隐藏滚动条" autoHideDelay={1000}>
          <span>Content</span>
        </ScrollArea>
      );
      const region = screen.getByRole("region", { name: "自动隐藏滚动条" });
      const root = region.closest(".vis-scroll-area") as HTMLElement;
      expect(root).toHaveAttribute("data-scrollbar-auto", "true");
      expect(root).toHaveAttribute("data-scrollbar-visible", "true");

      act(() => {
        vi.advanceTimersByTime(999);
      });
      expect(root).toHaveAttribute("data-scrollbar-visible", "true");
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(root).toHaveAttribute("data-scrollbar-visible", "false");

      fireEvent.scroll(region);
      expect(root).toHaveAttribute("data-scrollbar-visible", "true");
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(root).toHaveAttribute("data-scrollbar-visible", "false");
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps the scrollbar permanently visible when autoHide is disabled", () => {
    render(
      <ScrollArea aria-label="常显滚动条" autoHide={false}>
        <span>Content</span>
      </ScrollArea>
    );
    const region = screen.getByRole("region", { name: "常显滚动条" });
    const root = region.closest(".vis-scroll-area") as HTMLElement;
    expect(root).not.toHaveAttribute("data-scrollbar-auto");
    expect(root).not.toHaveAttribute("data-scrollbar-visible");
  });
});
