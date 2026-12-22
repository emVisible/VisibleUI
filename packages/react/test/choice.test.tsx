import { useState } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox, Switch } from "../src";

describe("Checkbox", () => {
  it("exposes a named checkbox that toggles by click and keyboard", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Email notifications" description="Weekly digest only." />);
    const box = screen.getByRole("checkbox", { name: "Email notifications" });
    expect(box).toHaveAccessibleDescription("Weekly digest only.");
    expect(box).toHaveAttribute("aria-checked", "false");

    await user.click(box);
    expect(box).toHaveAttribute("aria-checked", "true");

    await user.keyboard(" ");
    expect(box).toHaveAttribute("aria-checked", "false");
    expect(box).toHaveFocus();
  });

  it("toggles when the visible label text is clicked", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Remember me" />);
    const box = screen.getByRole("checkbox", { name: "Remember me" });
    await user.click(screen.getByText("Remember me"));
    expect(box).toHaveAttribute("aria-checked", "true");
  });

  it("supports controlled checked and indeterminate states", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      const [indeterminate, setIndeterminate] = useState(true);
      return (
        <Checkbox
          label="Select all"
          checked={checked}
          indeterminate={!checked && indeterminate}
          onCheckedChange={(next) => {
            setChecked(next);
            setIndeterminate(false);
          }}
        />
      );
    }
    render(<Controlled />);
    const box = screen.getByRole("checkbox", { name: "Select all" });
    expect(box).toHaveAttribute("aria-checked", "mixed");
    await user.click(box);
    expect(box).toHaveAttribute("aria-checked", "true");
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Locked" disabled />);
    const box = screen.getByRole("checkbox", { name: "Locked" });
    await user.click(box);
    await user.click(screen.getByText("Locked"));
    expect(box).toHaveAttribute("aria-checked", "false");
    expect(box).toHaveAttribute("aria-disabled", "true");
  });
});

describe("Switch", () => {
  it("exposes a named switch that toggles by click and Space", async () => {
    const user = userEvent.setup();
    render(<Switch label="Dark mode" description="Use the dark palette." />);
    const control = screen.getByRole("switch", { name: "Dark mode" });
    expect(control).toHaveAttribute("aria-checked", "false");
    expect(control).toHaveAccessibleDescription("Use the dark palette.");

    await user.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");

    await user.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("toggles from its label text and supports onChange", async () => {
    const user = userEvent.setup();
    const changes: boolean[] = [];
    render(
      <Switch label="Auto-save" onCheckedChange={(checked) => changes.push(checked)} />
    );
    const control = screen.getByRole("switch", { name: "Auto-save" });
    await user.click(screen.getByText("Auto-save"));
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(changes).toEqual([true]);
  });

  it("respects disabled", async () => {
    const user = userEvent.setup();
    render(<Switch label="Locked" disabled />);
    const control = screen.getByRole("switch", { name: "Locked" });
    await user.click(control);
    await user.click(screen.getByText("Locked"));
    expect(control).toHaveAttribute("aria-checked", "false");
    expect(control).toHaveAttribute("aria-disabled", "true");
  });
});
