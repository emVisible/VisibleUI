import { useMemo, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent, ReactNode } from "react";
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
  buildSparklineScene,
  buildSparklineSummary,
  buildXAxisScene,
  buildYAxisScene,
  defaultMargins,
  nearestIndexAt,
  polarPoint,
  radialIndexAt,
  toNumericValue,
  xPosition,
  type ChartPointInfo,
  type ChartSummary,
  type Margins,
  type RadialModel,
  type SceneNode,
  type SeriesSpec,
} from "../core";
import { chartStrings, radialTooltipInfo, tooltipInfoFromIndex, tooltipText } from "../shared/labels";
import type { LegendItem, TooltipInfo } from "../shared/labels";
import { ChartStateView, LegendList, LiveRegion, SrData, TooltipPanel } from "./parts";
import { useChartFrame } from "./palette";
import { SceneSurface } from "./SceneSurface";
import type {
  AreaChartProps,
  BarChartProps,
  ChartStateProps,
  DonutChartProps,
  LineChartProps,
  SparklineProps,
} from "./types";

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

function hasError(error: ReactNode): boolean {
  return error !== undefined && error !== null && error !== false;
}

function hasValues(data: readonly Record<string, unknown>[], series: readonly SeriesSpec[]): boolean {
  return series.some((spec) => data.some((datum) => toNumericValue(datum?.[spec.key]) != null));
}

function resolveMargins(
  base: Partial<Margins> | undefined,
  layout: "vertical" | "horizontal",
  xAxis: boolean,
  yAxis: boolean
): Partial<Margins> {
  const defaults = defaultMargins(layout);
  return {
    ...defaults,
    bottom: xAxis ? defaults.bottom : 8,
    left: yAxis ? defaults.left : 8,
    ...base,
  };
}

function stateMessage(state: "loading" | "error" | "empty", props: ChartStatePropsLike): ReactNode {
  const strings = chartStrings(props.locale);
  if (state === "loading") return props.loadingLabel ?? strings.loading;
  if (state === "error") return props.error === true || props.error === "" ? strings.error : props.error;
  return props.empty ?? strings.noData;
}

type ChartStatePropsLike = Pick<
  ChartStateProps,
  "locale" | "loading" | "loadingLabel" | "error" | "empty"
>;

function ChartStateShell({
  className,
  style,
  width,
  kind,
  state,
  message,
  frameRef,
}: {
  className?: string;
  style?: CSSProperties;
  width?: number;
  kind: string;
  state: "loading" | "error" | "empty";
  message: ReactNode;
  frameRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={frameRef}
      className={cx("vis-chart", className)}
      style={style}
      data-chart-kind={kind}
      data-state={state}
    >
      <ChartStateView state={state} message={message} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Cartesian basics: Line / Area / Bar                                        */
/* -------------------------------------------------------------------------- */

type CartesianKind = "line" | "area" | "bar";
type CartesianProps = LineChartProps & AreaChartProps & BarChartProps;

function CartesianBasicChart({ kind, props }: { kind: CartesianKind; props: CartesianProps }) {
  const height = props.height ?? 280;
  const locale = props.locale ?? "en-US";
  const strings = chartStrings(locale);
  const frame = useChartFrame({ width: props.width, height, mode: props.mode });
  const isBar = kind === "bar";
  const isArea = kind === "area";
  const layout = isBar ? props.layout ?? "vertical" : "vertical";
  const stacked = Boolean(isBar || isArea ? props.stacked : false);
  const includeZero = isBar || isArea;
  const xAxis = props.xAxis !== false;
  const yAxis = props.yAxis !== false;
  const downsampling = props.downsampling !== false;

  const hasAnyValue = props.data.length > 0 && props.series.length > 0 && hasValues(props.data, props.series);
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : hasAnyValue
        ? null
        : "empty";

  const margins = useMemo(
    () => resolveMargins(props.margins, layout, xAxis, yAxis),
    [props.margins, layout, xAxis, yAxis]
  );

  const model = useMemo(
    () =>
      buildCartesianModel({
        data: props.data,
        xKey: props.xKey,
        series: props.series,
        width: frame.width,
        height,
        layout,
        xType: props.xType,
        stacked,
        includeZero,
        valueDomain: props.valueDomain,
        margins,
        palette: frame.palette,
        tickCount: props.tickCount,
        band: isBar,
      }),
    [
      props.data,
      props.xKey,
      props.series,
      frame.width,
      height,
      layout,
      props.xType,
      stacked,
      includeZero,
      props.valueDomain,
      margins,
      frame.palette,
      props.tickCount,
      isBar,
    ]
  );

  const baseScene = useMemo(() => {
    if (state) return [] as SceneNode[];
    const palette = frame.palette;
    const decorations: SceneNode[] = [];
    if (props.grid !== false) {
      decorations.push(...buildGridScene(model, palette, { value: true, category: false }));
    }
    const xIsValue = layout === "horizontal";
    if (xAxis) {
      decorations.push(
        ...buildXAxisScene(model, palette, {
          format: xIsValue
            ? props.yFormat
              ? (value) => props.yFormat!(Number(value))
              : undefined
            : props.xFormat,
          locale,
        })
      );
    }
    if (yAxis) {
      decorations.push(
        ...buildYAxisScene(model, palette, {
          format: xIsValue
            ? props.xFormat
            : props.yFormat
              ? (value) => props.yFormat!(Number(value))
              : undefined,
          locale,
        })
      );
    }
    const marks: SceneNode[] = [];
    if (isBar) {
      marks.push(...buildBarMarkScene(model, palette, { groupGap: props.groupGap }));
    } else {
      for (const series of model.series) {
        if (isArea) {
          marks.push(
            ...buildAreaMarkScene(model, palette, {
              seriesKey: series.key,
              fillOpacity: props.fillOpacity,
              strokeWidth: props.strokeWidth,
              downsampling,
            })
          );
        } else {
          marks.push(
            ...buildLineMarkScene(model, palette, {
              seriesKey: series.key,
              strokeWidth: props.strokeWidth,
              showPoints: props.dots ?? "auto",
              downsampling,
            })
          );
        }
      }
    }
    return decorations.concat(
      marks.length > 0 ? [{ kind: "group", key: "marks", clip: model.plot, children: marks }] : []
    );
  }, [
    state,
    model,
    frame.palette,
    props.grid,
    xAxis,
    yAxis,
    layout,
    props.xFormat,
    props.yFormat,
    props.groupGap,
    props.fillOpacity,
    props.strokeWidth,
    props.dots,
    downsampling,
    isBar,
    isArea,
    locale,
  ]);

  const summary = useMemo<ChartSummary>(
    () =>
      buildCartesianSummary(model, {
        kind: kind === "line" ? "Line chart" : kind === "area" ? "Area chart" : "Bar chart",
        xLabel: props.xKey,
        xFormat: props.xFormat,
        valueFormat: props.yFormat,
        locale,
      }),
    [model, kind, props.xKey, props.xFormat, props.yFormat, locale]
  );

  const [active, setActive] = useState<number | null>(null);
  const activeIndex = active != null && active >= 0 && active < model.data.length ? active : null;

  const overlayScene = useMemo(() => {
    if (activeIndex == null || state) return undefined;
    return buildCartesianOverlayScene(model, frame.palette, activeIndex, {
      band: isBar,
      points: !isBar,
    });
  }, [activeIndex, model, frame.palette, isBar, state]);

  const tip = useMemo<TooltipInfo | null>(() => {
    if (activeIndex == null || state) return null;
    return tooltipInfoFromIndex(model, activeIndex, props.xFormat, props.yFormat, locale);
  }, [activeIndex, model, props.xFormat, props.yFormat, locale, state]);

  const tipPosition = useMemo(() => {
    if (activeIndex == null || !tip) return null;
    if (layout === "horizontal" && model.yScale.type === "band") {
      const key = String(model.xValues[activeIndex] ?? "");
      return {
        left: model.plot.x + model.plot.width / 2,
        top: model.yScale.center(key),
        placement: "center" as const,
      };
    }
    const x = xPosition(model, activeIndex);
    const leftSide = x > model.width * 0.62;
    return {
      left: x + (leftSide ? -10 : 10),
      top: model.plot.y + 4,
      placement: (leftSide ? "left" : "right") as "left" | "right",
    };
  }, [activeIndex, tip, layout, model]);

  const legendItems = useMemo<LegendItem[]>(
    () => model.series.map((series) => ({ key: series.key, label: series.label, color: series.color })),
    [model.series]
  );

  const pointInfo = (index: number): ChartPointInfo | null => {
    if (index < 0 || index >= model.data.length) return null;
    return {
      index,
      datum: model.data[index],
      x: model.xValues[index],
      values: model.series.map((series) => ({
        key: series.key,
        label: series.label,
        color: series.color,
        value: model.points[series.key]?.[index]?.value ?? null,
      })),
    };
  };

  const locate = (event: PointerEvent<HTMLDivElement>): { x: number; y: number; index: number | null } => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? model.width / rect.width : 1;
    const scaleY = rect.height > 0 ? model.height / rect.height : 1;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    return { x, y, index: nearestIndexAt(model, x, y) };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const { x, y, index } = locate(event);
    const inside = x >= 0 && x <= model.width && y >= 0 && y <= model.height;
    setActive(inside ? index : null);
  };

  const handlePointerLeave = () => setActive(null);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const { index } = locate(event);
    setActive(index);
  };

  const handleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!props.onPointClick) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? model.width / rect.width : 1;
    const x = (event.clientX - rect.left) * scaleX;
    const index = nearestIndexAt(model, x, 0);
    if (index == null) return;
    const info = pointInfo(index);
    if (info) props.onPointClick(info);
  };

  const moveActive = (next: number | null) => setActive(next);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = model.data.length - 1;
    if (last < 0) return;
    const current = activeIndex;
    let handled = true;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        moveActive(current == null ? 0 : Math.min(last, current + 1));
        break;
      case "ArrowLeft":
      case "ArrowUp":
        moveActive(current == null ? last : Math.max(0, current - 1));
        break;
      case "Home":
        moveActive(0);
        break;
      case "End":
        moveActive(last);
        break;
      case "Escape":
        moveActive(null);
        break;
      case "Enter":
      case " ":
        if (current != null && props.onPointClick) {
          const info = pointInfo(current);
          if (info) props.onPointClick(info);
        }
        break;
      default:
        handled = false;
    }
    if (handled) event.preventDefault();
  };

  if (state) {
    return (
      <ChartStateShell
        className={props.className}
        style={{ width: props.width, ...props.style }}
        kind={kind}
        state={state}
        message={stateMessage(state, props)}
        frameRef={frame.ref}
      />
    );
  }

  const showLegend = props.legend ?? model.series.length > 1;
  const showTooltip = props.tooltip !== false;

  return (
    <div
      ref={frame.ref}
      className={cx("vis-chart", props.className)}
      style={{ width: props.width, ...props.style }}
      role="group"
      aria-label={props.ariaLabel ?? summary.label}
      data-chart-kind={kind}
      data-layout={layout}
      data-chart-mode={frame.mode}
    >
      <div
        className="vis-chart__plot"
        style={{ width: model.width, height }}
        tabIndex={0}
        role="img"
        aria-label={props.description ?? summary.description}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <SceneSurface
          scene={baseScene}
          overlay={overlayScene}
          width={model.width}
          height={height}
          palette={frame.palette}
          fonts={frame.fonts}
          renderer={props.renderer}
        />
        {showTooltip && tip && tipPosition ? (
          <TooltipPanel
            info={tip}
            left={tipPosition.left}
            top={tipPosition.top}
            placement={tipPosition.placement}
          />
        ) : null}
      </div>
      {showLegend ? <LegendList items={legendItems} label={strings.legend} /> : null}
      <SrData summary={summary} description={props.description} caption={strings.tableCaption} />
      <LiveRegion text={showTooltip && tip ? tooltipText(tip) : ""} />
    </div>
  );
}

export function LineChart(props: LineChartProps) {
  return <CartesianBasicChart kind="line" props={props as CartesianProps} />;
}

export function AreaChart(props: AreaChartProps) {
  return <CartesianBasicChart kind="area" props={props as CartesianProps} />;
}

export function BarChart(props: BarChartProps) {
  return <CartesianBasicChart kind="bar" props={props as CartesianProps} />;
}

/* -------------------------------------------------------------------------- */
/* Sparkline                                                                  */
/* -------------------------------------------------------------------------- */

export function Sparkline(props: SparklineProps) {
  const height = props.height ?? 36;
  const locale = props.locale ?? "en-US";
  const strings = chartStrings(locale);
  const frame = useChartFrame({
    width: props.width,
    height,
    mode: props.mode,
    fallbackWidth: 120,
  });
  const values = props.values;
  const hasValue = values.some((value) => typeof value === "number" && Number.isFinite(value));
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : hasValue
        ? null
        : "empty";

  const result = useMemo(
    () =>
      buildSparklineScene(values, frame.palette, {
        width: frame.width,
        height,
        fill: props.fill,
        downsampling: props.downsampling !== false,
      }),
    [values, frame.palette, frame.width, height, props.fill, props.downsampling]
  );
  const summary = useMemo(
    () =>
      buildSparklineSummary(values, {
        title: props.ariaLabel ?? "Sparkline",
        locale,
      }),
    [values, props.ariaLabel, locale]
  );

  if (state) {
    return (
      <ChartStateShell
        className={props.className}
        style={{ width: props.width, ...props.style }}
        kind="sparkline"
        state={state}
        message={stateMessage(state, props)}
        frameRef={frame.ref}
      />
    );
  }

  return (
    <div
      ref={frame.ref}
      className={cx("vis-chart vis-chart--sparkline", props.className)}
      style={{ width: props.width, ...props.style }}
      role="group"
      aria-label={props.ariaLabel ?? summary.label}
      data-chart-kind="sparkline"
      data-chart-mode={frame.mode}
    >
      <SceneSurface
        scene={result.scene}
        width={frame.width}
        height={height}
        palette={frame.palette}
        fonts={frame.fonts}
      />
      <SrData summary={summary} description={props.description} caption={strings.tableCaption} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DonutChart                                                                 */
/* -------------------------------------------------------------------------- */

export function DonutChart(props: DonutChartProps) {
  const height = props.height ?? 260;
  const locale = props.locale ?? "en-US";
  const strings = chartStrings(locale);
  const frame = useChartFrame({ width: props.width, height, mode: props.mode });
  const model = useMemo(
    () =>
      buildRadialModel({
        data: props.data,
        labelKey: props.labelKey,
        valueKey: props.valueKey,
        width: frame.width,
        height,
        palette: frame.palette,
        innerRadiusRatio: props.innerRadiusRatio,
        margins: props.margins,
      }),
    [
      props.data,
      props.labelKey,
      props.valueKey,
      frame.width,
      height,
      frame.palette,
      props.innerRadiusRatio,
      props.margins,
    ]
  );
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : model.items.length > 0 && model.total > 0
        ? null
        : "empty";

  const baseScene = useMemo(() => {
    if (state) return [] as SceneNode[];
    const nodes: SceneNode[] = buildDonutMarkScene(model, { padAngle: props.padAngle });
    if (props.showCenter !== false) {
      nodes.push(
        ...buildDonutCenterScene(model, frame.palette, {
          value: props.centerValue != null ? String(props.centerValue) : undefined,
          label: props.centerLabel != null ? String(props.centerLabel) : undefined,
          locale,
        })
      );
    }
    return nodes;
  }, [state, model, props.padAngle, props.showCenter, props.centerLabel, props.centerValue, frame.palette, locale]);

  const summary = useMemo<ChartSummary>(
    () =>
      buildRadialSummary(model, {
        title: props.ariaLabel,
        locale,
        valueFormat: props.yFormat,
      }),
    [model, props.ariaLabel, locale, props.yFormat]
  );

  const [active, setActive] = useState<number | null>(null);
  const activeIndex = active != null && active >= 0 && active < model.items.length ? active : null;

  const overlayScene = useMemo(() => {
    if (activeIndex == null || state) return undefined;
    return buildRadialOverlayScene(model, frame.palette, activeIndex);
  }, [activeIndex, model, frame.palette, state]);

  const tip = useMemo(
    () =>
      activeIndex == null || state
        ? null
        : radialTooltipInfo(model, activeIndex, locale, strings.valueLabel, props.yFormat),
    [activeIndex, model, locale, strings.valueLabel, props.yFormat, state]
  );

  const tipPosition = useMemo(() => {
    if (activeIndex == null) return null;
    const angle = model.angles[activeIndex];
    if (!angle) return null;
    const mid = (angle.start + angle.end) / 2;
    const radius = (model.innerRadius + model.outerRadius) / 2;
    const point = polarPoint(model.cx, model.cy, radius, mid);
    return {
      left: Math.min(Math.max(point.x, 30), model.width - 30),
      top: Math.min(Math.max(point.y, 30), model.height - 30),
    };
  }, [activeIndex, model]);

  const legendItems = useMemo<LegendItem[]>(
    () => model.items.map((item) => ({ key: `${item.index}-${item.label}`, label: item.label, color: item.color })),
    [model.items]
  );

  const locate = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? model.width / rect.width : 1;
    const scaleY = rect.height > 0 ? model.height / rect.height : 1;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    return { x, y, index: radialIndexAt(model, x, y) };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const { index } = locate(event);
    setActive(index);
  };

  const handleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!props.onPointClick) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? model.width / rect.width : 1;
    const scaleY = rect.height > 0 ? model.height / rect.height : 1;
    const index = radialIndexAt(
      model,
      (event.clientX - rect.left) * scaleX,
      (event.clientY - rect.top) * scaleY
    );
    if (index == null) return;
    const item = model.items[index];
    if (!item) return;
    props.onPointClick({
      index,
      datum: item.datum,
      x: item.label,
      values: [{ key: props.valueKey, label: item.label, color: item.color, value: item.value }],
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = model.items.length - 1;
    if (last < 0) return;
    const current = activeIndex;
    let handled = true;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        setActive(current == null ? 0 : Math.min(last, current + 1));
        break;
      case "ArrowLeft":
      case "ArrowUp":
        setActive(current == null ? last : Math.max(0, current - 1));
        break;
      case "Home":
        setActive(0);
        break;
      case "End":
        setActive(last);
        break;
      case "Escape":
        setActive(null);
        break;
      default:
        handled = false;
    }
    if (handled) event.preventDefault();
  };

  if (state) {
    return (
      <ChartStateShell
        className={props.className}
        style={{ width: props.width, ...props.style }}
        kind="donut"
        state={state}
        message={stateMessage(state, props)}
        frameRef={frame.ref}
      />
    );
  }

  const showLegend = props.legend ?? true;
  const showTooltip = props.tooltip !== false;

  return (
    <div
      ref={frame.ref}
      className={cx("vis-chart vis-chart--donut", props.className)}
      style={{ width: props.width, ...props.style }}
      role="group"
      aria-label={props.ariaLabel ?? summary.label}
      data-chart-kind="donut"
      data-chart-mode={frame.mode}
    >
      <div
        className="vis-chart__plot"
        style={{ width: model.width, height }}
        tabIndex={0}
        role="img"
        aria-label={props.description ?? summary.description}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setActive(null)}
        onPointerDown={handlePointerMove}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <SceneSurface
          scene={baseScene}
          overlay={overlayScene}
          width={model.width}
          height={height}
          palette={frame.palette}
          fonts={frame.fonts}
          renderer={props.renderer}
        />
        {showTooltip && tip && tipPosition ? (
          <TooltipPanel
            info={tip}
            left={tipPosition.left}
            top={tipPosition.top}
            placement="center"
          />
        ) : null}
      </div>
      {showLegend ? <LegendList items={legendItems} label={strings.legend} /> : null}
      <SrData summary={summary} description={props.description} caption={strings.tableCaption} />
      <LiveRegion text={showTooltip && tip ? tooltipText(tip) : ""} />
    </div>
  );
}
