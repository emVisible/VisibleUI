import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useNativeTheme } from "../theme";
import { buttonMetrics, buttonPalette, type NativeButtonSize, type NativeButtonVariant } from "./_button";

export type ButtonVariant = NativeButtonVariant;
export type ButtonSize = NativeButtonSize;

export interface ButtonProps extends Omit<PressableProps, "children" | "style" | "disabled"> {
  /** Visual weight of the action. @default "primary" */
  variant?: ButtonVariant;
  /** Control height: sm / md use the platform touch target, lg adds 8. @default "md" */
  size?: ButtonSize;
  /** Shows a native spinner, disables press and marks accessibilityState.busy. */
  loading?: boolean;
  /** Decorative node before the label (hidden from assistive tech). */
  iconStart?: ReactNode;
  /** Decorative node after the label (hidden from assistive tech). */
  iconEnd?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  /** Optional style override for the Pressable container. */
  style?: StyleProp<ViewStyle>;
  /** Optional style override for the label Text. */
  labelStyle?: StyleProp<TextStyle>;
}

/**
 * Native action button. Touch target is ≥44pt (iOS) / ≥48dp (Android) for
 * every size; focus/pressed feedback uses the shared token palette.
 */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  iconStart,
  iconEnd,
  fullWidth = false,
  disabled = false,
  children,
  style,
  labelStyle,
  accessibilityLabel,
  accessibilityState,
  ...rest
}: ButtonProps) {
  const t = useNativeTheme();
  const metrics = buttonMetrics(t, size, false);
  const isDisabled = disabled || loading;
  const label =
    typeof children === "string" || typeof children === "number" ? String(children) : undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ ...accessibilityState, disabled: isDisabled, busy: loading || undefined }}
      disabled={isDisabled}
      {...rest}
      style={({ pressed }) => {
        const palette = buttonPalette(t, variant, pressed, isDisabled);
        return [
          styles.base,
          {
            minHeight: metrics.height,
            minWidth: t.minTouchTarget,
            paddingHorizontal: fullWidth ? t.spacing[4] : metrics.paddingHorizontal,
            gap: metrics.gap,
            backgroundColor: palette.backgroundColor,
            borderColor: palette.borderColor,
            borderRadius: t.radius.none,
            borderWidth: t.hairlineWidth,
            alignSelf: fullWidth ? "stretch" : "flex-start",
            justifyContent: "center",
          },
          style,
        ];
      }}
    >
      {({ pressed }) => {
        const palette = buttonPalette(t, variant, pressed, isDisabled);
        return (
          <>
            {loading ? (
              <ActivityIndicator
                size="small"
                color={palette.color}
                accessibilityElementsHidden
                importantForAccessibility="no"
              />
            ) : iconStart != null ? (
              <View
                style={styles.icon}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                {iconStart}
              </View>
            ) : null}
            {children != null && children !== false ? (
              <Text
                numberOfLines={1}
                style={[
                  {
                    color: palette.color,
                    fontFamily: t.font.sans,
                    fontSize: metrics.fontSize,
                    fontWeight: "500",
                    lineHeight: Math.round(metrics.fontSize * t.typography.leading.snug),
                    flexShrink: 1,
                  },
                  labelStyle,
                ]}
              >
                {children}
              </Text>
            ) : null}
            {!loading && iconEnd != null ? (
              <View
                style={styles.icon}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                {iconEnd}
              </View>
            ) : null}
          </>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
});
