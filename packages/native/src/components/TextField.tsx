import { forwardRef, useState } from "react";
import type { ComponentRef, ForwardRefExoticComponent, RefAttributes } from "react";
import type { ReactNode } from "react";
import {
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useNativeTheme } from "../theme";
import { useFieldControl } from "./_field";
import { FieldDescription, FieldError, FieldLabel } from "./Field";

export interface TextFieldProps
  extends Omit<TextInputProps, "style" | "editable" | "placeholderTextColor"> {
  label?: ReactNode;
  description?: ReactNode;
  /** Error text; sets invalid styling and accessibility state. */
  error?: ReactNode;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  /** @default "md" */
  size?: "sm" | "md";
  /** Decorative node inside the control before the input. */
  leading?: ReactNode;
  /** Decorative node inside the control after the input. */
  trailing?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<TextStyle>;
}

/** Single-line native input with label, description, error and affixes. */
type TextFieldInstance = ComponentRef<typeof TextInput>;
export const TextField: ForwardRefExoticComponent<TextFieldProps & RefAttributes<TextFieldInstance>> = forwardRef<TextFieldInstance, TextFieldProps>(function TextField(
  {
    label,
    description,
    error,
    invalid,
    required,
    disabled,
    size = "md",
    leading,
    trailing,
    containerStyle,
    style,
    onFocus,
    onBlur,
    accessibilityLabel,
    accessibilityHint,
    accessibilityState,
    ...rest
  },
  ref
) {
  const t = useNativeTheme();
  const field = useFieldControl({ label, description, error, required, disabled, invalid });
  const [focused, setFocused] = useState(false);
  const fontSize = size === "sm" ? t.typography.size.md : t.typography.size.base;
  const minHeight = size === "sm" ? t.minTouchTarget : t.minTouchTarget + 4;
  const borderColor = field.invalid
    ? t.colors.statusDangerFg
    : focused
      ? t.colors.accentDefault
      : t.colors.borderControl;

  const control = (
    <View
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          gap: t.spacing[2],
          minHeight,
          paddingHorizontal: t.spacing[3],
          backgroundColor: t.colors.bgRaised,
          borderColor,
          borderWidth: t.hairlineWidth,
          borderRadius: t.radius.none,
          opacity: field.disabled ? 0.72 : 1,
        },
        containerStyle,
      ]}
    >
      {leading != null ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{ alignItems: "center", justifyContent: "center" }}
        >
          {leading}
        </View>
      ) : null}
      <TextInput
        ref={ref}
        {...rest}
        editable={!field.disabled}
        placeholderTextColor={t.colors.fgTertiary}
        selectionColor={t.colors.accentDefault}
        accessibilityLabel={accessibilityLabel ?? field.labelText}
        accessibilityHint={accessibilityHint ?? field.hint}
        accessibilityState={{ ...accessibilityState, disabled: field.disabled }}
        aria-invalid={field.invalid || undefined}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          {
            flex: 1,
            minHeight,
            paddingVertical: 0,
            color: t.colors.fgPrimary,
            fontFamily: t.font.sans,
            fontSize,
            lineHeight: Math.round(fontSize * t.typography.leading.normal),
          },
          style,
        ]}
      />
      {trailing != null ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{ alignItems: "center", justifyContent: "center" }}
        >
          {trailing}
        </View>
      ) : null}
    </View>
  );

  if (field.insideField) return control;

  return (
    <View style={{ gap: t.spacing[2], opacity: field.disabled ? 0.72 : 1 }}>
      {field.label != null ? <FieldLabel required={field.required}>{field.label}</FieldLabel> : null}
      {control}
      {field.description != null && !field.error ? (
        <FieldDescription>{field.description}</FieldDescription>
      ) : null}
      {field.error != null ? <FieldError>{field.error}</FieldError> : null}
    </View>
  );
});
