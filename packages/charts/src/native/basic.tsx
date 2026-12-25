import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  View,
  type AccessibilityActionEvent,
  type GestureResponderEvent,
  type LayoutChangeEvent,
} from "react-native";
import { Canvas } from "react-native-skia";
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
import {
  chartStrings,
  radialTooltipInfo,
  tooltipInfoFromIndex,
  tooltipText,
  type LegendItem,
} from "../shared/labels";
import {
  clampTooltipLeft,
  NativeChartState,
  NativeLegend,
  NativeTooltip,
  TOOLTIP_WIDTH,
} from "./ui";
import { useNativeChartFrame } from "./frame";
import { SceneSkia } from "./scene";
import type {
  NativeAreaChartProps,
  NativeBarChartProps,
  NativeCartesianBaseProps,
  NativeDonutChartProps,
  NativeLineChartProps,
  NativeSparklineProps,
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

function stateMessage(
  state: "loading" | "error" | "empty",
  props: { locale?: string; loadingLabel?: string; error?: ReactNode; empty?: ReactNode }
): ReactNode {
  const strings = chartStrings(props.locale);
  if (state === "loading") return props.loadingLabel ?? strings.loading;
  if (state === "error") return props.error === true || props.error === "" ? strings.error : props.error;
  return props.empty ?? strings.noData;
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

type CartesianKind = "line" | "area" | "bar";
type CartesianProps = NativeLineChartProps & NativeAreaChartProps & NativeBarChartProps;

function NativeCartesianChart({ kind, props }: { kind: CartesianKind; props: CartesianProps }) {
  const height = props.height ?? 260;
  const locale = props.locale ?? "en-US";
  const strings = chartStrings(locale);
  const frame = useNativeChartFrame(props.width, props.mode);
  const { width, palette, fonts, mode } = frame;
  const isBar = kind === "bar";
  const isArea = kind === "area";
  const layout = isBar ? props.layout ?? "vertical" : "vertical";
  const stacked = Boolean(isBar || isArea ? props.stacked : false);
  const includeZero = isBar || isArea;
  const xAxis = props.xAxis !== false;
  const yAxis = props.yAxis !== false;
  const downsampling = true;

  const hasValue = props.data.length > 0 && props.series.length > 0 && hasValues(props.data, props.series);
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : hasValue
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
        band: isBar,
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
      isBar,
    ]
  );

  const scene = useMemo(() => {
    if (state) return [] as SceneNode[];
    const decorations: SceneNode[] = [];
    if (props.grid !== false) decorations.push(...buildGridScene(model, palette, { value: true }));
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
    if (isBar) marks.push(...buildBarMarkScene(model, palette, { groupGap: props.groupGap }));
    else {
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
    palette,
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
  const overlay = useMemo(() => {
    if (activeIndex == null || state) return undefined;
    return buildCartesianOverlayScene(model, palette, activeIndex, {
      band: isBar,
      points: !isBar,
    });
  }, [activeIndex, model, palette, isBar, state]);
  const tip = useMemo(
    () =>
      activeIndex == null || state
        ? null
        : tooltipInfoFromIndex(model, activeIndex, props.xFormat, props.yFormat, locale),
    [activeIndex, model, props.xFormat, props.yFormat, locale, state]
  );

  const tipPosition = useMemo(() => {
    if (activeIndex == null || !tip) return null;
    if (layout === "horizontal" && model.yScale.type === "band") {
      const key = String(model.xValues[activeIndex] ?? "");
      return {
        left: clampTooltipLeft(model.plot.x + model.plot.width / 2 - TOOLTIP_WIDTH / 2, width),
        top: Math.max(0, model.yScale.center(key) - 26),
      };
    }
    const x = xPosition(model, activeIndex);
    const leftSide = x > width * 0.62;
    return {
      left: leftSide ? clampTooltipLeft(x - TOOLTIP_WIDTH - 10, width) : clampTooltipLeft(x + 10, width),
      top: model.plot.y + 4,
    };
  }, [activeIndex, tip, layout, model, width]);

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

  const locate = (event: GestureResponderEvent) => {
    const { locationX, locationY } = event.nativeEvent;
    return nearestIndexAt(model, locationX, locationY);
  };

  const handleResponder = (event: GestureResponderEvent) => {
    if (layout === "horizontal" && model.yScale.type === "band") {
      // For horizontal bars roll the pointer into a synthetic nearest lookup.
      const domain = model.yScale.domain;
      let best = -1;
      let bestDistance = Infinity;
      domain.forEach((key, domainIndex) => {
        const distance = Math.abs(model.yScale.type === "band" ? model.yScale.center(key) - event.nativeEvent.locationY : 0);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = model.xValues.findIndex((value) => String(value ?? "") === key);
        }
      });
      setActive(best >= 0 ? best : null);
      return;
    }
    const x = event.nativeEvent.locationX;
    const y = event.nativeEvent.locationY;
    if (x < 0 || x > width || y < 0 || y > height) {
      setActive(null);
      return;
    }
    setActive(nearestIndexAt(model, x, y));
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const last = model.data.length - 1;
    if (last < 0) return;
    const { actionName } = event.nativeEvent;
    if (actionName === "increment") {
      setActive(activeIndex == null ? 0 : Math.min(last, activeIndex + 1));
    } else if (actionName === "decrement") {
      setActive(activeIndex == null ? last : Math.max(0, activeIndex - 1));
    } else if (actionName === "activate" && activeIndex != null && props.onPointClick) {
      const info = pointInfo(activeIndex);
      if (info) props.onPointClick(info);
    }
  };

  const onLayout = (event: LayoutChangeEvent) => frame.onLayout(event);

  if (state) {
    return (
      <View testID={props.testID} onLayout={onLayout} style={[{ width: props.width }, props.style]}>
        <NativeChartState message={stateMessage(state, props)} state={state} mode={mode} />
      </View>
    );
  }

  const legendItems: LegendItem[] = model.series.map((series) => ({
    key: series.key,
    label: series.label,
    color: series.color,
  }));
  const showLegend = props.legend ?? model.series.length > 1;
  const showTooltip = props.tooltip !== false;
  const liveText = showTooltip && tip ? tooltipText(tip) : "";

  return (
    <View
      testID={props.testID}
      onLayout={onLayout}
      style={[
        { width: props.width ?? "100%", backgroundColor: "transparent" },
        props.style,
      ]}
    >
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={summary.label}
        accessibilityHint={props.description ?? summary.description}
        accessibilityValue={liveText ? { text: liveText } : { text: summary.description }}
        accessibilityActions={[{ name: "increment" }, { name: "decrement" }, { name: "activate" }]}
        onAccessibilityAction={handleAccessibilityAction}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={handleResponder}
        onResponderMove={handleResponder}
        onResponderRelease={(event) => {
          if (props.onPointClick) {
            const index = locate(event);
            if (index != null) {
              const info = pointInfo(index);
              if (info) props.onPointClick(info);
            }
          }
        }}
        style={{ width, height, position: "relative" }}
      >
        <Canvas pointerEvents="none" style={{ width, height }}>
          <SceneSkia nodes={scene} fonts={fonts} />
          {overlay && overlay.length > 0 ? <SceneSkia nodes={overlay} fonts={fonts} /> : null}
        </Canvas>
        {showTooltip && tip && tipPosition ? (
          <NativeTooltip
            info={tip}
            left={tipPosition.left}
            top={tipPosition.top}
            palette={palette}
            mode={mode}
          />
        ) : null}
      </View>
      {showLegend ? (
        <NativeLegend items={legendItems} label={strings.legend} palette={palette} mode={mode} />
      ) : null}
    </View>
  );
}

export function NativeLineChart(props: NativeLineChartProps) {
  return <NativeCartesianChart kind="line" props={props as CartesianProps} />;
}

export function NativeAreaChart(props: NativeAreaChartProps) {
  return <NativeCartesianChart kind="area" props={props as CartesianProps} />;
}

export function NativeBarChart(props: NativeBarChartProps) {
  return <NativeCartesianChart kind="bar" props={props as CartesianProps} />;
}

/* -------------------------------------------------------------------------- */
/* Sparkline                                                                  */
/* -------------------------------------------------------------------------- */

export function NativeSparkline(props: NativeSparklineProps) {
  const height = props.height ?? 36;
  const locale = props.locale ?? "en-US";
  const frame = useNativeChartFrame(props.width, props.mode);
  const { width, palette, fonts, mode } = frame;
  const hasValue = props.values.some((value) => typeof value === "number" && Number.isFinite(value));
  const state: "loading" | "error" | "empty" | null = props.loading
    ? "loading"
    : hasError(props.error)
      ? "error"
      : hasValue
        ? null
        : "empty";
  const result = useMemo(
    () =>
      buildSparklineScene(props.values, palette, {
        width,
        height,
        fill: props.fill,
        downsampling: true,
      }),
    [props.values, palette, width, height, props.fill]
  );
  const summary = useMemo(
    () =>
      buildSparklineSummary(props.values, {
        title: props.ariaLabel ?? "Sparkline",
        locale,
      }),
    [props.values, props.ariaLabel, locale]
  );

  if (state) {
    return (
      <View testID={props.testID} onLayout={frame.onLayout} style={[{ width: props.width }, props.style]}>
        <NativeChartState message={stateMessage(state, props)} state={state} mode={mode} />
      </View>
    );
  }

  return (
    <View
      testID={props.testID}
      onLayout={frame.onLayout}
      accessible
      accessibilityRole="image"
      accessibilityLabel={summary.label}
      accessibilityHint={props.description ?? summary.description}
      style={[{ width: props.width ?? width, height }, props.style]}
    >
      <Canvas pointerEvents="none" style={{ width, height }}>
        <SceneSkia nodes={result.scene} fonts={fonts} />
      </Canvas>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* DonutChart                                                                 */
/* -------------------------------------------------------------------------- */

export function NativeDonutChart(props: NativeDonutChartProps) {
  const height = props.height ?? 240;
  const locale = props.locale ?? "en-US";
  const strings = chartStrings(locale);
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
    [props.data, props.labelKey, props.valueKey, width, height, palette, props.innerRadiusRatio, props.margins]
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
        ...buildDonutCenterScene(model, palette, {
          value: props.centerValue != null ? String(props.centerValue) : undefined,
          label: props.centerLabel != null ? String(props.centerLabel) : undefined,
          locale,
        })
      );
    }
    return nodes;
  }, [state, model, palette, props.padAngle, props.showCenter, props.centerValue, props.centerLabel, locale]);
  const summary = useMemo(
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
  const overlay = useMemo(
    () => (activeIndex == null || state ? undefined : buildRadialOverlayScene(model, palette, activeIndex)),
    [activeIndex, model, palette, state]
  );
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
    const point = polarPoint(
      model.cx,
      model.cy,
      (model.innerRadius + model.outerRadius) / 2,
      (angle.start + angle.end) / 2
    );
    return {
      left: Math.min(Math.max(point.x - TOOLTIP_WIDTH / 2, 0), Math.max(0, width - TOOLTIP_WIDTH)),
      top: Math.min(Math.max(point.y + 12, 0), Math.max(0, height - 70)),
    };
  }, [activeIndex, model, width, height]);

  const handleResponder = (event: GestureResponderEvent) => {
    setActive(radialIndexAt(model, event.nativeEvent.locationX, event.nativeEvent.locationY));
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const last = model.items.length - 1;
    if (last < 0) return;
    const { actionName } = event.nativeEvent;
    if (actionName === "increment") setActive(activeIndex == null ? 0 : Math.min(last, activeIndex + 1));
    else if (actionName === "decrement") setActive(activeIndex == null ? last : Math.max(0, activeIndex - 1));
  };

  if (state) {
    return (
      <View testID={props.testID} onLayout={frame.onLayout} style={[{ width: props.width }, props.style]}>
        <NativeChartState message={stateMessage(state, props)} state={state} mode={mode} />
      </View>
    );
  }

  const legendItems: LegendItem[] = model.items.map((item) => ({
    key: `${item.index}-${item.label}`,
    label: item.label,
    color: item.color,
  }));
  const showLegend = props.legend ?? true;
  const showTooltip = props.tooltip !== false;
  const liveText = showTooltip && tip ? tooltipText(tip) : "";

  return (
    <View testID={props.testID} onLayout={frame.onLayout} style={[{ width: props.width ?? "100%" }, props.style]}>
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={summary.label}
        accessibilityHint={props.description ?? summary.description}
        accessibilityValue={liveText ? { text: liveText } : { text: summary.description }}
        accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
        onAccessibilityAction={handleAccessibilityAction}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={handleResponder}
        onResponderMove={handleResponder}
        onResponderRelease={(event) => {
          if (!props.onPointClick) return;
          const index = radialIndexAt(model, event.nativeEvent.locationX, event.nativeEvent.locationY);
          const item = index == null ? null : model.items[index];
          if (index == null || !item) return;
          props.onPointClick({
            index,
            datum: item.datum,
            x: item.label,
            values: [{ key: props.valueKey, label: item.label, color: item.color, value: item.value }],
          });
        }}
        style={{ width, height, position: "relative" }}
      >
        <Canvas pointerEvents="none" style={{ width, height }}>
          <SceneSkia nodes={baseScene} fonts={fonts} />
          {overlay && overlay.length > 0 ? <SceneSkia nodes={overlay} fonts={fonts} /> : null}
        </Canvas>
        {showTooltip && tip && tipPosition ? (
          <NativeTooltip
            info={tip}
            left={tipPosition.left}
            top={tipPosition.top}
            palette={palette}
            mode={mode}
          />
        ) : null}
      </View>
      {showLegend ? (
        <NativeLegend items={legendItems} label={strings.legend} palette={palette} mode={mode} />
      ) : null}
    </View>
  );
}
