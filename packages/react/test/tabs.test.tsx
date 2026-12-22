import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src";

function Demo() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Spec sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tokens">Tokens</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Disabled
        </TabsTrigger>
        <TabsTrigger value="a11y">Accessibility</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Overview panel</TabsContent>
      <TabsContent value="tokens">Tokens panel</TabsContent>
      <TabsContent value="disabled">Disabled panel</TabsContent>
      <TabsContent value="a11y">Accessibility panel</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("renders the default tab and only its panel", () => {
    render(<Demo />);
    const overview = screen.getByRole("tab", { name: "Overview" });
    expect(overview).toHaveAttribute("aria-selected", "true");
    expect(overview).toHaveAttribute("aria-controls");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Overview panel");
    expect(screen.queryByText("Tokens panel")).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Disabled" })).toHaveAttribute("aria-disabled", "true");
  });

  it("switches tabs on click", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole("tab", { name: "Tokens" }));
    expect(screen.getByRole("tab", { name: "Tokens" })).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(screen.getAllByRole("tabpanel")).toHaveLength(1));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Tokens panel");
  });

  it("supports arrow keys, Home and End with automatic activation", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    const tabs = screen.getAllByRole("tab");
    tabs[0].focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Tokens" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Tokens" })).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(screen.getAllByRole("tabpanel")).toHaveLength(1));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Tokens panel");

    await user.keyboard("{ArrowRight}");
    const disabledTab = screen.getByRole("tab", { name: "Disabled" });
    expect(disabledTab).toHaveFocus();
    expect(disabledTab).toHaveAttribute("aria-disabled", "true");
    expect(disabledTab).not.toHaveAttribute("aria-selected", "true");

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Accessibility" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Accessibility" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await waitFor(() =>
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Accessibility panel")
    );

    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Accessibility" })).toHaveFocus();
  });
});
