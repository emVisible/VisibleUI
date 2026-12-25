import { fireEvent, render, screen } from "@testing-library/react-native";
import App from "../App";

describe("native smoke gallery", () => {
  it("renders the gallery and triggers a toast from Preview", async () => {
    await render(<App />);

    expect(screen.getByText("Native smoke fixture")).toBeTruthy();
    expect(screen.getByText("Enter a valid email address.")).toBeTruthy();
    expect(screen.getByRole("tab", { name: "Overview" })).toBeTruthy();

    await fireEvent.press(screen.getByText("Preview"));
    expect(await screen.findByText("Secondary action pressed")).toBeTruthy();
  });

  it("opens a dialog and closes it with Cancel", async () => {
    await render(<App />);

    await fireEvent.press(screen.getByText("Open dialog"));
    expect(screen.getByText("Rename workspace")).toBeTruthy();

    await fireEvent.press(screen.getByLabelText("Close dialog"));
    expect(screen.queryByText("Rename workspace")).toBeNull();
  });
});
