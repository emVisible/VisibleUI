import { useId, useMemo, useState } from "react";
import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent,
  ReactNode,
} from "react";
import {
  buildAreaMarkScene,
  buildBarMarkScene,
  buildCartesianModel,
  buildCartesianOverlayScene,
  buildCartesianSummary,
  buildDonutMarkScene,
  buildGridScene,
  buildLineMarkScene,
  buildRadialModel,
  buildRadialOverlayScene,
  buildRadialSummary,
  buildXAxisScene,
  buildYAxisScene,
  defaultMargins,
  isInsidePlot,
  nearestIndexAt,
  polarPoint,
  radialIndexAt,
  xPosition,
  type ChartSummary,
  type SceneNode,
} from "../core";
import type { ChartFonts, ChartMode, ChartPalette, Datum, SeriesSpec, ValueFormatter } from "../core/types";
import {
  ChartContextProvider,
  ChartInteractionProvider,
  pointInfoForIndex,
  useChartInteraction,
  useChartStatic,
  type CartesianStaticContext,
  type RadialStaticContext,
  type ChartRenderContext,
} from "../shared/context";
import { chartStrings, radialTooltipInfo, tooltipInfoFromIndex, tooltipText } from "../shared/labels";
import { useChartFrame } from "./palette";
import { ChartStateView, LegendList, LiveRegion, SrData, TooltipPanel } from "./parts";
import { SceneNodes } from "./SceneSvg";
import type { ChartPointInfo } from "../core/types";
import type {
  ArcMarkProps,
  AreaMarkProps,
  AxisMarkProps,
  BarMarkProps,
  CartesianGridMarkProps,
  ChartPlotProps,
  ChartProps,
  ChartTooltipProps,
  LineMarkProps,
  RadialChartProps,
} from "./types";

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

function hasChartError(error: ReactNode): boolean {
  return error !== undefined && error !== null && error !== false;
}

function stateText(
  state: "loading" | "error" | "empty",
  props: { locale?: string; loadingLabel?: string; error?: ReactNode; empty?: ReactNode }
): ReactNode {
  const strings = chartStrings(props.locale);
  if (state === "loading") return props.loadingLabel ?? strings.loading;
  if (state === "error") return props.error === true || props.error === "" ? strings.error : props.error;
  return props.empty ?? strings.noData;
}

function StateShell({
  width,
  className,
  style,
  kind,
  frameRef,
  state,
  message,
}: {
  width?: number;
  className?: string;
  style?: CSSProperties;
  kind: string;
  frameRef: React.RefObject<HTMLDivElement | null>;
  state: "loading" | "error" | "empty";
  message: ReactNode;
}) {
  return (
    <div
      ref={frameRef}
      className={cx("vis-chart", className)}
      style={{ width, ...style }}
      data-chart-kind={kind}
      data-state={state}
    >
      <ChartStateView state={state} message={message} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Root providers                                                             */
/* -------------------------------------------------------------------------- */

export function Chart(props: ChartProps) {
  const height = props.height ?? 280;
  const locale = props.locale ?? "en-US";
  const strings = chartStrings(locale);
  const frame = useChartFrame({ width: props.width, height, mode: props.mode });
  const layout = props.layout ?? "vertical";
  const stacked = Boolean(props.stacked);
  const includeZero = props.includeZero ?? layout === "horizontal";
  const margins = useMemo(
    () => ({ ...defaultMargins(layout), ...props.margins }),
    [layout, props.margins]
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
      }),
    [
      props.data,
      props.xKey,
      props.series,
      frame.width,
      frame.palette,
      height,
      layout,
      props.xType,
      stacked,
      includeZero,
      props.valueDomain,
      margins,
      props.tickCount,
    ]
  );
  const summary = useMemo<ChartSummary>(
    () =>
      buildCartesianSummary(model, {
        kind: "Chart",
        xLabel: props.xKey,
        xFormat: props.xFormat,
        valueFormat: props.yFormat,
        locale,
      }),
    [model, props.xKey, props.xFormat, props.yFormat, locale]
  );
  const [active, setActive] = useState<number | null>(null);
  const activeIndex = active != null && active >= 0 && active < model.data.length ? active : null;

  const staticValue = useMemo<CartesianStaticContext>(
    () => ({
      kind: "cartesian",
      width: frame.width,
      height,
      mode: frame.mode,
      locale,
      palette: frame.palette,
      fonts: frame.fonts,
      summary,
      description: props.description,
      onPointClick: props.onPointClick,
      model,
      xFormat: props.xFormat,
      yFormat: props.yFormat,
      overlay: props.overlay ?? "points",
    }),
    [
      frame.width,
      frame.palette,
      frame.fonts,
      frame.mode,
      height,
      locale,
      summary,
      props.description,
      props.onPointClick,
      model,
      props.xFormat,
      props.yFormat,
      props.overlay,
    ]
  );
  const interaction = useMemo(
    () => ({ activeIndex, setActiveIndex: setActive }),
    [activeIndex]
  );

  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasChartError(props.error)
      ? "error"
      : props.data.length > 0
        ? null
        : "empty";

  if (state) {
    return (
      <StateShell
        width={props.width}
        className={props.className}
        style={props.style}
        kind="chart"
        frameRef={frame.ref}
        state={state}
        message={stateText(state, props)}
      />
    );
  }

  return (
    <div
      ref={frame.ref}
      className={cx("vis-chart", props.className)}
      style={{ width: props.width, ...props.style }}
      role="group"
      aria-label={props.ariaLabel ?? summary.label}
      data-chart-kind="chart"
      data-chart-mode={frame.mode}
    >
      <ChartContextProvider value={staticValue}>
        <ChartInteractionProvider value={interaction}>
          {props.children}
          <SrData summary={summary} description={props.description} caption={strings.tableCaption} />
        </ChartInteractionProvider>
      </ChartContextProvider>
    </div>
  );
}

export function RadialChart(props: RadialChartProps) {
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
  const summary = useMemo<ChartSummary>(
    () =>
      buildRadialSummary(model, {
        title: props.ariaLabel,
        locale,
        valueFormat: props.valueFormat,
      }),
    [model, props.ariaLabel, locale, props.valueFormat]
  );
  const [active, setActive] = useState<number | null>(null);
  const activeIndex = active != null && active >= 0 && active < model.items.length ? active : null;

  const staticValue = useMemo<RadialStaticContext>(
    () => ({
      kind: "radial",
      width: frame.width,
      height,
      mode: frame.mode,
      locale,
      palette: frame.palette,
      fonts: frame.fonts,
      summary,
      description: props.description,
      onPointClick: props.onPointClick,
      model,
      valueFormat: props.valueFormat,
    }),
    [
      frame.width,
      frame.palette,
      frame.fonts,
      frame.mode,
      height,
      locale,
      summary,
      props.description,
      props.onPointClick,
      model,
      props.valueFormat,
    ]
  );
  const interaction = useMemo(
    () => ({ activeIndex, setActiveIndex: setActive }),
    [activeIndex]
  );

  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasChartError(props.error)
      ? "error"
      : model.items.length > 0 && model.total > 0
        ? null
        : "empty";

  if (state) {
    return (
      <StateShell
        width={props.width}
        className={props.className}
        style={props.style}
        kind="radial"
        frameRef={frame.ref}
        state={state}
        message={stateText(state, props)}
      />
    );
  }

  return (
    <div
      ref={frame.ref}
      className={cx("vis-chart vis-chart--radial", props.className)}
      style={{ width: props.width, ...props.style }}
      role="group"
      aria-label={props.ariaLabel ?? summary.label}
      data-chart-kind="radial"
      data-chart-mode={frame.mode}
    >
      <ChartContextProvider value={staticValue}>
        <ChartInteractionProvider value={interaction}>
          {props.children}
          <SrData summary={summary} description={props.description} caption={strings.tableCaption} />
        </ChartInteractionProvider>
      </ChartContextProvider>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Plot surface with pointer + keyboard interaction                           */
/* -------------------------------------------------------------------------- */

export function ChartPlot({ className, style, children }: ChartPlotProps) {
  const ctx = useChartStatic();
  const { activeIndex, setActiveIndex } = useChartInteraction();
  const strings = chartStrings(ctx.locale);
  const clipId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const overlay = useMemo(() => {
    if (activeIndex == null) return undefined as SceneNode[] | undefined;
    if (ctx.kind === "radial") {
      return buildRadialOverlayScene(ctx.model, ctx.palette, activeIndex);
    }
    if (ctx.model.layout === "horizontal") {
      return buildCartesianOverlayScene(ctx.model, ctx.palette, activeIndex, { band: true });
    }
    return buildCartesianOverlayScene(ctx.model, ctx.palette, activeIndex, {
      band: ctx.overlay === "band",
      points: ctx.overlay !== "band",
    });
  }, [ctx, activeIndex]);

  const indexAt = (event: PointerEvent<HTMLDivElement> | ReactMouseEvent<HTMLDivElement>): number | null => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? ctx.width / rect.width : 1;
    const scaleY = rect.height > 0 ? ctx.height / rect.height : 1;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    if (ctx.kind === "radial") return radialIndexAt(ctx.model, x, y);
    if (!isInsidePlot(ctx.model, x, y)) return null;
    return nearestIndexAt(ctx.model, x, y);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    setActiveIndex(indexAt(event));
  };

  const handleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const index = indexAt(event);
    setActiveIndex(index);
    if (index != null && ctx.onPointClick) {
      const info = pointInfoForIndex(ctx, index);
      if (info) ctx.onPointClick(info);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = ctx.kind === "radial" ? ctx.model.items.length : ctx.model.data.length;
    const last = count - 1;
    if (last < 0) return;
    let handled = true;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        setActiveIndex(activeIndex == null ? 0 : Math.min(last, activeIndex + 1));
        break;
      case "ArrowLeft":
      case "ArrowUp":
        setActiveIndex(activeIndex == null ? last : Math.max(0, activeIndex - 1));
        break;
      case "Home":
        setActiveIndex(0);
        break;
      case "End":
        setActiveIndex(last);
        break;
      case "Escape":
        setActiveIndex(null);
        break;
      case "Enter":
      case " ":
        if (activeIndex != null && ctx.onPointClick) {
          const info = pointInfoForIndex(ctx, activeIndex);
          if (info) ctx.onPointClick(info);
        }
        break;
      default:
        handled = false;
    }
    if (handled) event.preventDefault();
  };

  const plot = ctx.kind === "radial" ? ctx.model.plot : ctx.model.plot;
  const isCartesian = ctx.kind === "cartesian";

  return (
    <div
      className={cx("vis-chart__plot", className)}
      style={{ width: ctx.width, height: ctx.height, ...style }}
      tabIndex={0}
      role="img"
      aria-label={ctx.description ?? ctx.summary.description}
      data-chart-plot=""
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveIndex(null)}
      onPointerDown={handlePointerMove}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <svg
        className="vis-chart__svg"
        width={ctx.width}
        height={ctx.height}
        viewBox={`0 0 ${ctx.width} ${ctx.height}`}
        aria-hidden="true"
        focusable="false"
        data-renderer="svg"
      >
        {isCartesian ? (
          <defs>
            <clipPath id={clipId}>
              <rect x={plot.x} y={plot.y} width={plot.width} height={plot.height} />
            </clipPath>
          </defs>
        ) : null}
        <g clipPath={isCartesian ? `url(#${clipId})` : undefined}>{children}</g>
        {overlay && overlay.length > 0 ? <SceneNodes nodes={overlay} /> : null}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Cartesian marks                                                            */
/* -------------------------------------------------------------------------- */

function MarkGroup({ kind, nodes }: { kind: string; nodes: readonly SceneNode[] }) {
  return (
    <g className="vis-chart__mark" data-chart-mark={kind}>
      <SceneNodes nodes={nodes} />
    </g>
  );
}

export function CartesianGrid(props: CartesianGridMarkProps) {
  const ctx = useChartStatic();
  const nodes = useMemo(
    () => (ctx.kind === "cartesian" ? buildGridScene(ctx.model, ctx.palette, props) : []),
    [ctx, props.value, props.category, props.tickCount]
  );
  if (ctx.kind !== "cartesian") return null;
  return <MarkGroup kind="grid" nodes={nodes} />;
}

export function XAxis(props: AxisMarkProps) {
  const ctx = useChartStatic();
  const format = props.format;
  const nodes = useMemo(() => {
    if (ctx.kind !== "cartesian") return [];
    const resolvedFormat =
      format ??
      (ctx.model.layout === "horizontal"
        ? ctx.yFormat
          ? (value: unknown) => ctx.yFormat!(Number(value))
          : undefined
        : ctx.xFormat);
    return buildXAxisScene(ctx.model, ctx.palette, {
      tickCount: props.tickCount,
      format: resolvedFormat,
      locale: ctx.locale,
    });
  }, [ctx, format, props.tickCount]);
  if (ctx.kind !== "cartesian") return null;
  return <MarkGroup kind="x-axis" nodes={nodes} />;
}

export function YAxis(props: AxisMarkProps) {
  const ctx = useChartStatic();
  const format = props.format;
  const nodes = useMemo(() => {
    if (ctx.kind !== "cartesian") return [];
    const resolvedFormat =
      format ??
      (ctx.model.layout === "horizontal"
        ? ctx.xFormat
        : ctx.yFormat
          ? (value: unknown) => ctx.yFormat!(Number(value))
          : undefined);
    return buildYAxisScene(ctx.model, ctx.palette, {
      tickCount: props.tickCount,
      format: resolvedFormat,
      locale: ctx.locale,
    });
  }, [ctx, format, props.tickCount]);
  if (ctx.kind !== "cartesian") return null;
  return <MarkGroup kind="y-axis" nodes={nodes} />;
}

export function LineMark(props: LineMarkProps) {
  const ctx = useChartStatic();
  const { seriesKey, color, strokeWidth, showPoints, downsampling } = props;
  const nodes = useMemo(() => {
    if (ctx.kind !== "cartesian") return [];
    const keys = seriesKey ? [seriesKey] : ctx.model.series.map((series) => series.key);
    return keys.flatMap((key) =>
      buildLineMarkScene(ctx.model, ctx.palette, {
        seriesKey: key,
        color,
        strokeWidth,
        showPoints: showPoints ?? "auto",
        downsampling,
      })
    );
  }, [ctx, seriesKey, color, strokeWidth, showPoints, downsampling]);
  if (ctx.kind !== "cartesian") return null;
  return <MarkGroup kind="line" nodes={nodes} />;
}

export function AreaMark(props: AreaMarkProps) {
  const ctx = useChartStatic();
  const { seriesKey, color, fillOpacity, strokeWidth, showLine, downsampling } = props;
  const nodes = useMemo(() => {
    if (ctx.kind !== "cartesian") return [];
    const keys = seriesKey ? [seriesKey] : ctx.model.series.map((series) => series.key);
    return keys.flatMap((key) =>
      buildAreaMarkScene(ctx.model, ctx.palette, {
        seriesKey: key,
        color,
        fillOpacity,
        strokeWidth,
        showLine,
        downsampling,
      })
    );
  }, [ctx, seriesKey, color, fillOpacity, strokeWidth, showLine, downsampling]);
  if (ctx.kind !== "cartesian") return null;
  return <MarkGroup kind="area" nodes={nodes} />;
}

export function BarMark(props: BarMarkProps) {
  const ctx = useChartStatic();
  const { seriesKeys, colors, color, groupGap } = props;
  const nodes = useMemo(
    () =>
      ctx.kind === "cartesian"
        ? buildBarMarkScene(ctx.model, ctx.palette, { seriesKeys, colors, color, groupGap })
        : [],
    [ctx, seriesKeys, colors, color, groupGap]
  );
  if (ctx.kind !== "cartesian") return null;
  return <MarkGroup kind="bar" nodes={nodes} />;
}

export interface CustomMarkProps {
  render: (context: ChartRenderContext) => SceneNode | readonly SceneNode[] | null;
}

/** Cross-platform custom mark: return Scene primitives, rendered on web and native. */
export function CustomMark({ render }: CustomMarkProps) {
  const ctx = useChartStatic();
  const { activeIndex } = useChartInteraction();
  const nodes = useMemo(() => {
    const renderCtx: ChartRenderContext =
      ctx.kind === "radial"
        ? { kind: "radial", model: ctx.model, palette: ctx.palette, plot: ctx.model.plot, activeIndex }
        : {
            kind: "cartesian",
            model: ctx.model,
            palette: ctx.palette,
            plot: ctx.model.plot,
            activeIndex,
          };
    const result = render(renderCtx);
    if (result == null) return [];
    return Array.isArray(result) ? [...result] : [result];
  }, [ctx, activeIndex, render]);
  return <SceneNodes nodes={nodes} />;
}

/* -------------------------------------------------------------------------- */
/* Radial mark                                                                */
/* -------------------------------------------------------------------------- */

export function ArcMark({ padAngle }: ArcMarkProps) {
  const ctx = useChartStatic();
  const nodes = useMemo(
    () => (ctx.kind === "radial" ? buildDonutMarkScene(ctx.model, { padAngle }) : []),
    [ctx, padAngle]
  );
  if (ctx.kind !== "radial") return null;
  return <MarkGroup kind="arc" nodes={nodes} />;
}

/* -------------------------------------------------------------------------- */
/* Legend & tooltip                                                           */
/* -------------------------------------------------------------------------- */

export function Legend() {
  const ctx = useChartStatic();
  const strings = chartStrings(ctx.locale);
  const items =
    ctx.kind === "radial"
      ? ctx.model.items.map((item) => ({
          key: `${item.index}-${item.label}`,
          label: item.label,
          color: item.color,
        }))
      : ctx.model.series.map((series) => ({
          key: series.key,
          label: series.label,
          color: series.color,
        }));
  return <LegendList items={items} label={strings.legend} />;
}

export function ChartTooltip(props: ChartTooltipProps) {
  const ctx = useChartStatic();
  const { activeIndex } = useChartInteraction();
  const strings = chartStrings(ctx.locale);
  const info = useMemo(() => {
    if (activeIndex == null) return null;
    if (ctx.kind === "radial") {
      return radialTooltipInfo(
        ctx.model,
        activeIndex,
        ctx.locale,
        strings.valueLabel,
        props.formatValue ?? ctx.valueFormat
      );
    }
    return tooltipInfoFromIndex(
      ctx.model,
      activeIndex,
      props.formatLabel ?? ctx.xFormat,
      props.formatValue ?? ctx.yFormat,
      ctx.locale
    );
  }, [ctx, activeIndex, strings.valueLabel, props.formatLabel, props.formatValue]);

  const position = useMemo(() => {
    if (activeIndex == null || !info) return null;
    if (ctx.kind === "radial") {
      const angle = ctx.model.angles[activeIndex];
      if (!angle) return null;
      const mid = (angle.start + angle.end) / 2;
      const radius = (ctx.model.innerRadius + ctx.model.outerRadius) / 2;
      const point = polarPoint(ctx.model.cx, ctx.model.cy, radius, mid);
      return {
        left: Math.min(Math.max(point.x, 30), ctx.width - 30),
        top: Math.min(Math.max(point.y, 30), ctx.height - 30),
        placement: "center" as const,
      };
    }
    if (ctx.model.layout === "horizontal" && ctx.model.yScale.type === "band") {
      const key = String(ctx.model.xValues[activeIndex] ?? "");
      return {
        left: ctx.model.plot.x + ctx.model.plot.width / 2,
        top: ctx.model.yScale.center(key),
        placement: "center" as const,
      };
    }
    const x = xPosition(ctx.model, activeIndex);
    const leftSide = x > ctx.width * 0.62;
    return {
      left: x + (leftSide ? -10 : 10),
      top: ctx.model.plot.y + 4,
      placement: (leftSide ? "left" : "right") as "left" | "right",
    };
  }, [ctx, activeIndex, info]);

  if (!info || !position) return null;
  return (
    <>
      <TooltipPanel
        info={info}
        left={position.left}
        top={position.top}
        placement={position.placement}
      />
      <LiveRegion text={tooltipText(info)} />
    </>
  );
}

/** Convenience re-exports for custom marks/hooks (types only at runtime). */
export type { ValueFormatter, ChartFonts, ChartMode, ChartPalette, Datum, SeriesSpec };
