import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../src";

describe("white-box component contract", () => {
  it("merges Button className/style and forwards ref plus native attributes", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button
        ref={ref}
        variant="secondary"
        size="lg"
        className="consumer-button"
        style={{ marginTop: 4 }}
        data-consumer="yes"
      >
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveClass("vis-button", "consumer-button");
    expect(button).toHaveAttribute("data-variant", "secondary");
    expect(button).toHaveAttribute("data-size", "lg");
    expect(button).toHaveAttribute("data-consumer", "yes");
    expect(button.style.marginTop).toBe("4px");
    expect(ref.current).toBe(button);
  });

  it("keeps Card slots composable and merges part props", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Card ref={ref} className="plan-card" style={{ maxWidth: 320 }}>
        <CardHeader className="plan-header">
          <CardTitle as="h4" className="plan-title">
            Billing
          </CardTitle>
        </CardHeader>
        <CardContent className="plan-body">Monthly</CardContent>
      </Card>,
    );
    const card = screen.getByRole("heading", { level: 4, name: "Billing" }).closest(".vis-card");
    expect(card).toBe(ref.current);
    expect(card).toHaveClass("vis-card", "plan-card");
    expect(card).toHaveAttribute("data-padding", "md");
    expect(ref.current?.style.maxWidth).toBe("320px");
    expect(screen.getByRole("heading", { level: 4, name: "Billing" })).toHaveClass(
      "vis-card__title",
      "plan-title",
    );
    expect(card?.querySelector(".vis-card__header")).toHaveClass("plan-header");
    expect(card?.querySelector(".vis-card__content")).toHaveClass("plan-body");
  });

  it("merges Dialog part props and supports Base UI render delegation", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    const onOpenChange = vi.fn();
    render(
      <Dialog onOpenChange={onOpenChange}>
        <DialogTrigger render={<button className="partner-trigger" />}>Open</DialogTrigger>
        <DialogContent ref={ref} className="consumer-dialog">
          <DialogHeader>
            <DialogTitle>Contract dialog</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <button type="button">Done</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Open" });
    expect(trigger).toHaveClass("partner-trigger");
    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Contract dialog" });
    expect(dialog).toHaveClass("vis-dialog__popup", "consumer-dialog");
    expect(ref.current).toBe(dialog);
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it("merges Menu part props and keeps item tone metadata", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(
      <Menu>
        <MenuTrigger render={<Button variant="secondary" />}>Actions</MenuTrigger>
        <MenuContent ref={ref} className="consumer-menu">
          <MenuItem tone="danger" className="consumer-item" onClick={onSelect}>
            Delete
          </MenuItem>
        </MenuContent>
      </Menu>,
    );
    await user.click(screen.getByRole("button", { name: "Actions" }));
    const menu = await screen.findByRole("menu");
    expect(menu).toHaveClass("vis-menu", "consumer-menu");
    expect(ref.current).toBe(menu);
    const item = screen.getByRole("menuitem", { name: "Delete" });
    expect(item).toHaveClass("vis-menu__item", "consumer-item");
    expect(item).toHaveAttribute("data-tone", "danger");
    await user.click(item);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("merges Field family props, forwards refs and wires descriptions", () => {
    const fieldRef = createRef<HTMLDivElement>();
    const controlRef = createRef<HTMLInputElement>();
    const fieldsetRef = createRef<HTMLFieldSetElement>();
    render(
      <Fieldset ref={fieldsetRef} className="consumer-fieldset" style={{ marginTop: 8 }}>
        <FieldsetLegend className="consumer-legend">Profile</FieldsetLegend>
        <Field
          ref={fieldRef}
          name="email"
          invalid
          className="consumer-field"
          style={{ gap: 8 }}
          data-consumer="yes"
        >
          <FieldLabel required className="consumer-label">
            Email
          </FieldLabel>
          <FieldControl
            ref={controlRef}
            type="email"
            defaultValue="ada@"
            className="consumer-control"
          />
          <FieldDescription className="consumer-description">
            Work email only.
          </FieldDescription>
          <FieldError match className="consumer-error">
            Enter a valid email address.
          </FieldError>
        </Field>
      </Fieldset>,
    );

    const fieldset = screen.getByRole("group", { name: "Profile" });
    expect(fieldset).toBe(fieldsetRef.current);
    expect(fieldset).toHaveClass("vis-fieldset", "consumer-fieldset");
    expect(fieldset.style.marginTop).toBe("8px");

    const field = fieldset.querySelector(".vis-field");
    expect(field).toBe(fieldRef.current);
    expect(field).toHaveClass("vis-field", "consumer-field");
    expect(field).toHaveAttribute("data-consumer", "yes");

    const label = screen.getByText("Email");
    expect(label).toHaveClass("vis-field__label", "consumer-label");
    expect(label.querySelector(".vis-field__required")).toHaveAttribute("aria-hidden", "true");

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toBe(controlRef.current);
    expect(input).toHaveClass("vis-field__control", "consumer-control");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const description = screen.getByText("Work email only.");
    const error = screen.getByRole("alert");
    const describedBy = input.getAttribute("aria-describedby") ?? "";
    expect(describedBy.split(" ")).toEqual(
      expect.arrayContaining([description.id, error.id]),
    );

    expect(description).toHaveClass("vis-field__description", "consumer-description");
    expect(error).toHaveClass("vis-field__error", "consumer-error");
    expect(error).toHaveTextContent("Enter a valid email address.");
  });
});
