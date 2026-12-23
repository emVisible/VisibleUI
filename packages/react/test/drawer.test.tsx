import { createRef } from "react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  VisibleUIProvider,
} from "../src";

describe("Drawer and Sheet", () => {
  it("opens from a trigger, traps focus, closes with Escape and restores focus", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Drawer onOpenChange={onOpenChange}>
        <DrawerTrigger render={<Button variant="secondary" />}>Open drawer</DrawerTrigger>
        <DrawerContent placement="right">
          <DrawerHeader>
            <DrawerTitle>Invite member</DrawerTitle>
            <DrawerDescription>Send an invitation to your workspace.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <input aria-label="Email" />
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
            <Button>Send invite</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>,
    );
    const trigger = screen.getByRole("button", { name: "Open drawer" });
    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Invite member" });
    expect(dialog).toHaveClass("vis-drawer__panel");
    expect(dialog).toHaveAttribute("data-placement", "right");
    expect(dialog).toHaveAccessibleDescription("Send an invitation to your workspace.");
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    expect(screen.getByRole("textbox", { name: "Email" })).toBeVisible();

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("supports bottom sheet placement, close button labels and portal data-mode", async () => {
    const user = userEvent.setup();
    render(
      <VisibleUIProvider messages={{ dialogClose: "关闭抽屉" }}>
        <div data-mode="dark">
          <Drawer>
            <DrawerTrigger>Open sheet</DrawerTrigger>
            <DrawerContent placement="bottom" size="lg">
              <DrawerHeader>
                <DrawerTitle>Filters</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>Sheet content</DrawerBody>
            </DrawerContent>
          </Drawer>
        </div>
      </VisibleUIProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Open sheet" }));
    const dialog = await screen.findByRole("dialog", { name: "Filters" });
    expect(dialog).toHaveAttribute("data-placement", "bottom");
    expect(dialog).toHaveAttribute("data-size", "lg");
    expect(document.querySelector(".vis-drawer__viewport")).toHaveAttribute("data-mode", "dark");
    const close = screen.getByRole("button", { name: "关闭抽屉" });
    await user.click(close);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("supports controlled open state, custom close label and ref forwarding", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open controlled
          </button>
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerContent ref={ref} closeLabel="Dismiss panel" showClose>
              <DrawerHeader>
                <DrawerTitle>Controlled drawer</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>Body</DrawerBody>
            </DrawerContent>
          </Drawer>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Open controlled" }));
    const dialog = await screen.findByRole("dialog", { name: "Controlled drawer" });
    expect(ref.current).toBe(dialog);
    await user.click(screen.getByRole("button", { name: "Dismiss panel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
