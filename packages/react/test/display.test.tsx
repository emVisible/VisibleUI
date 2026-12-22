import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Alert, Badge, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../src";

describe("Badge", () => {
  it("renders tone, size, dot and icon metadata", () => {
    const { container } = render(
      <Badge tone="success" size="md" dot icon={<span>!</span>}>
        Shipped
      </Badge>
    );
    const badge = screen.getByText("Shipped").closest(".vis-badge") as HTMLElement;
    expect(badge).toHaveAttribute("data-tone", "success");
    expect(badge).toHaveAttribute("data-size", "md");
    expect(container.querySelector(".vis-badge__dot")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".vis-badge__icon")).toHaveAttribute("aria-hidden", "true");
  });

  it("defaults to neutral tone and sm size", () => {
    render(<Badge>Beta</Badge>);
    const badge = screen.getByText("Beta");
    expect(badge).toHaveAttribute("data-tone", "neutral");
    expect(badge).toHaveAttribute("data-size", "sm");
  });
});

describe("Alert", () => {
  it("maps tones to roles and renders title and body", () => {
    const { rerender } = render(
      <Alert tone="info" title="Heads up">
        Tokens rebuild on save.
      </Alert>
    );
    expect(screen.getByRole("status")).toHaveTextContent("Tokens rebuild on save.");
    expect(screen.getByText("Heads up")).toBeInTheDocument();

    rerender(
      <Alert tone="danger" title="Build failed">
        Check the token source.
      </Alert>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Check the token source.");
  });

  it("calls onDismiss from an accessible close button", async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(
      <Alert tone="warning" onDismiss={onDismiss} dismissLabel="Dismiss warning">
        Careful
      </Alert>
    );
    await user.click(screen.getByRole("button", { name: "Dismiss warning" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("can hide the icon and render an action slot", () => {
    const { container } = render(
      <Alert tone="success" icon={null} action={<a href="#retry">Retry</a>}>
        Done
      </Alert>
    );
    expect(container.querySelector(".vis-alert__icon")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Retry" })).toBeInTheDocument();
  });
});

describe("Card", () => {
  it("renders composed header, content and footer with a chosen heading level", () => {
    render(
      <Card padding="lg" data-testid="card">
        <CardHeader>
          <CardTitle as="h2">Token pipeline</CardTitle>
          <CardDescription>One source, four outputs.</CardDescription>
        </CardHeader>
        <CardContent>Edit the DTCG JSON, then run the build.</CardContent>
        <CardFooter>
          <button>Open docs</button>
        </CardFooter>
      </Card>
    );
    const card = screen.getByTestId("card");
    expect(card).toHaveAttribute("data-padding", "lg");
    expect(screen.getByRole("heading", { level: 2, name: "Token pipeline" })).toHaveClass(
      "vis-card__title"
    );
    expect(screen.getByText("One source, four outputs.")).toHaveClass("vis-card__description");
    expect(screen.getByRole("button", { name: "Open docs" })).toBeInTheDocument();
  });

  it("defaults title to h3 and padding to md", () => {
    render(
      <Card data-testid="card">
        <CardTitle>Default title</CardTitle>
      </Card>
    );
    expect(screen.getByTestId("card")).toHaveAttribute("data-padding", "md");
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });
});
