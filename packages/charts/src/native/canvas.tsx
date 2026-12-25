import { useEffect, useState } from "react";
import { AppState, Text, View } from "react-native";
import { Canvas, Skia } from "react-native-skia";
import type { ChartFonts, ChartPalette, SceneNode } from "../core/types";
import { chartStrings } from "../shared/labels";
import { SceneSkia } from "./scene";

/** Probe Skia v3 GPU availability once on mount (false on unsupported devices). */
export function useSkiaAvailable(): boolean {
  const [available, setAvailable] = useState(true);
  useEffect(() => {
    let ok = true;
    try {
      ok = Skia?.gpu?.isAvailable !== false;
    } catch {
      ok = false;
    }
    setAvailable(ok);
  }, []);
  return available;
}

/** Pause Canvas rendering while the app is backgrounded / inactive. */
export function useAppActive(): boolean {
  const [active, setActive] = useState(() => {
    const current = AppState?.currentState;
    return current !== "background" && current !== "inactive";
  });
  useEffect(() => {
    const subscription = AppState?.addEventListener?.("change", (state: string) => {
      setActive(state === "active");
    });
    return () => subscription?.remove?.();
  }, []);
  return active;
}

export interface ChartCanvasProps {
  width: number;
  height: number;
  base: readonly SceneNode[];
  overlay?: readonly SceneNode[];
  fonts: ChartFonts;
  palette: ChartPalette;
  locale?: string;
}

/**
 * Single Skia v3 Canvas host for native charts: renders static + overlay
 * scenes, pauses while the app is inactive and degrades to an accessible
 * message when the device cannot create a Graphite/WebGPU surface.
 */
export function ChartCanvas({
  width,
  height,
  base,
  overlay,
  fonts,
  palette,
  locale,
}: ChartCanvasProps) {
  const available = useSkiaAvailable();
  const active = useAppActive();
  if (!available) {
    const strings = chartStrings(locale);
    return (
      <View
        accessible
        accessibilityRole="alert"
        accessibilityLabel={strings.unsupported}
        style={{
          width,
          height,
          minHeight: 96,
          padding: 12,
          justifyContent: "center",
          backgroundColor: palette.background,
        }}
      >
        <Text
          style={{
            color: palette.labelMuted,
            fontFamily: "monospace",
            fontSize: 12,
            lineHeight: 18,
            textAlign: "center",
          }}
        >
          {strings.unsupported}
        </Text>
      </View>
    );
  }
  return (
    <Canvas pointerEvents="none" style={{ width, height }}>
      {active ? (
        <>
          <SceneSkia nodes={base} fonts={fonts} />
          {overlay && overlay.length > 0 ? <SceneSkia nodes={overlay} fonts={fonts} /> : null}
        </>
      ) : null}
    </Canvas>
  );
}
