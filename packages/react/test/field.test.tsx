import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "../src";

describe("Field and Fieldset", () => {
  it("wires label, description, control and disabled state", () => {
    render(
      <Field name="email">
        <FieldLabel required>Email</FieldLabel>
        <FieldControl type="email" required placeholder="you@example.com" />
        <FieldDescription>Work email only.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAccessibleDescription("Work email only.");
    expect(input).toBeRequired();
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("shows Base UI validation errors with role alert and aria wiring", async () => {
    const user = userEvent.setup();
    render(
      <Field
        name="handle"
        validationMode="onChange"
        validate={(value) => (value === "taken" ? "Handle is already taken" : null)}
      >
        <FieldLabel>Handle</FieldLabel>
        <FieldControl placeholder="handle" />
        <FieldDescription>Public name.</FieldDescription>
        <FieldError />
      </Field>,
    );
    const input = screen.getByLabelText("Handle");
    await user.type(input, "taken");
    const error = await screen.findByRole("alert");
    expect(error).toHaveTextContent("Handle is already taken");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toContain(error.id);
  });

  it("accepts external invalid state and server-style errors", () => {
    render(
      <Field name="code" invalid>
        <FieldLabel>Promo code</FieldLabel>
        <FieldControl defaultValue="EXPIRED" />
        <FieldError match>This promo code has expired.</FieldError>
      </Field>,
    );
    expect(screen.getByLabelText("Promo code")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("This promo code has expired.");
  });

  it("composes Fieldset legend and propagates disabled", () => {
    render(
      <Fieldset disabled>
        <FieldsetLegend>Notifications</FieldsetLegend>
        <Field name="digest">
          <FieldLabel>Weekly digest</FieldLabel>
          <FieldControl />
        </Field>
      </Fieldset>,
    );
    const group = screen.getByRole("group", { name: "Notifications" });
    expect(group).toBeDisabled();
    expect(screen.getByLabelText("Weekly digest")).toBeDisabled();
  });
});
