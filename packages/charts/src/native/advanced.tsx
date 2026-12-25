import { Fragment, isValidElement, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  View,
  type AccessibilityActionEvent,
  type GestureResponderEvent,
} from "react-native";
import { Canvas } from "react-native-skia";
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
import {
  ChartContextProvider,
  ChartInteractionProvider,
  pointInfoForIndex,
  useChartInteraction,
  useChartStatic,
  type ChartRenderContext,
  type ChartStaticContextValue,
} from "../shared/context";
import {
  chartStrings,
  radialTooltipInfo,
  tooltipInfoFromIndex,
  tooltipText,
  type LegendItem,
  type TooltipInfo,
} from "../shared/labels";
import { useNativeChartFrame } from "./frame";
import { SceneSkia } from "./scene";
import {
  clampTooltipLeft,
  NativeChartState,
  NativeLegend,
  NativeTooltip,
  TOOLTIP_WIDTH,
} from "./ui";
import type {
  NativeArcMarkProps,
  NativeAreaMarkProps,
  NativeAxisProps,
  NativeBarMarkProps,
  NativeCartesianGridProps,
  NativeChartPlotProps,
  NativeChartProps,
  NativeChartTooltipProps,
  NativeCustomMarkProps,
  NativeLineMarkProps,
  NativeRadialChartProps,
} from "./types";

function hasError(error: ReactNode): boolean {
  return error !== undefined && error !== null && error !== false;
}

function stateMessage(
  state: "loading" | "error" | "empty",
  props: { locale?: string; loadingLabel?: string; error?: ReactNode; empty?: ReactNode }
): ReactNode {
  const strings = chartStrings(props.locale);
  if (state === "loading") return props.loadingLabel ?? strings.loading;
  if (state === "error") return props.error === true || props.error === "" ? strings.error : props.error;
  return props.empty ?? strings.noData;
}

function tooltipInfoForContext(
  ctx: ChartStaticContextValue,
  activeIndex: number | null,
  formatLabel?: (value: unknown, index?: number) => string,
  formatValue?: (value: number, datum?: Record<string, unknown>) => string
): TooltipInfo | null {
  if (activeIndex == null) return null;
  if (ctx.kind === "radial") {
    return radialTooltipInfo(
      ctx.model,
      activeIndex,
      ctx.locale,
      chartStrings(ctx.locale).valueLabel,
      formatValue ?? ctx.valueFormat
    );
  }
  return tooltipInfoFromIndex(
    ctx.model,
    activeIndex,
    formatLabel ?? ctx.xFormat,
    formatValue ?? ctx.yFormat,
    ctx.locale
  );
}

/* -------------------------------------------------------------------------- */
/* Roots                                                                      */
/* -------------------------------------------------------------------------- */

export function Chart(props: NativeChartProps) {
  const height = props.height ?? 260;
  const locale = props.locale ?? "en-US";
  const frame = useNativeChartFrame(props.width, props.mode);
  const { width, palette, fonts, mode } = frame;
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
        width,
        height,
        layout,
        xType: props.xType,
        stacked,
        includeZero,
        valueDomain: props.valueDomain,
        margins,
        palette,
        tickCount: props.tickCount,
      }),
    [
      props.data,
      props.xKey,
      props.series,
      width,
      height,
      layout,
      props.xType,
      stacked,
      includeZero,
      props.valueDomain,
      margins,
      palette,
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
  const staticValue = useMemo(
    () =>
      ({
        kind: "cartesian",
        width,
        height,
        mode,
        locale,
        palette,
        fonts,
        summary,
        description: props.description,
        onPointClick: props.onPointClick,
        model,
        xFormat: props.xFormat,
        yFormat: props.yFormat,
        overlay: props.overlay ?? "points",
      }) as const,
    [
      width,
      height,
      mode,
      locale,
      palette,
      fonts,
      summary,
      props.description,
      props.onPointClick,
      model,
      props.xFormat,
      props.yFormat,
      props.overlay,
    ]
  );
  const interaction = useMemo(() => ({ activeIndex, setActiveIndex: setActive }), [activeIndex]);
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : props.data.length > 0
        ? null
        : "empty";

  return (
    <View
      testID={props.testID}
      onLayout={frame.onLayout}
      style={[{ width: props.width ?? "100%" }, props.style]}
    >
      {state ? (
        <NativeChartState
          message={stateMessage(state, props)}
          state={state}
          mode={mode}
        />
      ) : (
        <ChartContextProvider value={staticValue}>
          <ChartInteractionProvider value={interaction}>
            {props.children}
          </ChartInteractionProvider>
        </ChartContextProvider>
      )}
    </View>
  );
}

export function RadialChart(props: NativeRadialChartProps) {
  const height = props.height ?? 240;
  const locale = props.locale ?? "en-US";
  const frame = useNativeChartFrame(props.width, props.mode);
  const { width, palette, fonts, mode } = frame;
  const model = useMemo(
    () =>
      buildRadialModel({
        data: props.data,
        labelKey: props.labelKey,
        valueKey: props.valueKey,
        width,
        height,
        palette,
        innerRadiusRatio: props.innerRadiusRatio,
        margins: props.margins,
      }),
    [
      props.data,
      props.labelKey,
      props.valueKey,
      width,
      height,
      palette,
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
  const staticValue = useMemo(
    () =>
      ({
        kind: "radial",
        width,
        height,
        mode,
        locale,
        palette,
        fonts,
        summary,
        description: props.description,
        onPointClick: props.onPointClick,
        model,
        valueFormat: props.valueFormat,
      }) as const,
    [
      width,
      height,
      mode,
      locale,
      palette,
      fonts,
      summary,
      props.description,
      props.onPointClick,
      model,
      props.valueFormat,
    ]
  );
  const interaction = useMemo(() => ({ activeIndex, setActiveIndex: setActive }), [activeIndex]);
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : model.items.length > 0 && model.total > 0
        ? null
        : "empty";

  return (
    <View
      testID={props.testID}
      onLayout={frame.onLayout}
      style={[{ width: props.width ?? "100%" }, props.style]}
    >
      {state ? (
        <NativeChartState message={stateMessage(state, props)} state={state} mode={mode} />
      ) : (
        <ChartContextProvider value={staticValue}>
          <ChartInteractionProvider value={interaction}>
            {props.children}
          </ChartInteractionProvider>
        </ChartContextProvider>
      )}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* Native mark declarations (evaluated outside the Skia Canvas)               */
/* -------------------------------------------------------------------------- */

export const NATIVE_MARK = Symbol.for("visible-ui.charts.native-mark");

type NativeMarkBuilder = (
  props: Record<string, unknown>,
  ctx: ChartStaticContextValue,
  activeIndex: number | null
) => SceneNode[];

function attachMark(
  component: (props: never) => null,
  builder: NativeMarkBuilder
): void {
  (component as unknown as Record<symbol, NativeMarkBuilder>)[NATIVE_MARK] = builder;
}

function collectMarkScene(
  children: ReactNode,
  ctx: ChartStaticContextValue,
  activeIndex: number | null
): SceneNode[] {
  const nodes: SceneNode[] = [];
  const walk = (child: ReactNode): void => {
    if (child == null || typeof child === "boolean" || typeof child === "string" || typeof child === "number") {
      return;
    }
    if (Array.isArray(child)) {
      child.forEach(walk);
      return;
    }
    if (!isValidElement(child)) return;
    if (child.type === Fragment) {
      walk((child.props as { children?: ReactNode }).children);
      return;
    }
    const builder = (child.type as unknown as Record<symbol, NativeMarkBuilder | undefined>)[
      NATIVE_MARK
    ];
    if (typeof builder === "function") {
      nodes.push(...builder(child.props as Record<string, unknown>, ctx, activeIndex));
    }
  };
  walk(children);
  return nodes;
}

export function CartesianGrid(props: NativeCartesianGridProps) {
  return null;
}
attachMark(CartesianGrid as unknown as (props: never) => null, (props, ctx) => {
  if (ctx.kind !== "cartesian") return [];
  return buildGridScene(ctx.model, ctx.palette, {
    value: props.value as boolean | undefined,
    category: props.category as boolean | undefined,
    tickCount: props.tickCount as number | undefined,
  });
});

export function XAxis(props: NativeAxisProps) {
  return null;
}
attachMark(XAxis as unknown as (props: never) => null, (props, ctx) => {
  if (ctx.kind !== "cartesian") return [];
  const format = props.format as ((value: unknown, index?: number) => string) | undefined;
  const resolved =
    format ??
    (ctx.model.layout === "horizontal"
      ? ctx.yFormat
        ? (value: unknown) => ctx.yFormat!(Number(value))
        : undefined
      : ctx.xFormat);
  return buildXAxisScene(ctx.model, ctx.palette, {
    tickCount: props.tickCount as number | undefined,
    format: resolved,
    locale: ctx.locale,
  });
});

export function YAxis(props: NativeAxisProps) {
  return null;
}
attachMark(YAxis as unknown as (props: never) => null, (props, ctx) => {
  if (ctx.kind !== "cartesian") return [];
  const format = props.format as ((value: unknown, index?: number) => string) | undefined;
  const resolved =
    format ??
    (ctx.model.layout === "horizontal"
      ? ctx.xFormat
      : ctx.yFormat
        ? (value: unknown) => ctx.yFormat!(Number(value))
        : undefined);
  return buildYAxisScene(ctx.model, ctx.palette, {
    tickCount: props.tickCount as number | undefined,
    format: resolved,
    locale: ctx.locale,
  });
});

export function LineMark(props: NativeLineMarkProps) {
  return null;
}
attachMark(LineMark as unknown as (props: never) => null, (props, ctx) => {
  if (ctx.kind !== "cartesian") return [];
  const seriesKey = props.seriesKey as string | undefined;
  const keys = seriesKey ? [seriesKey] : ctx.model.series.map((series) => series.key);
  return keys.flatMap((key) =>
    buildLineMarkScene(ctx.model, ctx.palette, {
      seriesKey: key,
      color: props.color as string | undefined,
      strokeWidth: props.strokeWidth as number | undefined,
      showPoints: (props.showPoints as boolean | "auto" | undefined) ?? "auto",
      downsampling: props.downsampling as boolean | undefined,
    })
  );
});

export function AreaMark(props: NativeAreaMarkProps) {
  return null;
}
attachMark(AreaMark as unknown as (props: never) => null, (props, ctx) => {
  if (ctx.kind !== "cartesian") return [];
  const seriesKey = props.seriesKey as string | undefined;
  const keys = seriesKey ? [seriesKey] : ctx.model.series.map((series) => series.key);
  return keys.flatMap((key) =>
    buildAreaMarkScene(ctx.model, ctx.palette, {
      seriesKey: key,
      color: props.color as string | undefined,
      fillOpacity: props.fillOpacity as number | undefined,
      strokeWidth: props.strokeWidth as number | undefined,
      showLine: props.showLine as boolean | undefined,
      downsampling: props.downsampling as boolean | undefined,
    })
  );
});

export function BarMark(props: NativeBarMarkProps) {
  return null;
}
attachMark(BarMark as unknown as (props: never) => null, (props, ctx) =>
  ctx.kind === "cartesian"
    ? buildBarMarkScene(ctx.model, ctx.palette, {
        seriesKeys: props.seriesKeys as readonly string[] | undefined,
        colors: props.colors as Record<string, string> | undefined,
        color: props.color as string | undefined,
        groupGap: props.groupGap as number | undefined,
      })
    : []
);

export function ArcMark(props: NativeArcMarkProps) {
  return null;
}
attachMark(ArcMark as unknown as (props: never) => null, (props, ctx) =>
  ctx.kind === "radial"
    ? buildDonutMarkScene(ctx.model, { padAngle: props.padAngle as number | undefined })
    : []
);

export function CustomMark(props: NativeCustomMarkProps) {
  return null;
}
attachMark(CustomMark as unknown as (props: never) => null, (props, ctx, activeIndex) => {
  const render = props.render as NativeCustomMarkProps["render"] | undefined;
  if (typeof render !== "function") return [];
  const renderCtx: ChartRenderContext =
    ctx.kind === "radial"
      ? {
          kind: "radial",
          model: ctx.model,
          palette: ctx.palette,
          plot: ctx.model.plot,
          activeIndex,
        }
      : {
          kind: "cartesian",
          model: ctx.model,
          palette: ctx.palette,
          plot: ctx.model.plot,
          activeIndex,
        };
  const result = render(renderCtx);
  if (result == null) return [];
  return Array.isArray(result) ? [...result] : [result as SceneNode];
});

/* -------------------------------------------------------------------------- */
/* Plot surface                                                               */
/* -------------------------------------------------------------------------- */

export function ChartPlot({ children, style, testID }: NativeChartPlotProps) {
  const ctx = useChartStatic();
  const { activeIndex, setActiveIndex } = useChartInteraction();
  const baseScene = useMemo(
    () => collectMarkScene(children, ctx, activeIndex),
    [children, ctx, activeIndex]
  );
  const overlay = useMemo(() => {
    if (activeIndex == null) return undefined;
    if (ctx.kind === "radial") return buildRadialOverlayScene(ctx.model, ctx.palette, activeIndex);
    if (ctx.model.layout === "horizontal") {
      return buildCartesianOverlayScene(ctx.model, ctx.palette, activeIndex, { band: true });
    }
    return buildCartesianOverlayScene(ctx.model, ctx.palette, activeIndex, {
      band: ctx.overlay === "band",
      points: ctx.overlay !== "band",
    });
  }, [ctx, activeIndex]);

  const indexAt = (event: GestureResponderEvent): number | null => {
    const x = event.nativeEvent.locationX;
    const y = event.nativeEvent.locationY;
    if (ctx.kind === "radial") return radialIndexAt(ctx.model, x, y);
    if (!isInsidePlot(ctx.model, x, y)) return null;
    return nearestIndexAt(ctx.model, x, y);
  };

  const handleResponder = (event: GestureResponderEvent) => {
    setActiveIndex(indexAt(event));
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const count = ctx.kind === "radial" ? ctx.model.items.length : ctx.model.data.length;
    const last = count - 1;
    if (last < 0) return;
    const { actionName } = event.nativeEvent;
    if (actionName === "increment") {
      setActiveIndex(activeIndex == null ? 0 : Math.min(last, activeIndex + 1));
    } else if (actionName === "decrement") {
      setActiveIndex(activeIndex == null ? last : Math.max(0, activeIndex - 1));
    } else if (actionName === "activate" && activeIndex != null && ctx.onPointClick) {
      const info = pointInfoForIndex(ctx, activeIndex);
      if (info) ctx.onPointClick(info);
    }
  };

  const info = useMemo(
    () => tooltipInfoForContext(ctx, activeIndex),
    [ctx, activeIndex]
  );

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={ctx.summary.label}
      accessibilityHint={ctx.description ?? ctx.summary.description}
      accessibilityValue={
        info ? { text: tooltipText(info) } : { text: ctx.description ?? ctx.summary.description }
      }
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }, { name: "activate" }]}
      onAccessibilityAction={handleAccessibilityAction}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handleResponder}
      onResponderMove={handleResponder}
      onResponderRelease={(event) => {
        if (!ctx.onPointClick) return;
        const index = indexAt(event);
        if (index == null) return;
        const clicked = pointInfoForIndex(ctx, index);
        if (clicked) ctx.onPointClick(clicked);
      }}
      style={[{ width: ctx.width, height: ctx.height, position: "relative" }, style]}
    >
      <Canvas pointerEvents="none" style={{ width: ctx.width, height: ctx.height }}>
        <SceneSkia nodes={baseScene} fonts={ctx.fonts} />
        {overlay && overlay.length > 0 ? <SceneSkia nodes={overlay} fonts={ctx.fonts} /> : null}
      </Canvas>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* Legend & tooltip                                                           */
/* -------------------------------------------------------------------------- */

export function Legend() {
  const ctx = useChartStatic();
  const strings = chartStrings(ctx.locale);
  const items: LegendItem[] =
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
  return <NativeLegend items={items} label={strings.legend} palette={ctx.palette} mode={ctx.mode} />;
}

export function ChartTooltip(props: NativeChartTooltipProps) {
  const ctx = useChartStatic();
  const { activeIndex } = useChartInteraction();
  const info = useMemo(
    () => tooltipInfoForContext(ctx, activeIndex, props.formatLabel, props.formatValue),
    [ctx, activeIndex, props.formatLabel, props.formatValue]
  );
  const position = useMemo(() => {
    if (activeIndex == null || !info) return null;
    if (ctx.kind === "radial") {
      const angle = ctx.model.angles[activeIndex];
      if (!angle) return null;
      const point = polarPoint(
        ctx.model.cx,
        ctx.model.cy,
        (ctx.model.innerRadius + ctx.model.outerRadius) / 2,
        (angle.start + angle.end) / 2
      );
      return {
        left: Math.min(Math.max(point.x - TOOLTIP_WIDTH / 2, 0), Math.max(0, ctx.width - TOOLTIP_WIDTH)),
        top: Math.min(Math.max(point.y + 12, 0), Math.max(0, ctx.height - 70)),
      };
    }
    if (ctx.model.layout === "horizontal" && ctx.model.yScale.type === "band") {
      const key = String(ctx.model.xValues[activeIndex] ?? "");
      return {
        left: clampTooltipLeft(ctx.model.plot.x + ctx.model.plot.width / 2 - TOOLTIP_WIDTH / 2, ctx.width),
        top: Math.max(0, ctx.model.yScale.center(key) - 26),
      };
    }
    const x = xPosition(ctx.model, activeIndex);
    const leftSide = x > ctx.width * 0.62;
    return {
      left: leftSide
        ? clampTooltipLeft(x - TOOLTIP_WIDTH - 10, ctx.width)
        : clampTooltipLeft(x + 10, ctx.width),
      top: ctx.model.plot.y + 4,
    };
  }, [ctx, activeIndex, info]);

  if (!info || !position) return null;
  return (
    <NativeTooltip
      info={info}
      left={position.left}
      top={position.top}
      palette={ctx.palette}
      mode={ctx.mode}
    />
  );
}
