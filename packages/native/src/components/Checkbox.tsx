import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { useNativeTheme } from "../theme";
import { textOf, useControllableState } from "../internal";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Mixed visual + accessibility state; pressing selects the checkbox. */
  indeterminate?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

/**
 * Square checkbox with a 44pt / 48dp row hit area. Controlled or uncontrolled
 * via `checked` / `defaultChecked`; the whole row toggles.
 */
export function Checkbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  disabled = false,
  label,
  description,
  style,
  testID,
  accessibilityLabel,
}: CheckboxProps) {
  const t = useNativeTheme();
  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const state = indeterminate ? "mixed" : isChecked;
  const active = isChecked || indeterminate;
  const boxBg = active ? (disabled ? t.colors.bgSubtle : t.colors.accentDefault) : "transparent";
  const boxBorder = disabled
    ? t.colors.borderSubtle
    : active
      ? t.colors.accentDefault
      : t.colors.borderControl;
  const markColor = disabled ? t.colors.fgDisabled : t.colors.accentOn;
  const labelSize = t.typography.size.base;
  const descSize = t.typography.size.md;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel ?? textOf(label)}
      accessibilityHint={textOf(description)}
      accessibilityState={{ checked: state, disabled }}
      disabled={disabled}
      onPress={() => setChecked(indeterminate ? true : !isChecked)}
      style={[
        styles.row,
        { minHeight: t.minTouchTarget, gap: t.spacing[3], opacity: disabled ? 0.72 : 1 },
        style,
      ]}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{
          width: t.spacing[5],
          height: t.spacing[5],
          borderWidth: t.hairlineWidth,
          borderColor: boxBorder,
          backgroundColor: boxBg,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {active ? (
          <Text
            style={{
              color: markColor,
              fontSize: 13,
              lineHeight: 15,
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            {indeterminate && !isChecked ? "–" : "✓"}
          </Text>
        ) : null}
      </View>
      {label != null || description != null ? (
        <View style={{ flexShrink: 1, gap: 2 }}>
          {label != null ? (
            <Text
              style={{
                color: disabled ? t.colors.fgDisabled : t.colors.fgPrimary,
                fontSize: labelSize,
                lineHeight: Math.round(labelSize * t.typography.leading.normal),
              }}
            >
              {label}
            </Text>
          ) : null}
          {description != null ? (
            <Text
              style={{
                color: disabled ? t.colors.fgDisabled : t.colors.fgSecondary,
                fontSize: descSize,
                lineHeight: Math.round(descSize * t.typography.leading.normal),
              }}
            >
              {description}
            </Text>
          ) : null}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
});
