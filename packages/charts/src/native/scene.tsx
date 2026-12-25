import type { ReactElement, ReactNode } from "react";
import { Circle, Group, Line, Path, Rect, Text, matchFont, rect as skRect } from "react-native-skia";
import type { SkFont } from "react-native-skia";
import type { ChartFonts, SceneNode, ScenePoint } from "../core/types";
import { arcPath } from "../shared/geometry";
import { NATIVE_CHART_FONTS } from "./theme";

type SkWeight = "normal" | "bold" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900";

function toSkWeight(weight: number | undefined): SkWeight {
  if (weight == null) return "400";
  if (weight <= 150) return "100";
  if (weight <= 250) return "200";
  if (weight <= 350) return "300";
  if (weight <= 450) return "400";
  if (weight <= 550) return "500";
  if (weight <= 650) return "600";
  if (weight <= 750) return "700";
  if (weight <= 850) return "800";
  return "900";
}

const fontCache = new Map<string, SkFont | null>();

function resolveFont(font: SceneNode & { kind: "text" }, fonts: ChartFonts): SkFont | null {
  const family =
    font.font === "mono" ? fonts.mono : font.font === "serif" ? fonts.serif : fonts.sans;
  const size = font.fontSize ?? 11;
  const weight = toSkWeight(font.fontWeight);
  const key = `${family}|${weight}|${size}`;
  if (fontCache.has(key)) return fontCache.get(key) ?? null;
  try {
    const resolved = matchFont({ fontFamily: family, fontSize: size, fontWeight: weight });
    fontCache.set(key, resolved);
    return resolved;
  } catch {
    fontCache.set(key, null);
    return null;
  }
}

function polylinePath(points: readonly ScenePoint[], close: boolean): string {
  if (points.length === 0) return "";
  const [first, ...rest] = points;
  let d = `M ${first.x} ${first.y}`;
  for (const point of rest) d += ` L ${point.x} ${point.y}`;
  return close ? `${d} Z` : d;
}

function shapeWithPaint(props: {
  keyValue: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  dash?: readonly number[];
  render: (paint: { color?: string; style?: "fill" | "stroke"; strokeWidth?: number }) => ReactElement;
}): ReactElement {
  const { fill, stroke, strokeWidth, opacity, render, keyValue } = props;
  if (fill && stroke) {
    return (
      <Group key={keyValue} opacity={opacity}>
        {render({ color: fill, style: "fill" })}
        {render({ color: stroke, style: "stroke", strokeWidth: strokeWidth ?? 1 })}
      </Group>
    );
  }
  return (
    <Group key={keyValue} opacity={opacity}>
      {fill ? render({ color: fill, style: "fill" }) : null}
      {stroke ? render({ color: stroke, style: "stroke", strokeWidth: strokeWidth ?? 1 }) : null}
    </Group>
  );
}

function renderNode(
  node: SceneNode,
  key: string,
  fonts: ChartFonts
): ReactNode {
  switch (node.kind) {
    case "group":
      return (
        <Group
          key={key}
          clip={node.clip ? skRect(node.clip.x, node.clip.y, node.clip.width, node.clip.height) : undefined}
          opacity={node.opacity}
        >
          {node.children.map((child, index) => renderNode(child, `${key}-${index}`, fonts))}
        </Group>
      );
    case "rect":
      return shapeWithPaint({
        keyValue: key,
        fill: node.fill,
        stroke: node.stroke,
        strokeWidth: node.strokeWidth,
        opacity: node.opacity,
        render: (paint) => (
          <Rect x={node.x} y={node.y} width={node.width} height={node.height} {...paint} />
        ),
      });
    case "line":
      return (
        <Line
          key={key}
          p1={{ x: node.x1, y: node.y1 }}
          p2={{ x: node.x2, y: node.y2 }}
          color={node.stroke}
          style="stroke"
          strokeWidth={node.strokeWidth ?? 1}
          strokeCap="butt"
          opacity={node.opacity}
        />
      );
    case "polyline": {
      const d = polylinePath(node.points, false);
      if (!d) return null;
      return (
        <Path
          key={key}
          path={d}
          color={node.stroke}
          style="stroke"
          strokeWidth={node.strokeWidth ?? 1}
          strokeJoin="miter"
          strokeCap="butt"
          opacity={node.opacity}
        />
      );
    }
    case "polygon": {
      const d = polylinePath(node.points, true);
      if (!d) return null;
      return shapeWithPaint({
        keyValue: key,
        fill: node.fill,
        stroke: node.stroke,
        strokeWidth: node.strokeWidth,
        opacity: node.opacity,
        render: (paint) => (
          <Path path={d} strokeJoin="miter" strokeCap="butt" {...paint} />
        ),
      });
    }
    case "arc": {
      const d = arcPath(
        node.cx,
        node.cy,
        node.innerRadius,
        node.outerRadius,
        node.startAngle,
        node.endAngle
      );
      if (!d) return null;
      return shapeWithPaint({
        keyValue: key,
        fill: node.fill,
        stroke: node.stroke,
        strokeWidth: node.strokeWidth,
        opacity: node.opacity,
        render: (paint) => <Path path={d} {...paint} />,
      });
    }
    case "circle":
      return shapeWithPaint({
        keyValue: key,
        fill: node.fill,
        stroke: node.stroke,
        strokeWidth: node.strokeWidth,
        opacity: node.opacity,
        render: (paint) => (
          <Circle cx={node.cx} cy={node.cy} r={node.r} {...paint} />
        ),
      });
    case "text": {
      const font = resolveFont(node, fonts);
      if (!font) return null;
      const size = node.fontSize ?? 11;
      let x = node.x;
      if (node.anchor === "middle" || node.anchor === "end") {
        let width = 0;
        try {
          width = font.measureText(node.text ?? "").width;
        } catch {
          width = (node.text?.length ?? 0) * size * 0.6;
        }
        x -= node.anchor === "middle" ? width / 2 : width;
      }
      let y = node.y;
      if (node.baseline === "middle") y += size * 0.35;
      else if (node.baseline === "hanging") y += size * 0.8;
      return (
        <Text
          key={key}
          x={x}
          y={y}
          text={node.text}
          font={font}
          color={node.fill}
          opacity={node.opacity}
        />
      );
    }
    default:
      return null;
  }
}

export interface SceneSkiaProps {
  nodes: readonly SceneNode[];
  fonts?: ChartFonts;
}

/** Render a platform-neutral Scene with Skia v3 declarative primitives. */
export function SceneSkia({ nodes, fonts = NATIVE_CHART_FONTS }: SceneSkiaProps) {
  return (
    <>
      {nodes.map((node, index) => renderNode(node, `n-${index}`, fonts))}
    </>
  );
}
