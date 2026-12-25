import { describe, expect, it } from "vitest";
import {
  buildAreaMarkScene,
  buildBarMarkScene,
  buildCartesianModel,
  buildCartesianOverlayScene,
  buildCartesianSummary,
  buildDonutCenterScene,
  buildDonutMarkScene,
  buildGridScene,
  buildLineMarkScene,
  buildRadialModel,
  buildRadialOverlayScene,
  buildRadialSummary,
  buildSceneStats,
  buildSparklineScene,
  buildSparklineSummary,
  buildXAxisScene,
  buildYAxisScene,
  createBandScale,
  createLinearScale,
  createTimeScale,
  downsampleLTTB,
  downsampleMinMax,
  nearestIndexAt,
  niceDomain,
  niceStep,
  polarPoint,
  radialIndexAt,
  resolveSeries,
  type ChartPalette,
  type SceneNode,
  type ScenePoint,
} from "../src/core";

const palette: ChartPalette = {
  series: ["#696179", "#476341", "#6E4F28"],
  grid: "#DCD9D2",
  axis: "#878178",
  label: "#5C5852",
  labelMuted: "#6B665D",
  crosshair: "#5C5852",
  selection: "#E9E6F1",
  tooltipBg: "#FFFFFF",
  tooltipBorder: "#878178",
  tooltipText: "#1A1917",
  tooltipTextMuted: "#5C5852",
  background: "#F7F6F4",
};

const rows = [
  { month: "Jan", desktop: 120, mobile: 80 },
  { month: "Feb", desktop: 160, mobile: 96 },
  { month: "Mar", desktop: 140, mobile: 132 },
];

const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];

function makeModel(overrides: Record<string, unknown> = {}) {
  return buildCartesianModel({
    data: rows,
    xKey: "month",
    series,
    width: 640,
    height: 280,
    palette,
    ...overrides,
  });
}

function nodesOf(nodes: SceneNode[], kind: SceneNode["kind"]) {
  return nodes.filter((node) => node.kind === kind);
}

describe("scales", () => {
  it("computes clean 1/2/5 steps and nice domains", () => {
    expect(niceStep(100, 5)).toBe(20);
    expect(niceDomain(112, 198, 5)).toEqual([100, 200]);
    expect(niceDomain(0, 0, 5)).toEqual([0, 1]);
    expect(niceDomain(5, 5, 5)[0]).toBeLessThan(5);
    expect(niceDomain(5, 5, 5)[1]).toBeGreaterThan(5);
  });

  it("linear scale maps and inverts", () => {
    const scale = createLinearScale([0, 100], [40, 600]);
    expect(scale.scale(0)).toBe(40);
    expect(scale.scale(50)).toBe(320);
    expect(scale.scale(100)).toBe(600);
    expect(scale.invert(scale.scale(37))).toBeCloseTo(37);
    expect(scale.ticks(5)).toEqual([0, 20, 40, 60, 80, 100]);
  });

  it("time scale produces aligned ticks and scales timestamps", () => {
    const start = Date.UTC(2026, 0, 1);
    const end = Date.UTC(2026, 0, 6);
    const scale = createTimeScale([start, end], [0, 100]);
    const ticks = scale.ticks(5);
    expect(ticks.length).toBeGreaterThan(2);
    expect(ticks[0]).toBeGreaterThanOrEqual(start);
    expect(ticks[ticks.length - 1]).toBeLessThanOrEqual(end);
    expect(scale.scale(start)).toBe(0);
    expect(scale.scale(end)).toBe(100);
    expect(scale.type).toBe("time");
  });

  it("band scale lays out bands with padding", () => {
    const scale = createBandScale(["a", "b", "c"], [0, 300], {
      paddingInner: 0.2,
      paddingOuter: 0.1,
    });
    expect(scale.type).toBe("band");
    expect(scale.step * 3).toBeCloseTo(300);
    expect(scale.bandwidth).toBeLessThan(scale.step);
    expect(scale.scale("a")).toBeLessThan(scale.scale("b"));
    expect(scale.center("b")).toBe(scale.scale("b") + scale.bandwidth / 2);
    expect(scale.scale("missing")).toBe(scale.scale("a"));
  });
});

describe("downsampling", () => {
  const points = Array.from({ length: 1000 }, (_, i) => ({
    x: i,
    y: Math.sin(i / 10) * 10 + (i === 500 ? 80 : 0),
    index: i,
  }));

  it("LTTB preserves endpoints and bounds output size", () => {
    const sampled = downsampleLTTB(points, 80);
    expect(sampled.length).toBe(80);
    expect(sampled[0].index).toBe(0);
    expect(sampled[sampled.length - 1].index).toBe(999);
    // The spike around index 500 should survive.
    expect(sampled.some((p) => p.y > 50)).toBe(true);
  });

  it("LTTB returns input when threshold is generous", () => {
    expect(downsampleLTTB(points.slice(0, 10), 50)).toHaveLength(10);
    expect(downsampleLTTB(points, 2).map((p) => p.index)).toEqual([0, 999]);
  });

  it("min/max keeps extrema", () => {
    const sampled = downsampleMinMax(points, 50);
    expect(sampled.length).toBeLessThanOrEqual(102);
    expect(sampled.some((p) => p.y > 50)).toBe(true);
    expect(sampled[0].index).toBe(0);
    expect(sampled[sampled.length - 1].index).toBe(999);
  });
});

describe("cartesian model", () => {
  it("resolves series labels and palette colors deterministically", () => {
    const resolved = resolveSeries([...series, { key: "desktop", label: "dup" }, { key: "extra" }], palette);
    expect(resolved.map((s) => s.key)).toEqual(["desktop", "mobile", "extra"]);
    expect(resolved.map((s) => s.color)).toEqual(palette.series);
    expect(resolved[2].label).toBe("extra");
  });

  it("builds a vertical band model with plot geometry and nice value domain", () => {
    const model = makeModel({ includeZero: true });
    expect(model.xType).toBe("band");
    expect(model.xScale.type).toBe("band");
    expect(model.yScale.type).toBe("linear");
    expect(model.plot).toEqual({ x: 44, y: 12, width: 580, height: 238 });
    expect(model.valueDomain[0]).toBe(0);
    expect(model.valueDomain[1]).toBeGreaterThanOrEqual(160);
    expect(model.points.desktop.map((p) => p.value)).toEqual([120, 160, 140]);
    expect(model.points.mobile[1].value).toBe(96);
    const x = model.xScale.type === "band" ? model.xScale.center("Feb") : NaN;
    expect(x).toBeGreaterThan(model.plot.x);
    expect(x).toBeLessThan(model.plot.x + model.plot.width);
    const yScale = model.yScale;
    expect(yScale.type).toBe("linear");
    if (yScale.type === "band") throw new Error("expected linear y scale");
    const y = yScale.scale(160);
    expect(y).toBeLessThan(yScale.scale(0));
  });

  it("supports continuous x for line charts", () => {
    const data = [1, 2, 3, 4].map((x) => ({ x, y: x * x }));
    const model = buildCartesianModel({
      data,
      xKey: "x",
      series: [{ key: "y" }],
      width: 500,
      height: 200,
      palette,
    });
    expect(model.xType).toBe("linear");
    expect(model.xScale.type).toBe("linear");
    expect(xNodeTicks(model)).toEqual(["1", "1.5", "2", "2.5", "3", "3.5", "4"]);
  });

  it("supports time x", () => {
    const data = [
      { date: new Date("2026-01-01T00:00:00Z"), value: 4 },
      { date: new Date("2026-01-03T00:00:00Z"), value: 10 },
    ];
    const model = buildCartesianModel({
      data,
      xKey: "date",
      series: [{ key: "value" }],
      width: 500,
      height: 200,
      palette,
      xType: "auto",
    });
    expect(model.xType).toBe("time");
    expect(model.xScale.type).toBe("time");
  });

  it("stacks positive and negative values separately", () => {
    const data = [
      { x: "A", a: 10, b: -4 },
      { x: "B", a: -3, b: -5 },
    ];
    const model = buildCartesianModel({
      data,
      xKey: "x",
      series: [{ key: "a" }, { key: "b" }],
      width: 400,
      height: 200,
      palette,
      stacked: true,
      includeZero: true,
    });
    expect(model.stacked).toBe(true);
    expect(model.stacks?.a[0]).toEqual([0, 10]);
    expect(model.stacks?.b[0]).toEqual([-4, 0]);
    expect(model.stacks?.a[1]).toEqual([-3, 0]);
    expect(model.stacks?.b[1]).toEqual([-8, -3]);
    expect(model.valueDomain[0]).toBeLessThanOrEqual(-8);
    expect(model.valueDomain[1]).toBeGreaterThanOrEqual(10);
  });

  it("supports horizontal bar models with category y band", () => {
    const model = makeModel({ layout: "horizontal", includeZero: true });
    expect(model.layout).toBe("horizontal");
    expect(model.xType).toBe("band");
    expect(model.yScale.type).toBe("band");
    expect(model.xScale.type).toBe("linear");
    expect(model.valueDomain[0]).toBe(0);
    expect(model.plot.x).toBe(72);
  });
});

function xNodeTicks(model: ReturnType<typeof makeModel>) {
  const nodes = buildXAxisScene(model, palette);
  return nodes
    .filter((n): n is Extract<SceneNode, { kind: "text" }> => n.kind === "text")
    .map((n) => n.text);
}

describe("scene builders", () => {
  it("grid draws horizontal value hairlines by default", () => {
    const model = makeModel({ includeZero: true });
    const nodes = buildGridScene(model, palette);
    expect(nodes.length).toBeGreaterThan(2);
    expect(nodes.every((n) => n.kind === "line" && n.stroke === palette.grid)).toBe(true);
    const first = nodes[0] as Extract<SceneNode, { kind: "line" }>;
    expect(first.x1).toBe(model.plot.x);
    expect(first.x2).toBe(model.plot.x + model.plot.width);
  });

  it("axes draw baselines, tick marks and formatted labels", () => {
    const model = makeModel({ includeZero: true });
    const xNodes = buildXAxisScene(model, palette);
    const xLabels = xNodes.filter((n): n is Extract<SceneNode, { kind: "text" }> => n.kind === "text");
    expect(xLabels.map((l) => l.text)).toEqual(["Jan", "Feb", "Mar"]);
    expect(xLabels.every((l) => l.font === "mono" && l.fontSize === 11)).toBe(true);

    const yNodes = buildYAxisScene(model, palette, { format: (v) => `$${v}` });
    const yLabels = yNodes.filter((n): n is Extract<SceneNode, { kind: "text" }> => n.kind === "text");
    expect(yLabels.length).toBeGreaterThan(2);
    expect(yLabels.every((l) => l.text.startsWith("$") && l.anchor === "end")).toBe(true);

    const thinned = buildXAxisScene(model, palette, { tickCount: 2 });
    const thinnedLabels = thinned.filter((n) => n.kind === "text");
    expect(thinnedLabels.length).toBeLessThan(xLabels.length);
  });

  it("line mark emits polylines, optional dots and gap splits", () => {
    const model = makeModel();
    const line = buildLineMarkScene(model, palette, { seriesKey: "desktop", showPoints: "auto" });
    expect(nodesOf(line, "polyline")).toHaveLength(1);
    expect(nodesOf(line, "circle")).toHaveLength(3);
    const plain = buildLineMarkScene(model, palette, { seriesKey: "desktop", showPoints: false });
    expect(nodesOf(plain, "circle")).toHaveLength(0);

    const gapped = buildCartesianModel({
      data: [
        { x: "A", y: 1 },
        { x: "B", y: 2 },
        { x: "C", y: null },
        { x: "D", y: 3 },
        { x: "E", y: 4 },
      ],
      xKey: "x",
      series: [{ key: "y" }],
      width: 400,
      height: 200,
      palette,
    });
    const split = buildLineMarkScene(gapped, palette, { seriesKey: "y", showPoints: false });
    expect(nodesOf(split, "polyline")).toHaveLength(2);
  });

  it("line mark downsamples dense data and keeps visual bounds", () => {
    const dense = Array.from({ length: 5000 }, (_, i) => ({ x: i, y: (i % 40) - 20 }));
    const model = buildCartesianModel({
      data: dense,
      xKey: "x",
      series: [{ key: "y" }],
      width: 600,
      height: 200,
      palette,
    });
    const full = buildLineMarkScene(model, palette, { seriesKey: "y", downsampling: false });
    const sampled = buildLineMarkScene(model, palette, { seriesKey: "y" });
    const fullPoints = (nodesOf(full, "polyline")[0] as Extract<SceneNode, { kind: "polyline" }>).points;
    const sampledPoints = (nodesOf(sampled, "polyline")[0] as Extract<SceneNode, { kind: "polyline" }>).points;
    expect(fullPoints.length).toBe(5000);
    expect(sampledPoints.length).toBeLessThan(1500);
    expect(sampledPoints.length).toBeGreaterThan(100);
    const stats = buildSceneStats(sampled);
    expect(stats.nodes).toBe(1);
    expect(stats.points).toBe(sampledPoints.length);
  });

  it("area mark draws filled polygon plus top line and respects gaps", () => {
    const model = makeModel({ includeZero: true });
    const nodes = buildAreaMarkScene(model, palette, { seriesKey: "desktop" });
    const polygons = nodesOf(nodes, "polygon");
    expect(polygons).toHaveLength(1);
    expect(nodesOf(nodes, "polyline")).toHaveLength(1);
    const polygon = polygons[0] as Extract<SceneNode, { kind: "polygon" }>;
    expect(polygon.points).toHaveLength(6);
    expect(polygon.fill).toBe(palette.series[0]);

    const stacked = makeModel({ includeZero: true, stacked: true });
    const stackedNodes = buildAreaMarkScene(stacked, palette, { seriesKey: "mobile" });
    expect(nodesOf(stackedNodes, "polygon")).toHaveLength(1);
  });

  it("bar mark renders grouped and stacked bars with correct counts", () => {
    const model = makeModel({ includeZero: true });
    const grouped = buildBarMarkScene(model, palette);
    expect(nodesOf(grouped, "rect")).toHaveLength(6);
    const heights = nodesOf(grouped, "rect").map((r) => (r as Extract<SceneNode, { kind: "rect" }>).height);
    expect(heights.every((h) => h > 0)).toBe(true);

    const stacked = makeModel({ includeZero: true, stacked: true });
    const stackedBars = buildBarMarkScene(stacked, palette);
    expect(nodesOf(stackedBars, "rect")).toHaveLength(6);
    const rects = nodesOf(stackedBars, "rect") as Array<Extract<SceneNode, { kind: "rect" }>>;
    const stackedY = stacked.yScale;
    if (stackedY.type === "band") throw new Error("expected linear y scale");
    const janTotal =
      Math.abs(stackedY.scale(0) - stackedY.scale(200)) +
      Math.abs(stackedY.scale(0) - stackedY.scale(200));
    expect(rects[0].height + rects[1].height).toBeGreaterThan(0);
    expect(rects[0].height + rects[1].height).toBeCloseTo(
      Math.abs(stackedY.scale(0) - stackedY.scale(200))
    );
    expect(janTotal).toBeGreaterThan(0);

    const horizontal = buildBarMarkScene(makeModel({ layout: "horizontal", includeZero: true }), palette);
    expect(nodesOf(horizontal, "rect")).toHaveLength(6);
    const hRects = nodesOf(horizontal, "rect") as Array<Extract<SceneNode, { kind: "rect" }>>;
    expect(hRects.every((r) => r.width > 0 && r.height > 0)).toBe(true);
  });

  it("negative bars extend below baseline", () => {
    const data = [
      { x: "A", y: 10 },
      { x: "B", y: -8 },
    ];
    const model = buildCartesianModel({
      data,
      xKey: "x",
      series: [{ key: "y" }],
      width: 400,
      height: 200,
      palette,
      includeZero: true,
    });
    const rects = buildBarMarkScene(model, palette) as Array<Extract<SceneNode, { kind: "rect" }>>;
    expect(rects).toHaveLength(2);
    const zeroY = model.yScale.type === "band" ? 0 : model.yScale.scale(0);
    expect(rects[0].y).toBeLessThan(zeroY);
    expect(rects[1].y).toBeCloseTo(zeroY);
    expect(rects[1].y + rects[1].height).toBeGreaterThan(zeroY);
  });

  it("overlay crosshair marks active points or bands", () => {
    const model = makeModel();
    expect(buildCartesianOverlayScene(model, palette, null)).toEqual([]);
    const lineOverlay = buildCartesianOverlayScene(model, palette, 1);
    expect(nodesOf(lineOverlay, "line")).toHaveLength(1);
    expect(nodesOf(lineOverlay, "circle")).toHaveLength(2);
    const barOverlay = buildCartesianOverlayScene(model, palette, 1, { band: true, points: false });
    expect(nodesOf(barOverlay, "rect")).toHaveLength(1);
    expect(nodesOf(barOverlay, "line")).toHaveLength(1);

    const horizontal = makeModel({ layout: "horizontal" });
    const hOverlay = buildCartesianOverlayScene(horizontal, palette, 1, { points: false });
    expect(nodesOf(hOverlay, "line")).toHaveLength(1);
    expect(nodesOf(hOverlay, "rect")).toHaveLength(1);
  });

  it("nearestIndexAt resolves columns, rows and continuous x", () => {
    const model = makeModel();
    if (model.xScale.type !== "band") throw new Error("expected band");
    const feb = model.xScale.center("Feb");
    expect(nearestIndexAt(model, feb, model.plot.y + 10)).toBe(1);
    expect(nearestIndexAt(model, model.xScale.center("Mar"), 0)).toBe(2);
    const horizontal = makeModel({ layout: "horizontal" });
    if (horizontal.yScale.type !== "band") throw new Error("expected band");
    expect(nearestIndexAt(horizontal, 0, horizontal.yScale.center("Feb"))).toBe(1);
  });

  it("summaries expose labels, descriptions and data table rows", () => {
    const model = makeModel({ includeZero: true });
    const summary = buildCartesianSummary(model, {
      kind: "Bar chart",
      title: "Traffic by month",
      xLabel: "Month",
      locale: "en-US",
    });
    expect(summary.label).toContain("Traffic by month");
    expect(summary.description).toContain("Desktop from 120 to 160");
    expect(summary.columns).toEqual(["Month", "Desktop", "Mobile"]);
    expect(summary.rows[0]).toEqual(["Jan", "120", "80"]);

    const spark = buildSparklineSummary([1, null, 4, 2]);
    expect(spark.description).toContain("minimum 1");
    expect(spark.rows).toHaveLength(4);
    expect(spark.rows[1][1]).toBe("—");
  });

  it("sparkline builds a compact scene with gap handling", () => {
    const spark = buildSparklineScene([1, 3, null, 2, 5], palette, { width: 120, height: 32 });
    expect(spark.min).toBe(1);
    expect(spark.max).toBe(5);
    expect(spark.latest).toBe(5);
    expect(nodesOf(spark.scene, "polyline")).toHaveLength(2);
    expect(nodesOf(spark.scene, "circle")).toHaveLength(1);
    expect(buildSparklineScene([], palette, { width: 100, height: 30 }).scene).toEqual([]);
    const filled = buildSparklineScene([1, 2, 3], palette, { width: 100, height: 30, fill: true });
    expect(nodesOf(filled.scene, "polygon")).toHaveLength(1);
  });
});

describe("radial donut", () => {
  const items = [
    { name: "Desktop", value: 60 },
    { name: "Mobile", value: 30 },
    { name: "Tablet", value: 10 },
  ];

  function makeRadial(overrides: Record<string, unknown> = {}) {
    return buildRadialModel({
      data: items,
      labelKey: "name",
      valueKey: "value",
      width: 260,
      height: 260,
      palette,
      ...overrides,
    });
  }

  it("assigns proportional angles, colors and total", () => {
    const model = makeRadial();
    expect(model.total).toBe(100);
    expect(model.items.map((item) => item.color)).toEqual(palette.series);
    expect(model.angles[0].start).toBe(0);
    expect(model.angles[0].end).toBeCloseTo(216);
    expect(model.angles[1].end).toBeCloseTo(324);
    expect(model.angles[2].end).toBeCloseTo(360);
    expect(model.innerRadius).toBeGreaterThan(0);
    expect(model.outerRadius).toBeLessThanOrEqual(122);
  });

  it("builds arcs with pad angle, center text and active overlay", () => {
    const model = makeRadial();
    const arcs = buildDonutMarkScene(model, { padAngle: 2 });
    expect(arcs).toHaveLength(3);
    const first = arcs[0] as Extract<SceneNode, { kind: "arc" }>;
    expect(first.kind).toBe("arc");
    expect(first.startAngle).toBeGreaterThan(0);
    expect(first.endAngle).toBeLessThan(216);
    expect(first.innerRadius).toBe(model.innerRadius);

    const center = buildDonutCenterScene(model, palette, { label: "Total" });
    const texts = center.filter((n): n is Extract<SceneNode, { kind: "text" }> => n.kind === "text");
    expect(texts.map((t) => t.text)).toEqual(["100", "Total"]);

    const overlay = buildRadialOverlayScene(model, palette, 1);
    expect(overlay).toHaveLength(1);
    expect((overlay[0] as Extract<SceneNode, { kind: "arc" }>).stroke).toBe(palette.crosshair);
    expect(buildRadialOverlayScene(model, palette, null)).toEqual([]);
  });

  it("skips zero-value slices and handles an empty total", () => {
    const zero = makeRadial({
      data: [
        { name: "A", value: 0 },
        { name: "B", value: 5 },
      ],
    });
    expect(buildDonutMarkScene(zero)).toHaveLength(1);
    const empty = makeRadial({ data: [{ name: "A", value: 0 }] });
    expect(empty.total).toBe(0);
    expect(buildDonutMarkScene(empty)).toEqual([]);
    expect(empty.angles[0]).toEqual({ start: 0, end: 0 });
  });

  it("hit tests slices by angle and radius", () => {
    const model = makeRadial();
    const radius = (model.innerRadius + model.outerRadius) / 2;
    const top = polarPoint(model.cx, model.cy, radius, 10);
    expect(radialIndexAt(model, top.x, top.y)).toBe(0);
    const right = polarPoint(model.cx, model.cy, radius, 240);
    expect(radialIndexAt(model, right.x, right.y)).toBe(1);
    expect(radialIndexAt(model, model.cx, model.cy)).toBeNull();
    expect(radialIndexAt(model, model.cx + model.outerRadius + 20, model.cy)).toBeNull();
  });

  it("summarizes slices with shares", () => {
    const summary = buildRadialSummary(makeRadial(), { title: "Device mix" });
    expect(summary.label).toContain("Device mix: 3 slices, total 100");
    expect(summary.columns).toEqual(["Slice", "Value", "Share"]);
    expect(summary.rows[0]).toEqual(["Desktop", "60", "60%"]);
    expect(summary.description).toContain("Mobile 30 (30%)");
  });
});
