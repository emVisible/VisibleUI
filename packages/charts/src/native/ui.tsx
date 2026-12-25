import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { nativeTheme } from "@visible-ui/tokens/native";
import type { ChartMode, ChartPalette } from "../core/types";
import type { LegendItem, TooltipInfo } from "../shared/labels";

export const TOOLTIP_WIDTH = 190;

export function NativeChartState({
  message,
  state,
  mode,
  testID,
}: {
  message: ReactNode;
  state: "loading" | "error" | "empty";
  mode: ChartMode;
  testID?: string;
}) {
  const colors = nativeTheme[mode].colors;
  const type = nativeTheme[mode].typography;
  return (
    <View
      testID={testID}
      accessibilityRole={state === "error" ? "alert" : undefined}
      accessibilityLiveRegion={state === "loading" ? "polite" : undefined}
      style={[
        styles.state,
        {
          borderColor: state === "error" ? colors.statusDangerBorder : colors.borderSubtle,
          backgroundColor: colors.bgSurface,
        },
      ]}
    >
      <Text
        style={{
          color: state === "error" ? colors.statusDangerFg : colors.fgSecondary,
          fontFamily: "monospace",
          fontSize: type.size.sm,
          lineHeight: Math.round(type.size.sm * type.leading.normal),
          textAlign: "center",
        }}
      >
        {typeof message === "string" || typeof message === "number" ? message : "—"}
      </Text>
    </View>
  );
}

export function NativeLegend({
  items,
  label,
  palette,
  mode,
  testID,
}: {
  items: readonly LegendItem[];
  label: string;
  palette: ChartPalette;
  mode: ChartMode;
  testID?: string;
}) {
  if (items.length === 0) return null;
  const theme = nativeTheme[mode];
  return (
    <View
      testID={testID}
      accessibilityLabel={label}
      style={[styles.legend, { marginTop: theme.spacing[3], columnGap: theme.spacing[4] }]}
    >
      {items.map((item) => (
        <View key={item.key} style={[styles.legendItem, { columnGap: theme.spacing[2] }]}>
          <View style={[styles.swatch, { backgroundColor: item.color }]} />
          <Text
            style={{
              color: palette.labelMuted,
              fontSize: theme.typography.size.md,
              lineHeight: Math.round(theme.typography.size.md * theme.typography.leading.snug),
              flexShrink: 1,
            }}
          >
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function NativeTooltip({
  info,
  left,
  top,
  palette,
  mode,
}: {
  info: TooltipInfo;
  left: number;
  top: number;
  palette: ChartPalette;
  mode: ChartMode;
}) {
  const theme = nativeTheme[mode];
  const type = theme.typography;
  return (
    <View
      pointerEvents="none"
      style={[
        styles.tooltip,
        {
          left,
          top,
          width: TOOLTIP_WIDTH,
          backgroundColor: palette.tooltipBg,
          borderColor: palette.tooltipBorder,
          paddingHorizontal: theme.spacing[3],
          paddingVertical: theme.spacing[2],
        },
      ]}
    >
      <Text
        style={{
          color: palette.tooltipTextMuted,
          fontFamily: "monospace",
          fontSize: type.size.xs,
          marginBottom: theme.spacing[1],
        }}
        numberOfLines={1}
      >
        {info.label}
      </Text>
      {info.rows.map((row) => (
        <View key={row.key} style={[styles.tooltipRow, { columnGap: theme.spacing[2] }]}>
          <View style={[styles.swatch, { backgroundColor: row.color }]} />
          <Text
            style={{
              color: palette.tooltipTextMuted,
              fontSize: type.size.md,
              flexShrink: 1,
              flexGrow: 1,
            }}
            numberOfLines={1}
          >
            {row.label}
          </Text>
          <Text
            style={{
              color: palette.tooltipText,
              fontFamily: "monospace",
              fontSize: type.size.md,
              flexShrink: 0,
            }}
          >
            {row.formatted}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Clamp the tooltip box fully inside the chart width. */
export function clampTooltipLeft(left: number, width: number): number {
  return Math.min(Math.max(0, left), Math.max(0, width - TOOLTIP_WIDTH));
}

/** Accessible summary rows for a native chart (rendered as a compact scroll table). */
export function NativeSummaryHint({
  summary,
  description,
}: {
  summary: { label: string; description: string };
  description?: string;
}) {
  return `${description ?? summary.description}`;
}

export function NativeSrTable({
  summary,
  description,
  caption,
  palette,
  mode,
  testID,
}: {
  summary: { columns: string[]; rows: string[][] };
  description?: string;
  caption: string;
  palette: ChartPalette;
  mode: ChartMode;
  testID?: string;
}) {
  const theme = nativeTheme[mode];
  const type = theme.typography;
  return (
    <View testID={testID} accessibilityLabel={caption} style={{ marginTop: theme.spacing[2] }}>
      {description ? (
        <Text style={{ color: palette.labelMuted, fontSize: type.size.sm, marginBottom: theme.spacing[1] }}>
          {description}
        </Text>
      ) : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={[styles.tableRow, { borderColor: palette.grid }]}>
            {summary.columns.map((column, index) => (
              <Text
                key={`${column}-${index}`}
                style={[
                  styles.tableCell,
                  {
                    color: palette.labelMuted,
                    fontSize: type.size.xs,
                    fontFamily: "monospace",
                  },
                ]}
              >
                {column}
              </Text>
            ))}
          </View>
          {summary.rows.slice(0, 24).map((row, rowIndex) => (
            <View key={rowIndex} style={[styles.tableRow, { borderColor: palette.grid }]}>
              {row.map((cell, cellIndex) => (
                <Text
                  key={cellIndex}
                  style={[
                    styles.tableCell,
                    {
                      color: palette.label,
                      fontSize: type.size.xs,
                      fontFamily: cellIndex === 0 ? undefined : "monospace",
                    },
                  ]}
                >
                  {cell}
                </Text>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  state: {
    minHeight: 96,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 6,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  swatch: {
    width: 8,
    height: 8,
    flexShrink: 0,
  },
  tooltip: {
    position: "absolute",
    zIndex: 5,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 0,
  },
  tooltipRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tableCell: {
    minWidth: 56,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
});
