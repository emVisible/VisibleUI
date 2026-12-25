import { createRef } from "react";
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
  chooseRenderer,
  SVG_PRIMITIVE_BUDGET,
  useNearestPoint,
  useScales,
  type ChartRenderContext,
} from "../src/web";
import { buildGridScene, buildCartesianModel } from "../src/core";
import { paletteFromMode } from "../src/web/palette";
import { arcPath } from "../src/web/geometry";
import { paintSceneToCanvas } from "../src/web/SceneCanvas";

const rows = [
  { month: "Jan", desktop: 120, mobile: 80 },
  { month: "Feb", desktop: 160, mobile: 96 },
  { month: "Mar", desktop: 140, mobile: 132 },
];
const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];
function visibleRects(root: HTMLElement | Document): Element[] {
  return [...root.querySelectorAll("rect")].filter((rect) => !rect.closest("clipPath"));
}

const donutRows = [
  { device: "Desktop", share: 60 },
  { device: "Mobile", share: 30 },
  { device: "Tablet", share: 10 },
];

describe("basic web charts", () => {
  it("LineChart renders axes, marks, legend, sr table and a11y names", () => {
    render(<LineChart data={rows} xKey="month" series={series} width={520} height={260} ariaLabel="Traffic" />);
    const figure = screen.getByRole("group", { name: "Traffic" });
    expect(figure).toHaveAttribute("data-chart-kind", "line");
    expect(figure).toHaveAttribute("data-chart-mode", "light");
    expect(within(figure).getAllByText("Desktop").length).toBeGreaterThanOrEqual(1);
    expect(within(figure).getAllByText("Mobile").length).toBeGreaterThanOrEqual(1);
    expect(figure.querySelectorAll("polyline")).toHaveLength(2);
    expect(figure.querySelectorAll("circle")).toHaveLength(6);
    expect(within(figure).getByRole("table")).toHaveTextContent("Jan");
    expect(within(figure).getByRole("table")).toHaveTextContent("160");
    const plot = figure.querySelector(".vis-chart__plot") as HTMLElement;
    expect(plot).toHaveAttribute("tabindex", "0");
    expect(plot.getAttribute("aria-label")).toContain("Desktop");
  });

  it("supports dark mode palette through the mode prop", () => {
    render(<LineChart data={rows} xKey="month" series={series} width={400} height={220} mode="dark" />);
    const figure = document.querySelector(".vis-chart") as HTMLElement;
    expect(figure).toHaveAttribute("data-chart-mode", "dark");
    const polyline = figure.querySelector("polyline") as SVGElement;
    expect(polyline.getAttribute("stroke")).toBe(paletteFromMode("dark").series[0]);
  });

  it("shows keyboard crosshair, tooltip and live region; hides them on Escape", () => {
    const { container } = render(
      <LineChart data={rows} xKey="month" series={series} width={520} height={260} />
    );
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.querySelector('line[stroke-dasharray="3 3"]')).not.toBeNull();
    const tooltip = container.querySelector(".vis-chart__tooltip") as HTMLElement;
    expect(tooltip).toHaveTextContent("Jan");
    expect(tooltip).toHaveTextContent("120");
    expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent("Jan: Desktop 120, Mobile 80");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("Feb");
    fireEvent.keyDown(plot, { key: "End" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("Mar");
    fireEvent.keyDown(plot, { key: "Escape" });
    expect(container.querySelector(".vis-chart__tooltip")).toBeNull();
    expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent("");
  });

  it("calls onPointClick from pointer and keyboard with point info", () => {
    const onPointClick = vi.fn();
    const { container } = render(
      <LineChart data={rows} xKey="month" series={series} width={520} height={260} onPointClick={onPointClick} />
    );
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "Home" });
    fireEvent.keyDown(plot, { key: "Enter" });
    expect(onPointClick).toHaveBeenCalledTimes(1);
    expect(onPointClick.mock.calls[0][0]).toMatchObject({
      index: 0,
      x: "Jan",
      values: [
        { key: "desktop", label: "Desktop", value: 120 },
        { key: "mobile", label: "Mobile", value: 80 },
      ],
    });
  });

  it("renders AreaChart polygons and BarChart rects", () => {
    const { container, rerender } = render(
      <AreaChart data={rows} xKey="month" series={series} stacked width={520} height={260} />
    );
    expect(container.querySelector('[data-chart-kind="area"]')).not.toBeNull();
    expect(container.querySelectorAll("polygon")).toHaveLength(2);
    expect(container.querySelectorAll("polygon")[0].getAttribute("fill")).toBe(paletteFromMode("light").series[0]);
    rerender(<BarChart data={rows} xKey="month" series={series} width={520} height={260} />);
    const bar = container.querySelector('[data-chart-kind="bar"]') as HTMLElement;
    expect(bar).not.toBeNull();
    expect(visibleRects(container)).toHaveLength(6);
    expect(bar.querySelector(".vis-chart__legend")).not.toBeNull();
  });

  it("supports horizontal bar categories and custom value formatter", () => {
    const { container } = render(
      <BarChart
        data={[
          { region: "APAC", desktop: 120, mobile: 80 },
          { region: "EMEA", desktop: 90, mobile: 140 },
        ]}
        xKey="region"
        series={series}
        layout="horizontal"
        width={520}
        height={240}
        yFormat={(value) => `${value} ms`}
        xFormat={(value) => String(value).toLowerCase()}
      />
    );
    expect(container.querySelector('[data-layout="horizontal"]')).not.toBeNull();
    const labels = [...container.querySelectorAll("svg text")].map((node) => node.textContent);
    expect(labels).toContain("apac");
    expect(labels.some((label) => label?.endsWith(" ms"))).toBe(true);
    const rects = visibleRects(container);
    expect(rects).toHaveLength(4);
    expect(rects.every((rect) => Number(rect.getAttribute("width")) > 0)).toBe(true);
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "ArrowDown" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("apac");
    fireEvent.keyDown(plot, { key: "ArrowDown" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("emea");
  });

  it("shows loading, error and empty states without rendering marks", () => {
    const { container, rerender } = render(
      <LineChart data={rows} xKey="month" series={series} width={400} loading loadingLabel="Fetching" />
    );
    expect(container.querySelector('[data-state="loading"]')).toHaveTextContent("Fetching");
    rerender(<LineChart data={rows} xKey="month" series={series} width={400} error="Boom" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Boom");
    rerender(<LineChart data={[]} xKey="month" series={series} width={400} />);
    expect(container.querySelector('[data-state="empty"]')).toHaveTextContent("No data");
    expect(container.querySelector("svg")).toBeNull();
    rerender(<LineChart data={rows} xKey="month" series={series} width={400} locale="zh-CN" empty="自定义空" loading />);
    expect(container.querySelector(".vis-chart__state")).toHaveTextContent("图表加载中…");
  });

  it("renders Sparkline with a hidden data table and empty state", () => {
    const { container, rerender } = render(<Sparkline values={[1, 4, null, 3, 5]} width={120} height={36} ariaLabel="Trend" />);
    const figure = screen.getByRole("group", { name: "Trend" });
    expect(figure.querySelector("polyline")).not.toBeNull();
    expect(figure.querySelectorAll("polyline")).toHaveLength(2);
    expect(screen.getByRole("table")).toHaveTextContent("4");
    expect(figure.querySelector(".vis-chart__plot")).toBeNull();
    rerender(<Sparkline values={[]} width={120} height={36} locale="zh-CN" />);
    expect(container.querySelector(".vis-chart__state")).toHaveTextContent("暂无数据");
  });
});

describe("DonutChart", () => {
  it("renders arcs, center total, legend and keyboard inspection", () => {
    const { container } = render(
      <DonutChart
        data={donutRows}
        labelKey="device"
        valueKey="share"
        width={280}
        height={260}
        centerLabel="Share"
        locale="en-US"
        ariaLabel="Device mix"
      />
    );
    const figure = screen.getByRole("group", { name: "Device mix" });
    expect(figure).toHaveAttribute("data-chart-kind", "donut");
    expect(figure.querySelectorAll("path").length).toBeGreaterThanOrEqual(3);
    expect(figure).toHaveTextContent("Share");
    expect(within(figure).getAllByRole("listitem")).toHaveLength(3);
    expect(within(figure).getByRole("table")).toHaveTextContent("60%");
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("Desktop");
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("60%");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("Mobile");
  });

  it("shows localized empty state when total is zero", () => {
    const { container } = render(
      <DonutChart
        data={[{ device: "A", share: 0 }]}
        labelKey="device"
        valueKey="share"
        width={240}
        height={240}
        locale="zh-CN"
      />
    );
    expect(container.querySelector('[data-state="empty"]')).toHaveTextContent("暂无数据");
  });
});

describe("advanced composition", () => {
  it("composes grid, axes, LineMark, Legend and ChartTooltip; hooks expose scales and nearest point", () => {
    function Probe() {
      const scales = useScales();
      const nearest = useNearestPoint();
      return (
        <output data-testid="probe" data-domain={scales.model.valueDomain.join(",")}>
          {nearest ? `${nearest.index}:${nearest.x}` : "idle"}
        </output>
      );
    }
    const { container } = render(
      <Chart data={rows} xKey="month" series={series} width={520} height={260} ariaLabel="Advanced traffic">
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
    const figure = screen.getByRole("group", { name: "Advanced traffic" });
    expect(figure.querySelectorAll("polyline")).toHaveLength(2);
    expect(within(figure).getAllByRole("listitem")).toHaveLength(2);
    expect(container.querySelector('[data-chart-mark="grid"]')).not.toBeNull();
    expect(container.querySelector('[data-chart-mark="x-axis"]')).not.toBeNull();
    expect(container.querySelector('[data-chart-mark="y-axis"]')).not.toBeNull();
    expect(screen.getByTestId("probe")).toHaveTextContent("idle");
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(screen.getByTestId("probe")).toHaveTextContent("0:Jan");
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("Desktop");
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("120");
    expect(within(figure).getByRole("table")).toHaveTextContent("Feb");
  });

  it("supports horizontal stacked bars and band overlay", () => {
    const { container } = render(
      <Chart
        data={rows}
        xKey="month"
        series={series}
        layout="horizontal"
        stacked
        includeZero
        overlay="band"
        width={520}
        height={260}
      >
        <ChartPlot>
          <CartesianGrid />
          <XAxis />
          <YAxis />
          <BarMark />
        </ChartPlot>
        <Legend />
      </Chart>
    );
    expect(container.querySelectorAll('[data-chart-mark="bar"] rect')).toHaveLength(6);
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.querySelector('[data-chart-mark="bar"]')).not.toBeNull();
    expect(plot.querySelectorAll("rect").length).toBeGreaterThanOrEqual(7);
  });

  it("renders custom marks that emit cross-platform Scene primitives", () => {
    const seen: ChartRenderContext[] = [];
    const renderCustom = (ctx: ChartRenderContext) => {
      seen.push(ctx);
      return [
        {
          kind: "rect" as const,
          key: "band",
          x: ctx.plot.x,
          y: ctx.plot.y,
          width: 12,
          height: 12,
          fill: ctx.palette.series[0],
        },
      ];
    };
    const { container } = render(
      <Chart data={rows} xKey="month" series={series} width={420} height={220}>
        <ChartPlot>
          <CustomMark render={renderCustom} />
        </ChartPlot>
      </Chart>
    );
    expect(seen.length).toBeGreaterThan(0);
    expect(seen[0].kind).toBe("cartesian");
    const custom = container.querySelector('rect[key="band"], rect');
    expect(custom).not.toBeNull();
  });

  it("composes a donut with RadialChart, ArcMark, Legend and ChartTooltip", () => {
    const { container } = render(
      <RadialChart data={donutRows} labelKey="device" valueKey="share" width={260} height={260}>
        <ChartPlot>
          <ArcMark />
        </ChartPlot>
        <Legend />
        <ChartTooltip />
      </RadialChart>
    );
    expect(container.querySelector('[data-chart-mark="arc"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-chart-mark="arc"] path')).toHaveLength(3);
    const plot = container.querySelector(".vis-chart__plot") as HTMLElement;
    fireEvent.keyDown(plot, { key: "End" });
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("Tablet");
    expect(container.querySelector(".vis-chart__tooltip")).toHaveTextContent("10%");
  });

  it("supports AreaMark and mixed marks", () => {
    const { container } = render(
      <Chart data={rows} xKey="month" series={series} width={420} height={220}>
        <ChartPlot>
          <AreaMark seriesKey="desktop" />
          <LineMark seriesKey="mobile" showPoints={false} />
        </ChartPlot>
      </Chart>
    );
    expect(container.querySelectorAll('[data-chart-mark="area"] polygon')).toHaveLength(1);
    expect(container.querySelectorAll('[data-chart-mark="line"] polyline')).toHaveLength(1);
  });
});

describe("renderer choice, geometry and canvas painter", () => {
  it("chooses SVG under the primitive budget and Canvas above it", () => {
    const model = buildCartesianModel({
      data: rows,
      xKey: "month",
      series,
      width: 500,
      height: 220,
      palette: paletteFromMode("light"),
    });
    const grid = buildGridScene(model, paletteFromMode("light"));
    expect(chooseRenderer(grid)).toBe("svg");
    expect(chooseRenderer(grid, "canvas")).toBe("canvas");
    expect(chooseRenderer(grid, "svg")).toBe("svg");
    const dense = Array.from({ length: SVG_PRIMITIVE_BUDGET + 10 }, (_, i) => ({
      kind: "circle" as const,
      cx: i,
      cy: i,
      r: 1,
      fill: "#000",
    }));
    expect(chooseRenderer(dense)).toBe("canvas");
  });

  it("builds arc paths for sectors and full rings", () => {
    const sector = arcPath(100, 100, 40, 80, 0, 90);
    expect(sector.startsWith("M ")).toBe(true);
    expect(sector.endsWith("Z")).toBe(true);
    expect((sector.match(/ A /g) ?? []).length).toBe(2);
    const ring = arcPath(100, 100, 40, 80, 0, 360);
    expect((ring.match(/ A /g) ?? []).length).toBe(8);
    expect(arcPath(100, 100, 40, 80, 10, 10)).toBe("");
  });

  it("paints every scene primitive without throwing and maps text anchors", () => {
    const calls: string[] = [];
    const ctx = {
      globalAlpha: 1,
      fillStyle: "",
      strokeStyle: "",
      lineWidth: 1,
      lineJoin: "miter" as CanvasLineJoin,
      lineCap: "butt" as CanvasLineCap,
      font: "",
      textAlign: "start" as CanvasTextAlign,
      textBaseline: "alphabetic" as CanvasTextBaseline,
      save: () => calls.push("save"),
      restore: () => calls.push("restore"),
      beginPath: () => calls.push("beginPath"),
      closePath: () => calls.push("closePath"),
      moveTo: () => calls.push("moveTo"),
      lineTo: () => calls.push("lineTo"),
      arc: () => calls.push("arc"),
      rect: () => calls.push("rect"),
      clip: () => calls.push("clip"),
      fill: () => calls.push("fill"),
      stroke: () => calls.push("stroke"),
      fillRect: () => calls.push("fillRect"),
      strokeRect: () => calls.push("strokeRect"),
      setLineDash: () => calls.push("setLineDash"),
      fillText: (text: string) => calls.push(`text:${text}`),
      clearRect: () => calls.push("clearRect"),
    } as unknown as CanvasRenderingContext2D;
    const scene = [
      {
        kind: "group" as const,
        clip: { x: 0, y: 0, width: 100, height: 100 },
        opacity: 0.5,
        children: [
          { kind: "rect" as const, x: 0, y: 0, width: 10, height: 10, fill: "#111", stroke: "#222" },
          { kind: "line" as const, x1: 0, y1: 0, x2: 10, y2: 10, stroke: "#333", dash: [2, 2] },
          { kind: "polyline" as const, points: [{ x: 0, y: 0 }, { x: 5, y: 5 }], stroke: "#444" },
          {
            kind: "polygon" as const,
            points: [{ x: 0, y: 0 }, { x: 5, y: 5 }, { x: 0, y: 5 }],
            fill: "#555",
          },
          {
            kind: "arc" as const,
            cx: 50,
            cy: 50,
            innerRadius: 10,
            outerRadius: 20,
            startAngle: 0,
            endAngle: 120,
            fill: "#666",
            stroke: "#777",
          },
          { kind: "circle" as const, cx: 5, cy: 5, r: 2, fill: "#888" },
          {
            kind: "text" as const,
            x: 5,
            y: 5,
            text: "Hello",
            fill: "#999",
            font: "mono" as const,
            anchor: "middle" as const,
            baseline: "middle" as const,
          },
        ],
      },
    ];
    const fonts = { sans: "Sans", serif: "Serif", mono: "Mono" };
    paintSceneToCanvas(ctx, scene, 120, 80, { fonts });
    expect(calls).toContain("clearRect");
    expect(calls).toContain("clip");
    expect(calls).toContain("setLineDash");
    expect(calls).toContain("text:Hello");
    expect(ctx.textAlign).toBe("center");
    expect(ctx.textBaseline).toBe("middle");
    expect(ctx.font).toBe("400 11px Mono");
  });
});
