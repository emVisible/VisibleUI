import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Copy } from "@visible-ui/icons";
import { IconButton, Tooltip, TooltipProvider } from "../src";

describe("Tooltip", () => {
  it("opens on hover and keeps the trigger's accessible name", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Copy to clipboard" delay={0}>
        <IconButton icon={<Copy size={16} />} label="Copy" />
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "Copy" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await user.hover(trigger);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent("Copy to clipboard");
    await waitFor(() => expect(trigger).toHaveAttribute("aria-describedby"));
  });

  it("opens on keyboard focus and closes with Escape", async () => {
    const user = userEvent.setup();
    render(
      <TooltipProvider delay={0}>
        <Tooltip content="Refresh data">
          <IconButton icon={<span>↻</span>} label="Refresh" />
        </Tooltip>
      </TooltipProvider>
    );
    await user.tab();
    expect(screen.getByRole("button", { name: "Refresh" })).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Refresh data");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
  });

  it("does not open when disabled", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Hidden" delay={0} disabled>
        <IconButton icon={<span>i</span>} label="Info" />
      </Tooltip>
    );
    await user.hover(screen.getByRole("button", { name: "Info" }));
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});
