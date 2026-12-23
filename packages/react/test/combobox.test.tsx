import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Combobox, VisibleUIProvider } from "../src";
import type { ComboboxOption } from "../src";

const FRUITS: ComboboxOption[] = [
  { value: "apple", label: "Apple", description: "Crisp" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "durian", label: "Durian", disabled: true },
];

describe("Combobox", () => {
  it("selects a single option with pointer, keyboard and clear", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    render(
      <Combobox
        ref={ref}
        label="Fruit"
        description="Pick one"
        options={FRUITS}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("combobox", { name: "Fruit" });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute("aria-expanded", "false");
    expect(input).toHaveAccessibleDescription("Pick one");

    await user.click(screen.getByRole("button", { name: "Toggle options" }));
    expect(await screen.findByRole("listbox")).toBeVisible();
    expect(input).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("option", { name: /Banana/ }));
    expect(onValueChange).toHaveBeenLastCalledWith("banana");
    await waitFor(() => expect(input).toHaveValue("Banana"));
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());

    await user.clear(input);
    await user.type(input, "Che");
    expect(await screen.findAllByRole("option")).toHaveLength(1);
    expect(screen.getByRole("option", { name: /Cherry/ })).toBeInTheDocument();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("cherry");
    expect(input).toHaveValue("Cherry");

    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    expect(input).toHaveValue("");
  });

  it("closes with Escape, keeps focus and skips disabled options", async () => {
    const user = userEvent.setup();
    render(<Combobox label="Fruit" options={FRUITS} />);
    const input = screen.getByRole("combobox", { name: "Fruit" });
    await user.click(input);
    await user.keyboard("{ArrowDown}");
    expect(await screen.findByRole("listbox")).toBeVisible();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
    expect(input).toHaveFocus();

    await user.click(input);
    const durian = await screen.findByRole("option", { name: /Durian/ });
    expect(durian).toHaveAttribute("aria-disabled", "true");
    await user.click(durian);
    expect(input).toHaveValue("");
  });

  it("supports controlled values and multiple chips with chip removal", async () => {
    const user = userEvent.setup();
    function Multiple() {
      const [value, setValue] = useState<string[]>(["apple"]);
      return (
        <>
          <Combobox
            label="Fruits"
            options={FRUITS}
            multiple
            value={value}
            onValueChange={(next) => setValue((next as string[]) ?? [])}
          />
          <output data-testid="value">{Array.isArray(value) ? value.join(",") : ""}</output>
        </>
      );
    }
    render(<Multiple />);
    expect(screen.getByText("Apple", { selector: ".vis-combobox__chip" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Toggle options" }));
    await user.click(await screen.findByRole("option", { name: /Banana/ }));
    expect(screen.getByTestId("value")).toHaveTextContent("apple,banana");
    expect(screen.getAllByText("Banana").length).toBeGreaterThan(0);
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: "Remove Apple" }));
    expect(screen.getByTestId("value")).toHaveTextContent("banana");
  });

  it("shows async loading, error and empty states and reports input changes", async () => {
    const user = userEvent.setup();
    const onInputValueChange = vi.fn();
    const { rerender } = render(
      <Combobox
        label="Assignee"
        options={[]}
        loading
        loadingMessage="Searching people…"
        onInputValueChange={onInputValueChange}
      />,
    );
    const input = screen.getByRole("combobox", { name: "Assignee" });
    await user.type(input, "ada");
    expect(onInputValueChange).toHaveBeenLastCalledWith("ada");
    expect(await screen.findByText("Searching people…")).toBeInTheDocument();
    await waitFor(() =>
      expect(document.querySelector(".vis-combobox__popup")).toHaveAttribute("aria-busy", "true"),
    );

    rerender(<Combobox label="Assignee" options={[]} loadError="Directory unavailable" />);
    expect(await screen.findByText("Directory unavailable")).toBeInTheDocument();
    await waitFor(() =>
      expect(document.querySelector(".vis-combobox__popup")).not.toHaveAttribute("aria-busy"),
    );

    rerender(<Combobox label="Assignee" options={[]} emptyMessage="No matches" />);
    expect(await screen.findByText("No matches")).toBeInTheDocument();
  });

  it("supports client filters, validation error, disabled state and i18n labels", async () => {
    const user = userEvent.setup();
    render(
      <VisibleUIProvider
        messages={{
          comboboxClear: "清除",
          comboboxToggle: "展开选项",
          comboboxRemove: "移除",
        }}
      >
        <Combobox
          label="Fruit"
          options={FRUITS}
          error="Fruit is required"
          filter={(option, query) => option.label.toLowerCase().startsWith(query.toLowerCase())}
          defaultValue="apple"
        />
        <Combobox label="Disabled" options={FRUITS} disabled />
      </VisibleUIProvider>,
    );
    const input = screen.getByRole("combobox", { name: "Fruit" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Fruit is required");
    expect(screen.getAllByRole("button", { name: "展开选项" })).toHaveLength(2);
    expect(screen.getByRole("button", { name: "清除" })).toBeInTheDocument();
    await user.clear(input);
    await user.type(input, "Ch");
    expect(await screen.findAllByRole("option")).toHaveLength(1);

    const disabled = screen.getByLabelText("Disabled");
    expect(disabled).toBeDisabled();
  });
});
