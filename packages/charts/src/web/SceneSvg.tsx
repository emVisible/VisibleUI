import { useId } from "react";
import type { CSSProperties, ReactElement } from "react";
import type { SceneNode, ScenePoint } from "../core/types";
import { arcPath } from "../shared/geometry";

type SvgProps = { key?: string };

function pointsAttr(points: readonly ScenePoint[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function fontClass(font: SceneNode & { kind: "text" }): string {
  return `vis-chart__text vis-chart__text--${font.font ?? "sans"}`;
}

function renderNode(
  node: SceneNode,
  baseId: string,
  path: string
): ReactElement | null {
  const key = `${node.key ?? "node"}-${path}`;
  switch (node.kind) {
    case "group": {
      const groupKey = `${key}`;
      if (node.clip) {
        const clipId = `${baseId}-clip-${path}`;
        return (
          <g key={groupKey} opacity={node.opacity}>
            <defs>
              <clipPath id={clipId}>
                <rect
                  x={node.clip.x}
                  y={node.clip.y}
                  width={node.clip.width}
                  height={node.clip.height}
                />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              {node.children.map((child, index) =>
                renderNode(child, baseId, `${path}-${index}`)
              )}
            </g>
          </g>
        );
      }
      return (
        <g key={groupKey} opacity={node.opacity}>
          {node.children.map((child, index) =>
            renderNode(child, baseId, `${path}-${index}`)
          )}
        </g>
      );
    }
    case "rect":
      return (
        <rect
          key={key}
          x={node.x}
          y={node.y}
          width={node.width}
          height={node.height}
          fill={node.fill ?? "none"}
          stroke={node.stroke}
          strokeWidth={node.stroke ? node.strokeWidth ?? 1 : undefined}
          opacity={node.opacity}
        />
      );
    case "line":
      return (
        <line
          key={key}
          x1={node.x1}
          y1={node.y1}
          x2={node.x2}
          y2={node.y2}
          stroke={node.stroke}
          strokeWidth={node.strokeWidth ?? 1}
          strokeDasharray={node.dash?.join(" ")}
          opacity={node.opacity}
        />
      );
    case "polyline":
      return (
        <polyline
          key={key}
          points={pointsAttr(node.points)}
          fill="none"
          stroke={node.stroke}
          strokeWidth={node.strokeWidth ?? 1}
          strokeDasharray={node.dash?.join(" ")}
          strokeLinejoin="miter"
          strokeLinecap="butt"
          opacity={node.opacity}
        />
      );
    case "polygon":
      return (
        <polygon
          key={key}
          points={pointsAttr(node.points)}
          fill={node.fill}
          stroke={node.stroke}
          strokeWidth={node.stroke ? node.strokeWidth ?? 1 : undefined}
          opacity={node.opacity}
        />
      );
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
      return (
        <path
          key={key}
          d={d}
          fill={node.fill}
          stroke={node.stroke}
          strokeWidth={node.stroke ? node.strokeWidth ?? 1 : undefined}
          opacity={node.opacity}
        />
      );
    }
    case "circle":
      return (
        <circle
          key={key}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill={node.fill ?? "none"}
          stroke={node.stroke}
          strokeWidth={node.stroke ? node.strokeWidth ?? 1 : undefined}
          opacity={node.opacity}
        />
      );
    case "text": {
      const style: CSSProperties = {
        fontFamily:
          node.font === "mono"
            ? "var(--vis-font-family-mono, ui-monospace, monospace)"
            : node.font === "serif"
              ? "var(--vis-font-family-serif, serif)"
              : "var(--vis-font-family-sans, sans-serif)",
      };
      return (
        <text
          key={key}
          className={fontClass(node)}
          x={node.x}
          y={node.y}
          fill={node.fill}
          fontSize={node.fontSize ?? 11}
          fontWeight={node.fontWeight ?? 400}
          textAnchor={node.anchor ?? "start"}
          dominantBaseline={
            node.baseline === "middle"
              ? "central"
              : node.baseline === "hanging"
                ? "hanging"
                : "auto"
          }
          opacity={node.opacity}
          style={style}
        >
          {node.text}
        </text>
      );
    }
    default:
      return null;
  }
}

/**
 * Translate a platform-neutral Scene to SVG elements.
 * Clip ids are scoped per scene instance (SSR-safe via useId).
 */
export function SceneNodes({ nodes }: { nodes: readonly SceneNode[] }): ReactElement {
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <>
      {nodes.map((node, index) => renderNode(node, baseId, String(index)))}
    </>
  );
}

export interface SceneSvgProps {
  scene: readonly SceneNode[];
  overlay?: readonly SceneNode[];
  width: number;
  height: number;
  className?: string;
  clip?: { x: number; y: number; width: number; height: number };
  label?: string;
  children?: React.ReactNode;
}

/** A complete SVG surface for a Scene (optionally clipped to the plot rect). */
export function SceneSvg({
  scene,
  overlay,
  width,
  height,
  className,
  clip,
  label,
  children,
}: SceneSvgProps) {
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `${baseId}-plot`;
  return (
    <svg
      className={className ? `vis-chart__svg ${className}` : "vis-chart__svg"}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      data-renderer="svg"
    >
      {clip ? (
        <defs>
          <clipPath id={clipId}>
            <rect x={clip.x} y={clip.y} width={clip.width} height={clip.height} />
          </clipPath>
        </defs>
      ) : null}
      <g clipPath={clip ? `url(#${clipId})` : undefined}>
        <SceneNodes nodes={scene} />
      </g>
      {overlay && overlay.length > 0 ? <SceneNodes nodes={overlay} /> : null}
      {children}
    </svg>
  );
}
