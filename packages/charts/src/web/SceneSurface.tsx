import { useLayoutEffect, useMemo, useRef } from "react";
import type { ChartFonts, ChartPalette, SceneNode } from "../core/types";
import { chooseRenderer, type ChartRenderer } from "./renderer";
import { paintSceneToCanvas } from "./SceneCanvas";
import { SceneSvg } from "./SceneSvg";

export interface SceneSurfaceProps {
  scene: readonly SceneNode[];
  overlay?: readonly SceneNode[];
  width: number;
  height: number;
  palette: ChartPalette;
  fonts: ChartFonts;
  /** Renderer override; `auto` chooses SVG for small scenes, Canvas for dense ones. */
  renderer?: ChartRenderer;
  className?: string;
}

function useCanvasPaint(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  scene: readonly SceneNode[] | undefined,
  width: number,
  height: number,
  fonts: ChartFonts,
  enabled: boolean
) {
  useLayoutEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.getContext !== "function") return;
    const dpr =
      typeof window !== "undefined" ? Math.min(2, window.devicePixelRatio || 1) : 1;
    const pixelWidth = Math.max(1, Math.round(width * dpr));
    const pixelHeight = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintSceneToCanvas(ctx, scene ?? [], width, height, { fonts });
  }, [canvasRef, scene, width, height, fonts, enabled]);
}

/**
 * Scene renderer for web: SVG for small/static charts, Canvas 2D for dense
 * charts. Overlay scenes (crosshair, active markers) paint on a separate
 * layer, so hover/keyboard changes never repaint the base scene.
 */
export function SceneSurface({
  scene,
  overlay,
  width,
  height,
  palette: _palette,
  fonts,
  renderer = "auto",
  className,
}: SceneSurfaceProps) {
  const resolved = useMemo(
    () => chooseRenderer(scene, renderer, overlay ?? []),
    [scene, renderer, overlay]
  );
  const baseRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const hasOverlay = Boolean(overlay && overlay.length > 0);
  useCanvasPaint(baseRef, scene, width, height, fonts, resolved === "canvas");
  useCanvasPaint(overlayRef, overlay ?? [], width, height, fonts, resolved === "canvas" && hasOverlay);

  if (resolved === "svg") {
    return (
      <div
        className={className ? `vis-chart__surface ${className}` : "vis-chart__surface"}
        data-renderer="svg"
        style={{ width, height }}
      >
        <SceneSvg scene={scene} overlay={overlay} width={width} height={height} />
      </div>
    );
  }

  return (
    <div
      className={className ? `vis-chart__surface ${className}` : "vis-chart__surface"}
      data-renderer="canvas"
      style={{ width, height }}
    >
      <canvas
        ref={baseRef}
        className="vis-chart__canvas"
        style={{ width, height }}
        aria-hidden="true"
      />
      {hasOverlay ? (
        <canvas
          ref={overlayRef}
          className="vis-chart__canvas vis-chart__canvas--overlay"
          style={{ width, height }}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
