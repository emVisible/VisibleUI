import type { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Switch as NativeSwitch,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useNativeTheme } from "../theme";
import { textOf, useControllableState } from "../internal";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

/**
 * Binary setting switch. The whole row is the switch (role="switch"), so the
 * touch target is always ≥44pt / ≥48dp; the native Switch is the visual.
 */
export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  label,
  description,
  style,
  testID,
  accessibilityLabel,
}: SwitchProps) {
  const t = useNativeTheme();
  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const labelSize = t.typography.size.base;
  const descSize = t.typography.size.md;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? textOf(label)}
      accessibilityHint={textOf(description)}
      accessibilityState={{ checked: isChecked, disabled }}
      disabled={disabled}
      onPress={() => setChecked(!isChecked)}
      style={[
        styles.row,
        {
          minHeight: t.minTouchTarget,
          gap: t.spacing[3],
          opacity: disabled ? 0.72 : 1,
        },
        style,
      ]}
    >
      {label != null || description != null ? (
        <View style={{ flex: 1, gap: 2 }}>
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
      ) : (
        <View style={{ flex: 1 }} />
      )}
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{
          minWidth: t.minTouchTarget,
          minHeight: t.minTouchTarget,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <NativeSwitch
          value={isChecked}
          disabled={disabled}
          pointerEvents="none"
          accessible={false}
          onValueChange={setChecked}
          trackColor={{ false: t.colors.borderControl, true: t.colors.accentDefault }}
          thumbColor={isChecked ? t.colors.accentOn : t.colors.bgRaised}
          ios_backgroundColor={t.colors.borderStrong}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
