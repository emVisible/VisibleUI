import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextArea, TextField } from "../src";

describe("TextField", () => {
  it("associates label, description and accepts typing", async () => {
    const user = userEvent.setup();
    render(
      <TextField label="Display name" description="Shown on your profile." placeholder="Ada" />
    );
    const input = screen.getByLabelText("Display name");
    expect(input).toHaveAttribute("placeholder", "Ada");
    expect(input).toHaveAccessibleDescription("Shown on your profile.");
    expect(input).not.toHaveAttribute("aria-invalid");
    await user.type(input, "Ada Lovelace");
    expect(input).toHaveValue("Ada Lovelace");
  });

  it("replaces description with an error and marks the field invalid", () => {
    render(
      <TextField
        label="Email"
        description="We never share it."
        error="Enter a valid email address."
        defaultValue="nope"
      />
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email address.");
    expect(screen.queryByText("We never share it.")).not.toBeInTheDocument();
  });

  it("merges a consumer aria-describedby with generated ids", () => {
    render(
      <>
        <p id="external-hint">Use your work address.</p>
        <TextField label="Email" error="Required" aria-describedby="external-hint" />
      </>
    );
    const input = screen.getByLabelText("Email");
    const describedBy = input.getAttribute("aria-describedby") ?? "";
    expect(describedBy.split(" ")).toContain("external-hint");
    expect(describedBy.split(" ").length).toBe(2);
  });

  it("supports required, disabled, size and decorative affixes", () => {
    const { container } = render(
      <TextField
        label="Price"
        required
        size="sm"
        disabled
        leading={<span>$</span>}
        trailing={<span>USD</span>}
      />
    );
    const input = screen.getByLabelText(/Price/);
    expect(input).toBeRequired();
    expect(input).toBeDisabled();
    expect(container.querySelector(".vis-input-wrap")).toHaveAttribute("data-size", "sm");
    expect(container.querySelector(".vis-input-wrap__affix")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".vis-field")).toHaveAttribute("data-disabled", "");
  });
});

describe("TextArea", () => {
  it("accepts multi-line text and associates label/error", async () => {
    const user = userEvent.setup();
    render(<TextArea label="Notes" error="Too short" rows={3} />);
    const textarea = screen.getByLabelText("Notes");
    expect(textarea).toHaveAttribute("rows", "3");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea).toHaveAccessibleDescription("Too short");
    await user.type(textarea, "Line one{enter}Line two");
    expect(textarea).toHaveValue("Line one\nLine two");
  });

  it("wires description when there is no error", () => {
    render(<TextArea label="Bio" description="Max 280 characters." />);
    const textarea = screen.getByLabelText("Bio");
    expect(textarea).toHaveAccessibleDescription("Max 280 characters.");
    expect(textarea).not.toHaveAttribute("aria-invalid");
  });
});
