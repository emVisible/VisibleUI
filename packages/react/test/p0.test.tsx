import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  EmptyState,
  Pagination,
  Progress,
  RadioCard,
  RadioGroup,
  RadioGroupItem,
  Slider,
  VisibleUIProvider,
} from "../src";

describe("P0 components (v0.7)", () => {
  it("RadioGroup selects items with pointer/keyboard, exposes Field semantics and RadioCard", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup
        label="Plan"
        description="Choose one"
        defaultValue="free"
        onValueChange={onValueChange}
      >
        <RadioGroupItem value="free" label="Free" description="For personal projects" />
        <RadioGroupItem value="team" label="Team" />
      </RadioGroup>
    );
    const group = screen.getByRole("radiogroup", { name: "Plan" });
    expect(group).toHaveAccessibleDescription("Choose one");
    const free = screen.getByRole("radio", { name: "Free" });
    expect(free).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByText("Team"));
    expect(onValueChange).toHaveBeenLastCalledWith("team", expect.anything());
    expect(screen.getByRole("radio", { name: "Team" })).toHaveAttribute("aria-checked", "true");

    const { unmount } = render(
      <RadioGroup label="Billing" defaultValue="monthly">
        <RadioCard value="monthly" label="Monthly" description="Flexible" />
        <RadioCard value="yearly" label="Yearly" description="Save 20%" />
      </RadioGroup>
    );
    await user.click(screen.getByText("Yearly"));
    expect(screen.getByRole("radio", { name: "Yearly" })).toHaveAttribute("aria-checked", "true");
    unmount();
  });

  it("merges caller aria-describedby with Field descriptions and errors", () => {
    render(
      <>
        <span id="caller-hint">Caller hint</span>
        <RadioGroup
          label="Plan"
          description="Choose one"
          aria-describedby="caller-hint"
          defaultValue="free"
        >
          <RadioGroupItem value="free" label="Free" />
          <RadioCard value="team" label="Team" description="Team plan" aria-describedby="caller-hint" />
        </RadioGroup>
        <Slider
          label="Opacity"
          description="Slider help"
          aria-describedby="caller-hint"
          defaultValue={40}
        />
      </>
    );
    const group = screen.getByRole("radiogroup", { name: "Plan" });
    expect(group).toHaveAccessibleDescription("Choose one Caller hint");
    const card = screen.getByRole("radio", { name: "Team" });
    expect(card).toHaveAccessibleDescription("Team plan Caller hint");
    const slider = document.querySelector(".vis-slider");
    expect(slider).toHaveAttribute("aria-describedby");
    const describedBy = slider?.getAttribute("aria-describedby") ?? "";
    expect(describedBy).toContain("caller-hint");
    expect(describedBy.split(" ").length).toBeGreaterThan(1);
  });

  it("Slider supports single/range values, keyboard changes and labels", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider
        label="Opacity"
        defaultValue={40}
        showValue
        onValueChange={(value) => onValueChange(value)}
      />
    );
    const slider = screen.getByRole("slider", { name: "Opacity" });
    expect(slider).toHaveAttribute("aria-valuenow", "40");
    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenCalled();
    expect(Number(slider.getAttribute("aria-valuenow"))).toBeGreaterThan(40);

    render(<Slider label="Budget" range defaultValue={[20, 80]} />);
    expect(screen.getAllByRole("slider", { name: "Budget" })).toHaveLength(2);
  });

  it("Progress exposes determinate and indeterminate states with tone", () => {
    const { rerender } = render(
      <Progress value={45} label="Upload" tone="success" getAriaValueText={(v) => `${v} percent`} />
    );
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    expect(bar).toHaveAttribute("aria-valuenow", "45");
    expect(bar).toHaveAttribute("aria-valuetext", "45 percent");
    expect(bar).toHaveAttribute("data-tone", "success");
    expect(bar).toHaveTextContent("45%");

    rerender(<Progress value={null} label="Upload" />);
    const next = screen.getByRole("progressbar", { name: "Upload" });
    expect(next).not.toHaveAttribute("aria-valuenow");
    expect(next).toHaveAttribute("data-indeterminate");
  });

  it("Avatar renders initials, image alt and falls back on error", () => {
    const { rerender } = render(<Avatar name="Ada Lovelace" />);
    expect(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveTextContent("AL");

    rerender(<Avatar src="https://example.test/ada.png" alt="Ada portrait" name="Ada Lovelace" />);
    const img = screen.getByRole("img", { name: "Ada portrait" });
    expect(img.tagName).toBe("IMG");
    fireEvent.error(img);
    expect(screen.getByRole("img", { name: "Ada portrait" })).toHaveTextContent("AL");

    rerender(<Avatar name="Decorative" alt="" />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("EmptyState renders heading level, icon and actions", () => {
    const { container } = render(
      <EmptyState
        title="No invoices yet"
        description="Create your first invoice to get started."
        icon={<span>□</span>}
        action={<button type="button">New invoice</button>}
        headingLevel={3}
      />
    );
    expect(screen.getByRole("heading", { level: 3, name: "No invoices yet" })).toBeVisible();
    expect(screen.getByRole("button", { name: "New invoice" })).toBeVisible();
    expect(container.querySelector(".vis-empty-state__icon")).toHaveAttribute("aria-hidden", "true");
  });

  it("Breadcrumb marks the current page and supports custom links", () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects/ametrine" render={<button type="button">Ametrine</button>} />
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink current>Settings</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
    );
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(nav).toBeVisible();
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("button", { name: "Ametrine" })).toBeVisible();
    expect(screen.getByText("Settings")).toHaveAttribute("aria-current", "page");
  });

  it("Pagination supports uncontrolled/controlled pages, ellipses and locale labels", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const { unmount } = render(
      <Pagination totalPages={5} defaultPage={1} onPageChange={onPageChange} />
    );
    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    await user.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    unmount();

    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      render(
        <VisibleUIProvider locale="zh-CN">
          <Pagination totalPages={10} page={5} />
        </VisibleUIProvider>
      );
      expect(screen.getByRole("navigation", { name: "分页" })).toBeVisible();
      expect(screen.getByRole("button", { name: "第 5 页" })).toHaveAttribute("aria-current", "page");
      expect(screen.getByRole("button", { name: "上一页" })).toBeEnabled();
      expect(document.querySelectorAll(".vis-pagination__ellipsis")).toHaveLength(2);
      expect(consoleError.mock.calls.flat().join(" ")).not.toMatch(/same key/i);
    } finally {
      consoleError.mockRestore();
    }
  });
});
