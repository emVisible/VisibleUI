import { useMemo } from "react";
import type { ReactNode } from "react";
import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";
import { useNativeTheme } from "../theme";
import { FieldContext } from "./_field";

export interface FieldProps {
  /** Visible label; also used as the accessible name of a nested TextField/TextArea. */
  label?: ReactNode;
  /** Helper text shown below the control when there is no error. */
  description?: ReactNode;
  /** Error message; sets invalid state and renders with role="alert". */
  error?: ReactNode;
  /** Visual required marker (pair with required on the control). */
  required?: boolean;
  disabled?: boolean;
  /** Explicit invalid state when no error message is shown yet. */
  invalid?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Field shell for native forms: renders label → control → description/error
 * and shares label/error/disabled state with a nested TextField or TextArea.
 */
export function Field({
  label,
  description,
  error,
  required = false,
  disabled = false,
  invalid,
  children,
  style,
  testID,
}: FieldProps) {
  const t = useNativeTheme();
  const isInvalid = invalid ?? Boolean(error);
  const context = useMemo(
    () => ({ label, description, error, required, disabled, invalid: isInvalid }),
    [label, description, error, required, disabled, isInvalid]
  );
  return (
    <FieldContext.Provider value={context}>
      <View testID={testID} style={[{ gap: t.spacing[2], opacity: disabled ? 0.72 : 1 }, style]}>
        {label != null ? <FieldLabel required={required}>{label}</FieldLabel> : null}
        {children}
        {description != null && !error ? (
          <FieldDescription>{description}</FieldDescription>
        ) : null}
        {error != null ? <FieldError>{error}</FieldError> : null}
      </View>
    </FieldContext.Provider>
  );
}

export interface FieldLabelProps {
  children?: ReactNode;
  required?: boolean;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

export function FieldLabel({ children, required = false, style, testID }: FieldLabelProps) {
  const t = useNativeTheme();
  const fontSize = t.typography.size.base;
  return (
    <Text
      testID={testID}
      style={[
        {
          color: t.colors.fgPrimary,
          fontFamily: t.font.sans,
          fontSize,
          fontWeight: "500",
          lineHeight: Math.round(fontSize * t.typography.leading.snug),
        },
        style,
      ]}
    >
      {children}
      {required ? (
        <Text style={{ color: t.colors.statusDangerFg }}> *</Text>
      ) : null}
    </Text>
  );
}

export interface FieldTextProps {
  children?: ReactNode;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

export function FieldDescription({ children, style, testID }: FieldTextProps) {
  const t = useNativeTheme();
  const fontSize = t.typography.size.md;
  return (
    <Text
      testID={testID}
      style={[
        {
          color: t.colors.fgSecondary,
          fontFamily: t.font.sans,
          fontSize,
          lineHeight: Math.round(fontSize * t.typography.leading.normal),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function FieldError({ children, style, testID }: FieldTextProps) {
  const t = useNativeTheme();
  const fontSize = t.typography.size.md;
  return (
    <Text
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        {
          color: t.colors.statusDangerFg,
          fontFamily: t.font.sans,
          fontSize,
          lineHeight: Math.round(fontSize * t.typography.leading.normal),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export const fieldStyles = StyleSheet.create({});
