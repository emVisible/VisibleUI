import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "../src";

const options = [
  { value: "sans", label: "Sans-serif" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Monospace" },
  { value: "script", label: "Script", disabled: true },
];

describe("Select", () => {
  it("renders a labelled combobox with placeholder and description", () => {
    render(
      <Select
        label="Font family"
        placeholder="Choose a family"
        description="Used for body copy."
        options={options}
      />
    );
    const trigger = screen.getByRole("combobox", { name: "Font family" });
    expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
    expect(trigger).toHaveAccessibleDescription("Used for body copy.");
    expect(trigger).toHaveTextContent("Choose a family");
  });

  it("opens a listbox, selects an option and shows its label", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select label="Font" placeholder="Pick" options={options} onValueChange={onValueChange} />
    );
    const trigger = screen.getByRole("combobox", { name: "Font" });
    await user.click(trigger);
    const listbox = await screen.findByRole("listbox");
    expect(listbox).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(4);

    await user.click(screen.getByRole("option", { name: "Serif" }));
    await waitFor(() => expect(trigger).toHaveTextContent("Serif"));
    expect(onValueChange).toHaveBeenCalledWith("serif");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  });

  it("supports keyboard selection", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select label="Font" options={options} onValueChange={onValueChange} defaultValue="sans" />
    );
    const trigger = screen.getByRole("combobox", { name: "Font" });
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    await screen.findByRole("listbox");
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Sans-serif" })).toHaveAttribute(
        "data-highlighted"
      )
    );
    await user.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Serif" })).toHaveAttribute("data-highlighted")
    );
    await user.keyboard("{Enter}");
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("serif"));
    expect(screen.getByRole("combobox", { name: "Font" })).toHaveTextContent("Serif");
  });

  it("shows error, disabled and empty states", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Select label="Font" options={options} error="Pick one" disabled />
    );
    const trigger = screen.getByRole("combobox", { name: "Font" });
    expect(trigger).toBeDisabled();
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAccessibleDescription("Pick one");
    await user.click(trigger);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    rerender(<Select label="Font" options={[]} emptyMessage="Nothing here" />);
    await user.click(screen.getByRole("combobox", { name: "Font" }));
    expect(await screen.findByText("Nothing here")).toBeInTheDocument();
  });
});
