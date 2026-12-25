import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useNativeTheme } from "../theme";
import { buttonPalette, type NativeButtonVariant } from "./_button";

export type IconButtonVariant = NativeButtonVariant;
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends Omit<PressableProps, "children" | "style" | "disabled"> {
  /** Required accessible name — icon-only buttons have no visible text. */
  label: string;
  /** Icon node; hidden from assistive technology. */
  icon: ReactNode;
  /** @default "secondary" */
  variant?: IconButtonVariant;
  /** @default "md" */
  size?: IconButtonSize;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Square icon-only action; always at least the platform touch target. */
export function IconButton({
  label,
  icon,
  variant = "secondary",
  size = "md",
  loading = false,
  disabled = false,
  style,
  accessibilityState,
  ...rest
}: IconButtonProps) {
  const t = useNativeTheme();
  const dimension =
    size === "lg" ? t.minTouchTarget + 8 : t.minTouchTarget;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ ...accessibilityState, disabled: isDisabled, busy: loading || undefined }}
      disabled={isDisabled}
      {...rest}
      style={({ pressed }) => {
        const palette = buttonPalette(t, variant, pressed, isDisabled);
        return [
          {
            width: dimension,
            height: dimension,
            minWidth: t.minTouchTarget,
            minHeight: t.minTouchTarget,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: palette.backgroundColor,
            borderColor: palette.borderColor,
            borderWidth: t.hairlineWidth,
            borderRadius: t.radius.none,
          },
          style,
        ];
      }}
    >
      {({ pressed }) => {
        const palette = buttonPalette(t, variant, pressed, isDisabled);
        return loading ? (
          <ActivityIndicator size="small" color={palette.color} />
        ) : (
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={{ alignItems: "center", justifyContent: "center" }}
          >
            {icon}
          </View>
        );
      }}
    </Pressable>
  );
}
