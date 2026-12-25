import type { ChartFonts, SceneNode } from "../core/types";
import { toCanvasRadians } from "../shared/geometry";

export interface PaintSceneOptions {
  fonts: ChartFonts;
}

function applyOpacity(ctx: CanvasRenderingContext2D, opacity: number | undefined): void {
  if (opacity != null) ctx.globalAlpha *= Math.max(0, Math.min(1, opacity));
}

function paintNode(
  ctx: CanvasRenderingContext2D,
  node: SceneNode,
  fonts: ChartFonts
): void {
  switch (node.kind) {
    case "group": {
      ctx.save();
      if (node.opacity != null) ctx.globalAlpha *= Math.max(0, Math.min(1, node.opacity));
      if (node.clip) {
        ctx.beginPath();
        ctx.rect(node.clip.x, node.clip.y, node.clip.width, node.clip.height);
        ctx.clip();
      }
      for (const child of node.children) paintNode(ctx, child, fonts);
      ctx.restore();
      return;
    }
    case "rect": {
      ctx.save();
      applyOpacity(ctx, node.opacity);
      if (node.fill) {
        ctx.fillStyle = node.fill;
        ctx.fillRect(node.x, node.y, node.width, node.height);
      }
      if (node.stroke) {
        ctx.strokeStyle = node.stroke;
        ctx.lineWidth = node.strokeWidth ?? 1;
        ctx.strokeRect(node.x, node.y, node.width, node.height);
      }
      ctx.restore();
      return;
    }
    case "line": {
      ctx.save();
      applyOpacity(ctx, node.opacity);
      ctx.strokeStyle = node.stroke;
      ctx.lineWidth = node.strokeWidth ?? 1;
      ctx.setLineDash(node.dash ? [...node.dash] : []);
      ctx.beginPath();
      ctx.moveTo(node.x1, node.y1);
      ctx.lineTo(node.x2, node.y2);
      ctx.stroke();
      ctx.restore();
      return;
    }
    case "polyline": {
      if (node.points.length === 0) return;
      ctx.save();
      applyOpacity(ctx, node.opacity);
      ctx.strokeStyle = node.stroke;
      ctx.lineWidth = node.strokeWidth ?? 1;
      ctx.lineJoin = "miter";
      ctx.lineCap = "butt";
      ctx.setLineDash(node.dash ? [...node.dash] : []);
      ctx.beginPath();
      node.points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();
      ctx.restore();
      return;
    }
    case "polygon": {
      if (node.points.length === 0) return;
      ctx.save();
      applyOpacity(ctx, node.opacity);
      ctx.beginPath();
      node.points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.closePath();
      if (node.fill) {
        ctx.fillStyle = node.fill;
        ctx.fill();
      }
      if (node.stroke) {
        ctx.strokeStyle = node.stroke;
        ctx.lineWidth = node.strokeWidth ?? 1;
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    case "arc": {
      const sweep = node.endAngle - node.startAngle;
      if (sweep <= 0 || node.outerRadius <= 0) return;
      ctx.save();
      applyOpacity(ctx, node.opacity);
      ctx.beginPath();
      ctx.arc(
        node.cx,
        node.cy,
        node.outerRadius,
        toCanvasRadians(node.startAngle),
        toCanvasRadians(node.endAngle),
        false
      );
      if (node.innerRadius > 0) {
        ctx.arc(
          node.cx,
          node.cy,
          node.innerRadius,
          toCanvasRadians(node.endAngle),
          toCanvasRadians(node.startAngle),
          true
        );
      } else {
        ctx.lineTo(node.cx, node.cy);
      }
      ctx.closePath();
      ctx.fillStyle = node.fill;
      ctx.fill();
      if (node.stroke) {
        ctx.strokeStyle = node.stroke;
        ctx.lineWidth = node.strokeWidth ?? 1;
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    case "circle": {
      ctx.save();
      applyOpacity(ctx, node.opacity);
      ctx.beginPath();
      ctx.arc(node.cx, node.cy, node.r, 0, Math.PI * 2);
      if (node.fill) {
        ctx.fillStyle = node.fill;
        ctx.fill();
      }
      if (node.stroke) {
        ctx.strokeStyle = node.stroke;
        ctx.lineWidth = node.strokeWidth ?? 1;
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    case "text": {
      ctx.save();
      applyOpacity(ctx, node.opacity);
      const family =
        node.font === "mono" ? fonts.mono : node.font === "serif" ? fonts.serif : fonts.sans;
      const weight = node.fontWeight ?? 400;
      const size = node.fontSize ?? 11;
      ctx.font = `${weight} ${size}px ${family}`;
      ctx.fillStyle = node.fill;
      ctx.textAlign =
        node.anchor === "middle" ? "center" : node.anchor === "end" ? "right" : "left";
      ctx.textBaseline =
        node.baseline === "middle" ? "middle" : node.baseline === "hanging" ? "hanging" : "alphabetic";
      ctx.fillText(node.text, node.x, node.y);
      ctx.restore();
      return;
    }
    default:
      return;
  }
}

/**
 * Paint a Scene onto a Canvas 2D context in CSS pixel coordinates.
 * The caller owns DPR scaling and canvas sizing.
 */
export function paintSceneToCanvas(
  ctx: CanvasRenderingContext2D,
  scene: readonly SceneNode[],
  width: number,
  height: number,
  options: PaintSceneOptions
): void {
  ctx.clearRect(0, 0, width, height);
  for (const node of scene) paintNode(ctx, node, options.fonts);
}
