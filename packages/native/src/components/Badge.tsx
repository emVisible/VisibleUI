import type { ReactNode } from "react";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { useNativeTheme } from "../theme";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  /** @default "neutral" */
  tone?: BadgeTone;
  /** @default "sm" */
  size?: BadgeSize;
  /** Leading square dot in the current text color. */
  dot?: boolean;
  /** Decorative icon; hidden from assistive technology. */
  icon?: ReactNode;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

/** Square mono metadata tag. Colors map one-to-one to the Web Badge tones. */
export function Badge({
  tone = "neutral",
  size = "sm",
  dot = false,
  icon,
  children,
  style,
  testID,
  accessibilityLabel,
}: BadgeProps) {
  const t = useNativeTheme();
  const c = t.colors;
  const tones: Record<BadgeTone, { bg: string; border: string; fg: string }> = {
    neutral: { bg: c.bgSubtle, border: c.borderDefault, fg: c.fgSecondary },
    accent: { bg: c.accentSoft, border: c.accentBorder, fg: c.accentFg },
    success: { bg: c.statusSuccessSoft, border: c.statusSuccessBorder, fg: c.statusSuccessFg },
    warning: { bg: c.statusWarningSoft, border: c.statusWarningBorder, fg: c.statusWarningFg },
    danger: { bg: c.statusDangerSoft, border: c.statusDangerBorder, fg: c.statusDangerFg },
    info: { bg: c.statusInfoSoft, border: c.statusInfoBorder, fg: c.statusInfoFg },
  };
  const toneColors = tones[tone];
  const fontSize = size === "md" ? t.typography.size.md : t.typography.size.xs;
  const height = size === "md" ? 24 : 20;
  const paddingX = size === "md" ? t.spacing[3] : t.spacing[2];

  const label =
    accessibilityLabel ??
    (typeof children === "string" || typeof children === "number" ? String(children) : undefined);

  return (
    <View
      testID={testID}
      accessible={label != null}
      accessibilityLabel={label}
      style={[
        styles.base,
        {
          minHeight: height,
          paddingHorizontal: paddingX,
          backgroundColor: toneColors.bg,
          borderColor: toneColors.border,
          borderWidth: t.hairlineWidth,
          borderRadius: t.radius.none,
          gap: t.spacing[1],
        },
        style,
      ]}
    >
      {dot ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={[styles.dot, { backgroundColor: toneColors.fg }]}
        />
      ) : null}
      {icon != null ? (
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {icon}
        </View>
      ) : null}
      {children != null && children !== false ? (
        <Text
          numberOfLines={1}
          style={{
            color: toneColors.fg,
            fontFamily: t.font.mono,
            fontSize,
            fontWeight: "500",
            letterSpacing: 0.3,
            lineHeight: Math.round(fontSize * t.typography.leading.normal),
          }}
        >
          {children}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  dot: {
    width: 6,
    height: 6,
  },
});
