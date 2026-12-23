import { createRef } from "react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Field, FieldDescription, FieldLabel, Fieldset, NumberField } from "../src";

describe("NumberField", () => {
  it("renders an accessible numeric input with stepper buttons", async () => {
    const user = userEvent.setup();
    render(
      <NumberField
        label="Seats"
        description="Included in your plan"
        defaultValue={2}
        min={1}
        max={3}
        step={1}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Seats" });
    expect(input).toHaveValue("2");
    expect(input).toHaveAccessibleDescription("Included in your plan");

    await user.click(screen.getByRole("button", { name: "Increase" }));
    expect(input).toHaveValue("3");
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Decrease" }));
    await user.click(screen.getByRole("button", { name: "Decrease" }));
    expect(input).toHaveValue("1");
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled();
  });

  it("supports keyboard stepping and direct typing", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberField
        label="Retention days"
        defaultValue={7}
        min={1}
        max={90}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Retention days" });
    await user.click(input);
    await user.keyboard("{ArrowUp}");
    expect(input).toHaveValue("8");
    await user.clear(input);
    await user.type(input, "30");
    expect(input).toHaveValue("30");
    expect(onValueChange).toHaveBeenLastCalledWith(30);
  });

  it("supports controlled values, formatting and disabled/readOnly states", () => {
    function Controlled() {
      const [value, setValue] = useState<number | null>(10);
      return (
        <NumberField
          label="Budget"
          value={value}
          onValueChange={setValue}
          format={{ style: "currency", currency: "USD" }}
          locale="en-US"
        />
      );
    }
    const { rerender } = render(<Controlled />);
    const input = screen.getByRole("textbox", { name: "Budget" });
    expect(input).toHaveValue("$10.00");

    rerender(
      <>
        <NumberField label="Disabled" defaultValue={4} disabled />
        <NumberField label="Read only" defaultValue={4} readOnly />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Disabled" })).toBeDisabled();
    const readOnly = screen.getByRole("textbox", { name: "Read only" });
    expect(readOnly).not.toBeDisabled();
    expect(readOnly).toHaveAttribute("readonly");
  });

  it("shows validation errors and connects description/error ids", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <NumberField
        ref={ref}
        label="Seats"
        description="Up to 50"
        error="Seats must be at least 1"
        defaultValue={0}
        min={1}
        required
      />,
    );
    const input = screen.getByRole("textbox", { name: "Seats" });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Seats must be at least 1");
    expect(screen.getByText("Seats must be at least 1")).toHaveClass("vis-field__error");
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("integrates with Field, Fieldset and custom labels", async () => {
    const user = userEvent.setup();
    render(
      <Fieldset disabled>
        <Field name="seats" invalid>
          <FieldLabel>Team seats</FieldLabel>
          <NumberField decrementLabel="Remove seat" incrementLabel="Add seat" />
          <FieldDescription>Disabled by the fieldset</FieldDescription>
        </Field>
      </Fieldset>,
    );
    const input = screen.getByRole("textbox", { name: "Team seats" });
    expect(input).toBeDisabled();
    expect(screen.getByRole("button", { name: "Add seat" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Remove seat" })).toBeDisabled();
    await user.tab();
  });
});
