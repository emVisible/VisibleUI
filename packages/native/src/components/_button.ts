import type { NativeThemeValue } from "../theme";

export type NativeButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type NativeButtonSize = "sm" | "md" | "lg";

export function buttonPalette(
  t: NativeThemeValue,
  variant: NativeButtonVariant,
  pressed: boolean,
  disabled: boolean
): { backgroundColor: string; borderColor: string; color: string } {
  const c = t.colors;
  if (disabled) {
    return {
      backgroundColor: "transparent",
      borderColor: c.borderSubtle,
      color: c.fgDisabled,
    };
  }
  switch (variant) {
    case "secondary":
      return {
        backgroundColor: pressed ? c.bgHover : "transparent",
        borderColor: pressed ? c.borderStrong : c.borderDefault,
        color: c.fgPrimary,
      };
    case "ghost":
      return {
        backgroundColor: pressed ? c.bgHover : "transparent",
        borderColor: "transparent",
        color: pressed ? c.fgPrimary : c.fgSecondary,
      };
    case "danger":
      return {
        backgroundColor: pressed ? c.statusDangerSoft : "transparent",
        borderColor: pressed ? c.statusDangerFg : c.statusDangerBorder,
        color: c.statusDangerFg,
      };
    case "primary":
    default:
      return {
        backgroundColor: pressed ? c.accentActive : c.accentDefault,
        borderColor: pressed ? c.accentActive : c.accentDefault,
        color: c.accentOn,
      };
  }
}

export function buttonMetrics(
  t: NativeThemeValue,
  size: NativeButtonSize,
  iconOnly: boolean
): {
  height: number;
  paddingHorizontal: number;
  fontSize: number;
  gap: number;
} {
  const sizeMap: Record<NativeButtonSize, number> = {
    sm: t.minTouchTarget,
    md: t.minTouchTarget,
    lg: t.minTouchTarget + 8,
  };
  const paddingMap: Record<NativeButtonSize, number> = {
    sm: t.spacing[3],
    md: t.spacing[4],
    lg: t.spacing[5],
  };
  const fontSizeMap: Record<NativeButtonSize, number> = {
    sm: t.typography.size.md,
    md: t.typography.size.base,
    lg: t.typography.size.lg,
  };
  return {
    height: sizeMap[size],
    paddingHorizontal: iconOnly ? 0 : paddingMap[size],
    fontSize: fontSizeMap[size],
    gap: t.spacing[2],
  };
}
