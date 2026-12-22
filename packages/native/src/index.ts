/**
 * @visible-ui/native — React Native theme for the unified "Visible" theme.
 *
 * Generated from the same DTCG token source as the Web packages
 * (`packages/tokens/tokens/visible.tokens.json` → `native.ts`), so colors,
 * spacing, radius, typography and motion never drift between platforms.
 */
import { nativeTheme as generated } from "@visible-ui/tokens/native";
import type { NativeTheme } from "@visible-ui/tokens/native";

export type VisibleNativeMode = "light" | "dark";
export type VisibleNativeTheme = NativeTheme;

/** Both modes, keyed by mode name. */
export const themes: Record<VisibleNativeMode, VisibleNativeTheme> = {
  light: generated.light,
  dark: generated.dark,
};

/** Alias kept for parity with the generated token module. */
export const nativeTheme = themes;

/** Returns the theme for a mode. @default "light" */
export function getNativeTheme(mode: VisibleNativeMode = "light"): VisibleNativeTheme {
  return themes[mode];
}
