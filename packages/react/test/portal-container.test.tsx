import { afterEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Button,
  Combobox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
  Select,
  ToastProvider,
  Tooltip,
  useToast,
} from "../src";

const containers: HTMLElement[] = [];

function createContainer() {
  const element = document.createElement("div");
  element.dataset.testPortal = "true";
  document.body.append(element);
  containers.push(element);
  return element;
}

afterEach(() => {
  for (const element of containers.splice(0)) element.remove();
});

describe("portalContainer", () => {
  it("mounts Dialog into the provided element and defaults to body when omitted", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    const { unmount } = render(
      <Dialog>
        <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
        <DialogContent portalContainer={container}>
          <DialogTitle>Scoped dialog</DialogTitle>
          <DialogDescription>Inside the specimen stage.</DialogDescription>
        </DialogContent>
      </Dialog>
    );
    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    const dialog = await screen.findByRole("dialog", { name: "Scoped dialog" });
    expect(container.contains(dialog)).toBe(true);
    unmount();
  });

  it("mounts Drawer into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    render(
      <Drawer>
        <DrawerTrigger render={<Button />}>Open drawer</DrawerTrigger>
        <DrawerContent portalContainer={container}>
          <DrawerTitle>Scoped drawer</DrawerTitle>
          <DrawerDescription>Inside the specimen stage.</DrawerDescription>
        </DrawerContent>
      </Drawer>
    );
    await user.click(screen.getByRole("button", { name: "Open drawer" }));
    const panel = await screen.findByText("Scoped drawer");
    expect(container.contains(panel)).toBe(true);
  });

  it("mounts Menu into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    render(
      <Menu>
        <MenuTrigger render={<Button />}>Open menu</MenuTrigger>
        <MenuContent portalContainer={container}>
          <MenuItem>Duplicate</MenuItem>
        </MenuContent>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const item = await screen.findByText("Duplicate");
    expect(container.contains(item)).toBe(true);
  });

  it("mounts Popover into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    render(
      <Popover>
        <PopoverTrigger render={<Button />}>Open popover</PopoverTrigger>
        <PopoverContent portalContainer={container}>
          <PopoverTitle>Scoped popover</PopoverTitle>
        </PopoverContent>
      </Popover>
    );
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    const title = await screen.findByText("Scoped popover");
    expect(container.contains(title)).toBe(true);
  });

  it("mounts Tooltip into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    render(
      <Tooltip content="Scoped tooltip" delay={0} portalContainer={container}>
        <Button>Hover me</Button>
      </Tooltip>
    );
    await user.hover(screen.getByRole("button", { name: "Hover me" }));
    const tooltip = await screen.findByRole("tooltip");
    expect(container.contains(tooltip)).toBe(true);
  });

  it("mounts the Toast viewport into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    function Trigger() {
      const toast = useToast();
      return (
        <Button onClick={() => toast.add({ title: "Scoped toast", type: "success" })}>
          Show toast
        </Button>
      );
    }
    render(
      <ToastProvider portalContainer={container}>
        <Trigger />
      </ToastProvider>
    );
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    const message = await screen.findByText("Scoped toast");
    expect(container.contains(message)).toBe(true);
  });

  it("mounts the Select listbox into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    render(
      <Select
        label="Fruit"
        options={[
          { value: "apple", label: "Apple" },
          { value: "pear", label: "Pear" },
        ]}
        portalContainer={container}
      />
    );
    await user.click(screen.getByRole("combobox", { name: "Fruit" }));
    const listbox = await screen.findByRole("listbox");
    expect(container.contains(listbox)).toBe(true);
  });

  it("mounts the Combobox popup into the provided element", async () => {
    const user = userEvent.setup();
    const container = createContainer();
    render(
      <Combobox
        label="Fruit"
        options={[
          { value: "apple", label: "Apple" },
          { value: "pear", label: "Pear" },
        ]}
        portalContainer={container}
      />
    );
    await user.click(screen.getByRole("button", { name: "Toggle options" }));
    const listbox = await screen.findByRole("listbox");
    expect(container.contains(listbox)).toBe(true);
  });

  it("keeps the default body portal when portalContainer is omitted", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger render={<Button />}>Open default</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Body popover</PopoverTitle>
        </PopoverContent>
      </Popover>
    );
    await user.click(screen.getByRole("button", { name: "Open default" }));
    const title = await screen.findByText("Body popover");
    await waitFor(() => expect(title.closest("[data-test-portal]")).toBeNull());
    expect(document.body.contains(title)).toBe(true);
  });
});
