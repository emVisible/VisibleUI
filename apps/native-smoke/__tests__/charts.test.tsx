import { render, screen } from "@testing-library/react-native";
import { NativeThemeProvider } from "@visible-ui/native/theme";
import { BarChart, DonutChart, LineChart } from "@visible-ui/charts/native";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
  { month: "Mar", desktop: 136, mobile: 104 },
  { month: "Apr", desktop: 176, mobile: 128 },
];
const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];
const devices = [
  { device: "Desktop", share: 52 },
  { device: "Mobile", share: 36 },
  { device: "Tablet", share: 12 },
];

describe("native charts with react-native-skia Jest environment", () => {
  it("renders LineChart, BarChart and DonutChart as adjustable accessible summaries", async () => {
    await render(
      <NativeThemeProvider mode="light">
        <LineChart testID="line" data={traffic} xKey="month" series={series} height={220} />
        <BarChart testID="bar" data={traffic} xKey="month" series={series} stacked height={220} />
        <DonutChart testID="donut" data={devices} labelKey="device" valueKey="share" height={220} />
      </NativeThemeProvider>
    );

    expect(screen.getByTestId("line")).toBeTruthy();
    expect(screen.getByTestId("bar")).toBeTruthy();
    expect(screen.getByTestId("donut")).toBeTruthy();

    const charts = screen.getAllByRole("adjustable");
    expect(charts.length).toBeGreaterThanOrEqual(3);
    for (const chart of charts) {
      expect(chart.props.accessibilityLabel).toBeTruthy();
      expect(chart.props.accessibilityValue?.text).toBeTruthy();
    }
    expect(screen.getAllByText("Desktop").length).toBeGreaterThan(0);
  });
});
