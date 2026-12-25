import { useState } from "react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  NATIVE_FONT_FAMILIES,
  NativeThemeProvider,
  useNativeTheme,
} from "../src/theme";
import { Badge } from "../src/components/Badge";
import { Button } from "../src/components/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../src/components/Card";
import { Checkbox } from "../src/components/Checkbox";
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../src/components/Dialog";
import { Field, FieldDescription, FieldError, FieldLabel } from "../src/components/Field";
import { IconButton } from "../src/components/IconButton";
import { Separator } from "../src/components/Separator";
import { Sheet, SheetBody, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "../src/components/Sheet";
import { Switch } from "../src/components/Switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/components/Tabs";
import { TextArea } from "../src/components/TextArea";
import { TextField } from "../src/components/TextField";
import { ToastProvider, useToast } from "../src/components/Toast";

function ThemeProbe() {
  const t = useNativeTheme();
  return (
    <output data-testid="probe">
      {t.mode}:{t.colors.bgCanvas}:{t.minTouchTarget}:{t.hairlineWidth}
    </output>
  );
}

describe("native theme provider", () => {
  it("defaults to the system scheme and exposes platform touch/hairline scales", () => {
    render(<ThemeProbe />);
    expect(screen.getByTestId("probe")).toHaveTextContent("light:#F7F6F4:44:1");
    expect(NATIVE_FONT_FAMILIES.mono).toContain("Menlo");
  });

  it("supports explicit Light / Dark overrides through NativeThemeProvider", () => {
    const { rerender } = render(
      <NativeThemeProvider mode="dark">
        <ThemeProbe />
      </NativeThemeProvider>
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("dark:#0E0E0D:44:1");
    rerender(
      <NativeThemeProvider mode="light">
        <ThemeProbe />
      </NativeThemeProvider>
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("light:#F7F6F4");
  });
});

describe("Button + IconButton", () => {
  it("renders a token-styled primary button with a 44pt minimum target and handles press", () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>Save changes</Button>);
    const button = screen.getByRole("button", { name: "Save changes" });
    // jsdom's cssstyle collapses min-width/min-height into a shorthand, so
    // the 44pt target is asserted through the exported theme scale + IconButton
    // dimensions below; here we verify the token palette + hairline border.
    expect(button.getAttribute("style")).toContain("background-color: rgb(105, 97, 121)");
    expect(button.getAttribute("style")).toContain("border-width: 1px");
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("maps variants, loading and disabled states to palette + accessibilityState", () => {
    const onPress = vi.fn();
    const { rerender } = render(
      <Button variant="danger" loading onPress={onPress}>
        Delete
      </Button>
    );
    const button = screen.getByRole("button", { name: "Delete" });
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(within(button).getByRole("progressbar")).toBeInTheDocument();
    fireEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();

    rerender(<Button variant="secondary" disabled>Secondary</Button>);
    expect(screen.getByRole("button", { name: "Secondary" })).toHaveAttribute("aria-disabled", "true");

    rerender(<Button variant="ghost" iconStart={<span>*</span>} fullWidth>Ghost</Button>);
    const ghost = screen.getByRole("button", { name: "Ghost" });
    expect(ghost).toHaveTextContent("Ghost");
    expect(ghost).toHaveTextContent("*");
  });

  it("follows NativeThemeProvider dark colors", () => {
    render(
      <NativeThemeProvider mode="dark">
        <Button>Dark action</Button>
      </NativeThemeProvider>
    );
    const button = screen.getByRole("button", { name: "Dark action" });
    expect(button.style.backgroundColor).toBe("rgb(169, 159, 192)");
  });

  it("requires an accessible label for IconButton and keeps the touch target", () => {
    const onPress = vi.fn();
    render(<IconButton label="Close panel" icon={<span>×</span>} onPress={onPress} />);
    const button = screen.getByRole("button", { name: "Close panel" });
    expect(button.getAttribute("style")).toContain("width: 44px");
    expect(button.getAttribute("style")).toContain("height: 44px");
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe("display primitives", () => {
  it("renders Badge tones with mono text and optional dot", () => {
    render(<Badge tone="success" dot>Active</Badge>);
    const badge = screen.getByLabelText("Active");
    expect(badge).toHaveTextContent("Active");
    expect(badge.style.backgroundColor).toBe("rgb(238, 243, 236)");
  });

  it("composes Card subcomponents", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Project brief</CardTitle>
          <CardDescription>Editorial by default</CardDescription>
        </CardHeader>
        <CardContent>Body copy</CardContent>
        <CardFooter>
          <Button>Open</Button>
        </CardFooter>
      </Card>
    );
    expect(screen.getByRole("heading", { name: "Project brief" })).toBeInTheDocument();
    expect(screen.getByText("Editorial by default")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument();
  });

  it("renders hairlines for horizontal and vertical Separators", () => {
    const { rerender } = render(<Separator decorative />);
    const sep = document.querySelector('[data-view="true"]') as HTMLElement;
    expect(sep).toHaveStyle({ height: "1px" });
    expect(sep).not.toHaveAttribute("aria-label");
    rerender(<Separator orientation="vertical" />);
    const vertical = document.querySelector('[data-view="true"]') as HTMLElement;
    expect(vertical).toHaveStyle({ width: "1px" });
    expect(vertical).toHaveAttribute("aria-label", "separator");
  });
});

describe("native forms", () => {
  it("wires Field label, error and description into a nested TextField", () => {
    render(
      <Field label="Email" description="Work address" error="Enter a valid email" required>
        <TextField value="bad" onChangeText={() => {}} />
      </Field>
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("title", "Enter a valid email");
    expect(input).toHaveAttribute("aria-disabled", "false");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email");
    expect(screen.queryByText("Work address")).toBeNull();
  });

  it("supports standalone TextField labels, helper text, focus border and disabled", () => {
    const onFocus = vi.fn();
    render(
      <TextField
        label="Workspace"
        description="Lowercase letters only"
        required
        onFocus={onFocus}
        defaultValue="acme"
      />
    );
    const input = screen.getByLabelText("Workspace") as HTMLInputElement;
    expect(input.value).toBe("acme");
    expect(input.title).toBe("Lowercase letters only");
    fireEvent.focus(input);
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(input).not.toHaveAttribute("readonly");
    expect(screen.getByText("Lowercase letters only")).toBeInTheDocument();

    render(<TextArea label="Notes" error="Too long" value="text" onChangeText={() => {}} />);
    const area = screen.getByLabelText("Notes");
    expect(area).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Too long");
  });

  it("toggles Checkbox in controlled and uncontrolled modes including indeterminate", () => {
    const onChange = vi.fn();
    const { rerender } = render(<Checkbox label="Select row" onCheckedChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Select row" });
    expect(box).toHaveAttribute("aria-checked", "false");
    fireEvent.click(box);
    expect(box).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenCalledWith(true);

    rerender(<Checkbox label="Select row" checked indeterminate onCheckedChange={onChange} />);
    expect(screen.getByRole("checkbox", { name: "Select row" })).toHaveAttribute("aria-checked", "mixed");
    fireEvent.click(screen.getByRole("checkbox", { name: "Select row" }));
    expect(onChange).toHaveBeenLastCalledWith(true);

    rerender(<Checkbox label="Locked" disabled />);
    expect(screen.getByRole("checkbox", { name: "Locked" })).toHaveAttribute("aria-disabled", "true");
  });

  it("toggles Switch from the whole row and exposes description as a hint", () => {
    const onChange = vi.fn();
    render(<Switch label="Auto save" description="Every 10 minutes" onCheckedChange={onChange} />);
    const control = screen.getByRole("switch", { name: "Auto save" });
    expect(control).toHaveAttribute("aria-checked", "false");
    expect(control).toHaveAttribute("title", "Every 10 minutes");
    fireEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe("Tabs", () => {
  it("switches panels with tab semantics and supports controlled state", () => {
    function Demo() {
      const [value, setValue] = useState("overview");
      return (
        <>
          <Tabs value={value} onValueChange={setValue}>
            <TabsList accessibilityLabel="Sections">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="locked" disabled>Locked</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">Overview panel</TabsContent>
            <TabsContent value="activity">Activity panel</TabsContent>
          </Tabs>
          <output data-testid="value">{value}</output>
        </>
      );
    }
    render(<Demo />);
    expect(screen.getByRole("tablist", { name: "Sections" })).toBeInTheDocument();
    const overview = screen.getByRole("tab", { name: "Overview" });
    const activity = screen.getByRole("tab", { name: "Activity" });
    expect(overview).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Overview panel")).toBeInTheDocument();
    expect(screen.queryByText("Activity panel")).toBeNull();
    fireEvent.click(activity);
    expect(activity).toHaveAttribute("aria-selected", "true");
    expect(overview).toHaveAttribute("aria-selected", "false");
    expect(screen.getByTestId("value")).toHaveTextContent("activity");
    expect(screen.getByText("Activity panel")).toBeInTheDocument();
    const locked = screen.getByRole("tab", { name: "Locked" });
    expect(locked).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(locked);
    expect(screen.getByTestId("value")).toHaveTextContent("activity");
  });
});

describe("Dialog", () => {
  it("opens from the trigger, exposes dialog semantics and closes from DialogClose", () => {
    render(
      <Dialog>
        <DialogTrigger>Open dialog</DialogTrigger>
        <DialogContent closeLabel="Close dialog">
          <DialogHeader>
            <DialogTitle>Rename workspace</DialogTitle>
            <DialogDescription>Changes the URL immediately.</DialogDescription>
          </DialogHeader>
          <DialogBody>Body</DialogBody>
          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
            <Button>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
    expect(screen.queryByRole("dialog")).toBeNull();
    const trigger = screen.getByRole("button", { name: "Open dialog" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(within(dialog).getByRole("heading", { name: "Rename workspace" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Close dialog" })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Open dialog" })).toHaveAttribute("aria-expanded", "false");
  });

  it("supports controlled open state and hides the close affordance when asked", () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open onOpenChange={onOpenChange}>
        <DialogContent showClose={false} testID="panel">
          Content only
        </DialogContent>
      </Dialog>
    );
    expect(screen.getByRole("dialog")).toHaveTextContent("Content only");
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });
});

describe("Sheet", () => {
  it("opens as a modal sheet, applies insets and closes from the close button", () => {
    render(
      <Sheet>
        <SheetTrigger>Open filters</SheetTrigger>
        <SheetContent placement="bottom" insets={{ bottom: 24 }} closeLabel="Close sheet" testID="sheet-panel">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <SheetBody>Body</SheetBody>
          <SheetFooter>
            <SheetClose>Done</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Open filters" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog.getAttribute("style")).toContain("padding-bottom: 44px");
    expect(within(dialog).getByRole("heading", { name: "Filters" })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close sheet" }));
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Open filters" }));
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("renders edge drawer placements", () => {
    render(
      <Sheet open>
        <SheetContent placement="right" closeLabel="Dismiss drawer">
          Drawer content
        </SheetContent>
      </Sheet>
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("Drawer content");
    expect(dialog.getAttribute("style")).toContain("right: 0px");
    expect(dialog.getAttribute("style")).toContain("max-width: 380px");
  });
});

describe("Toast", () => {
  it("queues toasts, runs actions + dismiss and auto-dismisses after the duration", () => {
    vi.useFakeTimers();
    const action = vi.fn();
    function Demo() {
      const toast = useToast();
      return (
        <Button
          onPress={() => {
            toast.show({ title: "Saved", description: "Draft updated", tone: "success", duration: 2000 });
            toast.show({
              title: "Undo send?",
              tone: "danger",
              duration: 0,
              action: { label: "Undo", onPress: action },
            });
          }}
        >
          Notify
        </Button>
      );
    }
    render(
      <ToastProvider labels={{ dismiss: "Dismiss toast", region: "Notifications" }}>
        <Demo />
      </ToastProvider>
    );
    fireEvent.click(screen.getByRole("button", { name: "Notify" }));
    expect(screen.getByText("Saved")).toBeInTheDocument();
    expect(screen.getByText("Undo send?")).toBeInTheDocument();
    expect(screen.getByText("Undo send?").closest('[aria-live="polite"]')).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.queryByText("Saved")).toBeNull();
    const dangerCard = screen.getByText("Undo send?").closest('[aria-live="polite"]') as HTMLElement;
    expect(dangerCard).toHaveAttribute("role", "alert");

    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(action).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Undo send?")).toBeNull();
    vi.useRealTimers();
  });
});
