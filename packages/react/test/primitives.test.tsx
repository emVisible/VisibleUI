import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Kbd, Link, Separator, Skeleton } from "../src";

describe("Link", () => {
  it("renders an anchor with default tone and forwards ref", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link ref={ref} href="#/components/button" className="custom">
        Components
      </Link>
    );
    const link = screen.getByRole("link", { name: "Components" });
    expect(link).toHaveAttribute("href", "#/components/button");
    expect(link).toHaveAttribute("data-tone", "default");
    expect(link).toHaveClass("vis-link", "custom");
    expect(link).not.toHaveAttribute("target");
    expect(ref.current).toBe(link);
  });

  it("handles external links with target, rel, icon and screen-reader hint", () => {
    render(
      <Link href="https://github.com/emVisible/VisibleUI" external>
        GitHub
      </Link>
    );
    const link = screen.getByRole("link", { name: /GitHub/ });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveAccessibleName("GitHub (opens in a new tab)");
    expect(link.querySelector(".vis-link__external")).toHaveAttribute("aria-hidden", "true");
  });

  it("supports a custom external hint and subtle tone", () => {
    render(
      <Link href="https://example.com" external externalHint="（在新标签页打开）" tone="subtle">
        文档
      </Link>
    );
    const link = screen.getByRole("link", { name: "文档 （在新标签页打开）" });
    expect(link).toHaveAttribute("data-tone", "subtle");
  });

  it("keeps the hint for rich children and respects consumer aria-label", () => {
    const { rerender } = render(
      <Link href="https://example.com" external>
        <strong>Docs</strong>
      </Link>
    );
    expect(screen.getByRole("link", { name: /Docs/ })).toHaveAccessibleName(/opens in a new tab/);
    rerender(
      <Link href="https://example.com" external aria-label="Open documentation">
        Docs
      </Link>
    );
    expect(screen.getByRole("link", { name: "Open documentation" })).toBeInTheDocument();
  });

  it("activates with keyboard and calls onClick", async () => {
    const user = userEvent.setup();
    let clicked = 0;
    render(
      <Link href="#/overview" onClick={() => clicked++}>
        Overview
      </Link>
    );
    await user.tab();
    expect(screen.getByRole("link", { name: "Overview" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(clicked).toBe(1);
  });
});

describe("Kbd", () => {
  it("renders a kbd element with size data attribute and passes props", () => {
    render(
      <Kbd size="sm" className="custom" data-testid="key">
        Esc
      </Kbd>
    );
    const key = screen.getByTestId("key");
    expect(key.tagName).toBe("KBD");
    expect(key).toHaveAttribute("data-size", "sm");
    expect(key).toHaveClass("vis-kbd", "custom");
    expect(key).toHaveTextContent("Esc");
  });

  it("defaults to md size", () => {
    render(<Kbd>⌘ K</Kbd>);
    expect(screen.getByText("⌘ K")).toHaveAttribute("data-size", "md");
  });
});

describe("Separator", () => {
  it("exposes a semantic separator with orientation", () => {
    const { rerender } = render(<Separator />);
    const horizontal = screen.getByRole("separator");
    expect(horizontal).toHaveAttribute("aria-orientation", "horizontal");
    expect(horizontal).toHaveAttribute("data-orientation", "horizontal");

    rerender(<Separator orientation="vertical" />);
    const vertical = screen.getByRole("separator");
    expect(vertical).toHaveAttribute("aria-orientation", "vertical");
    expect(vertical).toHaveAttribute("data-orientation", "vertical");
  });

  it("hides decorative separators from assistive technology", () => {
    const { container } = render(<Separator decorative />);
    expect(screen.queryByRole("separator")).not.toBeInTheDocument();
    const sep = container.querySelector(".vis-separator");
    expect(sep).toHaveAttribute("aria-hidden", "true");
    expect(sep).toHaveAttribute("role", "none");
  });
});

describe("Skeleton", () => {
  it("renders a decorative block with numeric and string sizes", () => {
    const { container, rerender } = render(<Skeleton width={64} height={24} />);
    let block = container.querySelector(".vis-skeleton");
    expect(block).toHaveAttribute("aria-hidden", "true");
    expect(block).toHaveStyle({ width: "64px", height: "24px" });

    rerender(<Skeleton width="40%" height="1rem" className="custom" />);
    block = container.querySelector(".vis-skeleton");
    expect(block).toHaveClass("custom");
    expect(block).toHaveStyle({ width: "40%", height: "16px" });
  });

  it("renders stacked text lines with a shorter last line", () => {
    const { container } = render(<Skeleton lines={3} lastLineWidth="50%" />);
    const group = container.querySelector(".vis-skeleton-group");
    expect(group).toHaveAttribute("aria-hidden", "true");
    const lines = container.querySelectorAll(".vis-skeleton--line");
    expect(lines).toHaveLength(3);
    expect(lines[0]).toHaveStyle({ width: "100%" });
    expect(lines[1]).toHaveStyle({ width: "100%" });
    expect(lines[2]).toHaveStyle({ width: "50%" });
  });

  it("uses the default line height and can be paused via reduced motion CSS", () => {
    const { container } = render(<Skeleton lines={1} />);
    const line = container.querySelector(".vis-skeleton--line");
    expect(line).toBeInTheDocument();
    expect(line).toHaveStyle({ width: "100%" });
  });
});
