import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Select,
  Tooltip,
} from "../src";

const options = [
  { value: "alpha", label: "Alpha" },
  { value: "beta", label: "Beta" },
];

describe("portaled layers inherit the nearest data-mode", () => {
  it("Select listbox carries the trigger subtree mode", async () => {
    const user = userEvent.setup();
    render(
      <div data-mode="dark">
        <Select label="Font" options={options} />
      </div>
    );
    await user.click(screen.getByRole("combobox", { name: "Font" }));
    const listbox = await screen.findByRole("listbox");
    expect(listbox.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
  });

  it("Select listbox carries the trigger subtree density and shape", async () => {
    const user = userEvent.setup();
    render(
      <div data-mode="light" data-density="compact" data-shape="soft">
        <Select label="Font" options={options} />
      </div>
    );
    await user.click(screen.getByRole("combobox", { name: "Font" }));
    const listbox = await screen.findByRole("listbox");
    const portal = listbox.closest("[data-density]");
    expect(portal).toHaveAttribute("data-density", "compact");
    expect(portal).toHaveAttribute("data-shape", "soft");
  });

  it("Select supports controlled open state and onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Select label="Font" options={options} open={false} onOpenChange={onOpenChange} />
    );
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    await user.click(screen.getByRole("combobox", { name: "Font" }));
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(true));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    rerender(<Select label="Font" options={options} open onOpenChange={onOpenChange} />);
    expect(await screen.findByRole("listbox")).toBeVisible();
  });

  it("Dialog backdrop and viewport carry the trigger subtree mode", async () => {
    const user = userEvent.setup();
    render(
      <div data-mode="dark">
        <Dialog>
          <DialogTrigger render={<Button />}>Open</DialogTrigger>
          <DialogContent>
            <DialogTitle>Settings</DialogTitle>
          </DialogContent>
        </Dialog>
      </div>
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    const dialog = await screen.findByRole("dialog", { name: "Settings" });
    expect(dialog.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
    expect(document.querySelector(".vis-dialog__backdrop")).toHaveAttribute("data-mode", "dark");
  });

  it("updates the portal mode when the trigger subtree mode changes while open", async () => {
    const user = userEvent.setup();
    render(
      <div data-mode="light" data-testid="mode-scope">
        <Dialog>
          <DialogTrigger render={<Button />}>Open themed</DialogTrigger>
          <DialogContent>
            <DialogTitle>Themed</DialogTitle>
          </DialogContent>
        </Dialog>
      </div>
    );
    await user.click(screen.getByRole("button", { name: "Open themed" }));
    const dialog = await screen.findByRole("dialog", { name: "Themed" });
    expect(dialog.closest("[data-mode]")).toHaveAttribute("data-mode", "light");
    act(() => {
      screen.getByTestId("mode-scope").setAttribute("data-mode", "dark");
    });
    await waitFor(() =>
      expect(screen.getByRole("dialog", { name: "Themed" }).closest("[data-mode]")).toHaveAttribute(
        "data-mode",
        "dark"
      )
    );
  });

  it("Dialog adds no explicit mode when the trigger has none (root mode applies)", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger render={<Button />}>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Plain</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    const dialog = await screen.findByRole("dialog", { name: "Plain" });
    expect(dialog.closest("[data-mode]")).toBeNull();
  });

  it("Dialog keeps controlled open state and onOpenChange working", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open controlled
          </button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogTitle>Controlled</DialogTitle>
            </DialogContent>
          </Dialog>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Open controlled" }));
    expect(await screen.findByRole("dialog", { name: "Controlled" })).toBeVisible();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("Tooltip positioner carries the trigger subtree mode", async () => {
    const user = userEvent.setup();
    render(
      <div data-mode="dark">
        <Tooltip content="Hint" delay={0}>
          <button type="button">Trigger</button>
        </Tooltip>
      </div>
    );
    await user.hover(screen.getByRole("button", { name: "Trigger" }));
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
  });
});

describe("Tooltip aria-describedby", () => {
  it("merges the tooltip id with an existing description on the trigger", async () => {
    const user = userEvent.setup();
    render(
      <>
        <span id="existing-hint">Existing hint</span>
        <Tooltip content="More detail" delay={0}>
          <button type="button" aria-describedby="existing-hint">
            Trigger
          </button>
        </Tooltip>
      </>
    );
    const trigger = screen.getByRole("button", { name: "Trigger" });
    expect(trigger).toHaveAttribute("aria-describedby", "existing-hint");

    await user.hover(trigger);
    const tooltip = await screen.findByRole("tooltip");
    await waitFor(() => {
      const ids = (trigger.getAttribute("aria-describedby") ?? "").split(" ");
      expect(ids).toContain("existing-hint");
      expect(ids).toContain(tooltip.id);
    });
    expect(trigger).toHaveAccessibleDescription("Existing hint More detail");

    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-describedby", "existing-hint")
    );
  });
});
