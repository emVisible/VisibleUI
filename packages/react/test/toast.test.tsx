import { describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, ToastProvider, useToast, VisibleUIProvider } from "../src";

let resolvePromise: (() => void) | undefined;

function ToastControls() {
  const toast = useToast();
  return (
    <div>
      <Button
        onClick={() =>
          toast.add({
            title: "Settings saved",
            description: "Workspace preferences updated.",
            type: "success",
          })
        }
      >
        Save toast
      </Button>
      <Button
        onClick={() =>
          toast.add({
            title: "Member removed",
            description: "Ada was removed from the workspace.",
            type: "danger",
            timeout: 0,
            actionProps: {
              children: "Undo",
              onClick: () => toast.add({ title: "Restored", type: "info" }),
            },
          })
        }
      >
        Remove toast
      </Button>
      <Button
        onClick={() => {
          const pending = new Promise<void>((resolve) => {
            resolvePromise = resolve;
          });
          void toast.promise(pending, {
            loading: "Saving…",
            success: "Saved async",
            error: "Failed async",
          });
        }}
      >
        Promise toast
      </Button>
    </div>
  );
}

describe("ToastProvider and useToast", () => {
  it("shows queued toasts in a labelled live region and dismisses them", async () => {
    const user = userEvent.setup();
    render(
      <VisibleUIProvider messages={{ toastRegion: "通知", toastDismiss: "关闭通知" }}>
        <ToastProvider>
          <ToastControls />
        </ToastProvider>
      </VisibleUIProvider>,
    );
    const region = screen.getByRole("region", { name: "通知" });
    expect(region).toHaveAttribute("aria-live", "polite");

    await user.click(screen.getByRole("button", { name: "Save toast" }));
    const dialog = await screen.findByRole("dialog", { name: "Settings saved" });
    expect(dialog).toHaveTextContent("Workspace preferences updated.");
    expect(dialog).toHaveAttribute("data-tone", "success");

    await user.click(screen.getByRole("button", { name: "关闭通知" }));
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Settings saved" })).not.toBeInTheDocument());
  });

  it("supports action toasts, timeouts and promise state updates", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider timeout={0}>
        <ToastControls />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Remove toast" }));
    const dialog = await screen.findByRole("dialog", { name: "Member removed" });
    const undo = screen.getByRole("button", { name: "Undo" });
    expect(undo).toBeVisible();
    await user.click(undo);
    expect(await screen.findByRole("dialog", { name: "Restored" })).toBeInTheDocument();
    expect(dialog).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Promise toast" }));
    expect(await screen.findByText("Saving…")).toBeInTheDocument();
    await act(async () => {
      resolvePromise?.();
      await Promise.resolve();
    });
    expect(await screen.findByText("Saved async")).toBeInTheDocument();
  });

  it("auto-dismisses after timeout and limits stacked toasts", async () => {
    const user = userEvent.setup();
    function Burst() {
      const toast = useToast();
      return (
        <div>
          <Button onClick={() => toast.add({ title: "Auto", timeout: 30 })}>Auto toast</Button>
          <Button
            onClick={() => {
              toast.add({ title: "First", timeout: 0 });
              toast.add({ title: "Second", timeout: 0 });
              toast.add({ title: "Third", timeout: 0 });
              toast.add({ title: "Fourth", timeout: 0 });
            }}
          >
            Burst
          </Button>
        </div>
      );
    }
    render(
      <ToastProvider limit={3} timeout={0}>
        <Burst />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Auto toast" }));
    expect(await screen.findByRole("dialog", { name: "Auto" })).toBeInTheDocument();
    await waitFor(
      () => expect(screen.queryByRole("dialog", { name: "Auto" })).not.toBeInTheDocument(),
      { timeout: 1500 },
    );

    await user.click(screen.getByRole("button", { name: "Burst" }));
    expect(await screen.findByRole("dialog", { name: "Fourth" })).toBeInTheDocument();
    expect(document.querySelectorAll(".vis-toast")).toHaveLength(4);
    expect(document.querySelectorAll(".vis-toast[data-limited]")).toHaveLength(1);
  });
});
