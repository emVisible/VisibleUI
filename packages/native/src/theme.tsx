import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { Platform, StyleSheet, useColorScheme } from "react-native";
import { themes, type VisibleNativeMode, type VisibleNativeTheme } from "./tokens";

/**
 * Platform-safe families for the three DTCG typographic roles. Sizes,
 * weights, leading and tracking stay token-driven; this only resolves the
 * family stack to fonts that exist on iOS / Android without requiring a
 * custom font install.
 */
export const NATIVE_FONT_FAMILIES = {
  sans: undefined as string | undefined,
  serif:
    Platform.select({ ios: "Georgia", android: "serif", default: "serif" }) ?? "serif",
  mono:
    Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" }) ??
    "monospace",
} as const;

export interface NativeThemeValue {
  mode: VisibleNativeMode;
  theme: VisibleNativeTheme;
  colors: VisibleNativeTheme["colors"];
  typography: VisibleNativeTheme["typography"];
  spacing: VisibleNativeTheme["spacing"];
  radius: VisibleNativeTheme["radius"];
  motion: VisibleNativeTheme["motion"];
  /** Physical hairline (device pixel). */
  hairlineWidth: number;
  /** Minimum interactive target: 44pt iOS, 48dp Android. */
  minTouchTarget: number;
  font: { sans?: string; serif: string; mono: string };
}

export type NativeThemeMode = VisibleNativeMode | "system";

const ThemeModeContext = createContext<NativeThemeMode>("system");

/** Optional override; by default components follow the system color scheme. */
export function NativeThemeProvider({
  mode = "system",
  children,
}: {
  mode?: NativeThemeMode;
  children?: ReactNode;
}) {
  return <ThemeModeContext.Provider value={mode}>{children}</ThemeModeContext.Provider>;
}

/**
 * Resolve the active token theme. Works without a provider (follows
 * `useColorScheme`); wrap in `NativeThemeProvider` to force Light / Dark.
 */
export function useNativeTheme(): NativeThemeValue {
  const override = useContext(ThemeModeContext);
  const scheme = useColorScheme();
  const mode: VisibleNativeMode =
    override === "light" || override === "dark"
      ? override
      : scheme === "dark"
        ? "dark"
        : "light";

  return useMemo(() => {
    const theme = themes[mode];
    return {
      mode,
      theme,
      colors: theme.colors,
      typography: theme.typography,
      spacing: theme.spacing,
      radius: theme.radius,
      motion: theme.motion,
      hairlineWidth: StyleSheet.hairlineWidth,
      minTouchTarget: Platform.OS === "android" ? 48 : 44,
      font: NATIVE_FONT_FAMILIES,
    };
  }, [mode]);
}
