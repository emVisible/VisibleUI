import { buildSceneStats } from "../core/scene";
import type { SceneNode } from "../core/types";

export type ChartRenderer = "auto" | "svg" | "canvas";

/**
 * Estimated SVG element/point budget. Above this, the Canvas 2D renderer is
 * used to avoid thousands of DOM nodes. The default is validated by the
 * benchmark recorded in docs/internal/research/charts-perf — tune with evidence only.
 */
export const SVG_PRIMITIVE_BUDGET = 600;

export function chooseRenderer(
  scene: readonly SceneNode[],
  requested: ChartRenderer = "auto",
  overlay: readonly SceneNode[] = []
): "svg" | "canvas" {
  if (requested === "svg" || requested === "canvas") return requested;
  const base = buildSceneStats(scene);
  const extra = overlay.length > 0 ? buildSceneStats(overlay) : { nodes: 0, points: 0 };
  return base.nodes + base.points + extra.nodes + extra.points > SVG_PRIMITIVE_BUDGET
    ? "canvas"
    : "svg";
}
