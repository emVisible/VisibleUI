import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import {
  ArcMark,
  AreaChart,
  AreaMark,
  BarChart,
  BarMark,
  CartesianGrid,
  Chart,
  ChartPlot,
  ChartTooltip,
  CustomMark,
  DonutChart,
  Legend,
  LineChart,
  LineMark,
  RadialChart,
  Sparkline,
  XAxis,
  YAxis,
  useScales,
} from "../src/native";
import type { ChartRenderContext } from "../src/shared/context";

const rows = [
  { month: "Jan", desktop: 120, mobile: 80 },
  { month: "Feb", desktop: 160, mobile: 96 },
  { month: "Mar", desktop: 140, mobile: 132 },
];
const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];
const donut = [
  { name: "Desktop", value: 60 },
  { name: "Mobile", value: 30 },
  { name: "Tablet", value: 10 },
];

function skia(root: HTMLElement, kind: string): Element[] {
  return [...root.querySelectorAll(`[data-skia="${kind}"]`)];
}

describe("native basic charts", () => {
  it("renders a line chart in a Skia Canvas with axes, marks, legend and accessibility actions", () => {
    const { container } = render(
      <LineChart
        data={rows}
        xKey="month"
        series={series}
        width={420}
        height={240}
        ariaLabel="Native traffic"
      />
    );
    expect(skia(container, "canvas")).toHaveLength(1);
    expect(skia(container, "polyline")).toHaveLength(0);
    expect(skia(container, "path").length).toBeGreaterThanOrEqual(2);
    expect(skia(container, "text").some((node) => node.textContent === "Jan")).toBe(true);
    expect(within(container).getByText("Desktop")).toBeInTheDocument();
    const plot = screen.getByRole("slider");
    expect(plot).toHaveAttribute("aria-label", expect.stringContaining("Line chart"));
    expect(plot).toHaveAttribute("aria-valuetext", expect.stringContaining("Desktop from 120"));
    // Nothing is focused into a canvas element; the plot wrapper carries semantics.
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(plot).toHaveAttribute("aria-valuetext", "Jan: Desktop 120, Mobile 80");
    expect(container.textContent).toContain("Jan");
    expect(container.querySelector("[data-skia=canvas]")).not.toBeNull();
  });

  it("renders area, horizontal bar and sparkline charts from the same engine", () => {
    const area = render(<AreaChart data={rows} xKey="month" series={series} stacked width={400} height={220} />);
    expect(skia(area.container, "path").length).toBeGreaterThanOrEqual(2);
    area.unmount();

    const bar = render(
      <BarChart
        data={rows}
        xKey="month"
        series={series}
        layout="horizontal"
        width={420}
        height={240}
        yFormat={(value) => `${value} ms`}
      />
    );
    expect(skia(bar.container, "rect").length).toBe(6);
    expect(skia(bar.container, "text").some((node) => node.textContent?.endsWith(" ms"))).toBe(true);
    const plot = screen.getByRole("slider");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(plot).toHaveAttribute("aria-valuetext", "Jan: Desktop 120 ms, Mobile 80 ms");
    bar.unmount();

    const spark = render(<Sparkline values={[1, 4, null, 2, 5]} width={120} height={36} ariaLabel="Spark" />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Spark");
    expect(skia(spark.container, "path").length).toBeGreaterThanOrEqual(2);
    expect(skia(spark.container, "circle").length).toBeGreaterThanOrEqual(1);
  });

  it("renders DonutChart arcs and exposes slice selection through accessibility actions", () => {
    const { container } = render(
      <DonutChart
        data={donut}
        labelKey="name"
        valueKey="value"
        width={260}
        height={240}
        centerLabel="Share"
        mode="dark"
      />
    );
    expect(skia(container, "path").length).toBeGreaterThanOrEqual(3);
    expect(container.textContent).toContain("Share");
    expect(container.textContent).toContain("100");
    const plot = screen.getByRole("slider");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(plot).toHaveAttribute("aria-valuetext", "Desktop: 数值 60 · 60%".replace("数值", "Value"));
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(plot).toHaveAttribute("aria-valuetext", "Mobile: Value 30 · 30%");
  });

  it("renders loading, error and empty states for native charts", () => {
    const { container, rerender } = render(
      <LineChart data={rows} xKey="month" series={series} width={360} loading loadingLabel="Loading data" />
    );
    expect(container.textContent).toContain("Loading data");
    expect(screen.queryByRole("slider")).toBeNull();
    rerender(<LineChart data={rows} xKey="month" series={series} width={360} error="No connection" />);
    expect(container.textContent).toContain("No connection");
    rerender(<BarChart data={[]} xKey="month" series={series} width={360} locale="zh-CN" />);
    expect(container.textContent).toContain("暂无数据");
  });
});

describe("native advanced composition", () => {
  it("collects mark declarations outside Canvas and renders one Skia scene", () => {
    function Probe() {
      const scales = useScales();
      return <span data-testid="probe">{scales.model.valueDomain.join(",")}</span>;
    }
    const { container } = render(
      <Chart data={rows} xKey="month" series={series} width={420} height={240}>
        <ChartPlot>
          <CartesianGrid />
          <XAxis />
          <YAxis />
          <LineMark />
        </ChartPlot>
        <Probe />
        <Legend />
        <ChartTooltip />
      </Chart>
    );
    expect(skia(container, "canvas")).toHaveLength(1);
    expect(skia(container, "path").length).toBeGreaterThanOrEqual(2);
    expect(skia(container, "text").some((node) => node.textContent === "Feb")).toBe(true);
    expect(container.textContent).toContain("Desktop");
    expect(screen.getByTestId("probe")).toBeInTheDocument();
    const plot = screen.getByRole("slider");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.textContent).toContain("Jan");
    expect(container.textContent).toContain("120");
    expect(plot).toHaveAttribute("aria-valuetext", "Jan: Desktop 120, Mobile 80");
  });

  it("supports horizontal stacked BarMark, AreaMark and CustomMark", () => {
    const seen: ChartRenderContext[] = [];
    const custom = (ctx: ChartRenderContext) => {
      seen.push(ctx);
      return { kind: "rect" as const, x: ctx.plot.x, y: ctx.plot.y, width: 10, height: 10, fill: ctx.palette.series[0] };
    };
    const { container, unmount } = render(
      <Chart
        data={rows}
        xKey="month"
        series={series}
        layout="horizontal"
        stacked
        includeZero
        overlay="band"
        width={420}
        height={240}
      >
        <ChartPlot>
          <CartesianGrid />
          <XAxis />
          <YAxis />
          <BarMark />
          <CustomMark render={custom} />
        </ChartPlot>
      </Chart>
    );
    expect(skia(container, "rect").length).toBeGreaterThanOrEqual(7);
    expect(seen.length).toBeGreaterThan(0);
    expect(seen[0].kind).toBe("cartesian");
    unmount();

    const mixed = render(
      <Chart data={rows} xKey="month" series={series} width={420} height={240}>
        <ChartPlot>
          <AreaMark seriesKey="desktop" />
          <LineMark seriesKey="mobile" showPoints={false} />
        </ChartPlot>
      </Chart>
    );
    expect(skia(mixed.container, "path").length).toBeGreaterThanOrEqual(3);
  });

  it("composes a radial chart with ArcMark and tooltip", () => {
    const { container } = render(
      <RadialChart data={donut} labelKey="name" valueKey="value" width={260} height={240}>
        <ChartPlot>
          <ArcMark />
        </ChartPlot>
        <Legend />
        <ChartTooltip />
      </RadialChart>
    );
    expect(skia(container, "path").length).toBe(3);
    const plot = screen.getByRole("slider");
    fireEvent.keyDown(plot, { key: "ArrowLeft" });
    expect(plot).toHaveAttribute("aria-valuetext", "Tablet: Value 10 · 10%");
  });

  it("invokes onPointClick on activate action", () => {
    const onPointClick = vi.fn();
    const { container } = render(
      <Chart data={rows} xKey="month" series={series} width={400} height={220} onPointClick={onPointClick}>
        <ChartPlot>
          <LineMark />
        </ChartPlot>
      </Chart>
    );
    const plot = screen.getByRole("slider");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    fireEvent.keyDown(plot, { key: "Enter" });
    expect(onPointClick).toHaveBeenCalledTimes(1);
    expect(onPointClick.mock.calls[0][0]).toMatchObject({ index: 0, x: "Jan" });
  });
});
