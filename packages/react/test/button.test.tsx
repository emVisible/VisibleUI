import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Search } from "@visible-ui/icons";
import { Button, IconButton } from "../src";

describe("Button", () => {
  it("renders with defaults, forwards ref and merges className", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} className="custom">
        Save
      </Button>
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("data-variant", "primary");
    expect(button).toHaveAttribute("data-size", "md");
    expect(button).toHaveClass("vis-button", "custom");
    expect(ref.current).toBe(button);
  });

  it("supports variants, sizes, fullWidth and submit type", () => {
    render(
      <Button variant="danger" size="sm" fullWidth type="submit">
        Delete
      </Button>
    );
    const button = screen.getByRole("button", { name: "Delete" });
    expect(button).toHaveAttribute("data-variant", "danger");
    expect(button).toHaveAttribute("data-size", "sm");
    expect(button).toHaveAttribute("data-full-width", "");
    expect(button).toHaveAttribute("type", "submit");
  });

  it("fires onClick and does not fire when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Run</Button>);
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button onClick={onClick} disabled>
        Run
      </Button>
    );
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("shows a spinner, disables and sets aria-busy while loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(
      <Button loading onClick={onClick}>
        Saving
      </Button>
    );
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(container.querySelector(".vis-spin")).toBeInTheDocument();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders decorative leading and trailing icons", () => {
    const { container } = render(
      <Button iconStart={<Search size={14} />} iconEnd={<span>→</span>}>
        Search
      </Button>
    );
    const icons = container.querySelectorAll(".vis-button__icon");
    expect(icons).toHaveLength(2);
    icons.forEach((icon) => expect(icon).toHaveAttribute("aria-hidden", "true"));
  });

  it("activates from the keyboard", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await user.tab();
    expect(screen.getByRole("button", { name: "Go" })).toHaveFocus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});

describe("IconButton", () => {
  it("requires an accessible label and starts as ghost", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon={<Search size={16} />} label="Search" onClick={onClick} />);
    const button = screen.getByRole("button", { name: "Search" });
    expect(button).toHaveAttribute("data-variant", "ghost");
    expect(button).toHaveClass("vis-icon-button");
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports loading and disabled states", () => {
    const { container } = render(
      <IconButton icon={<Search size={16} />} label="Search" loading />
    );
    const button = screen.getByRole("button", { name: "Search" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(container.querySelector(".vis-spin")).toBeInTheDocument();
  });

  it("is reachable by Tab and activates with Space", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon={<Search size={16} />} label="Find" onClick={onClick} />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Find" })).toHaveFocus();
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
