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

export interface TextAreaProps
  extends Omit<TextInputProps, "style" | "editable" | "placeholderTextColor" | "multiline"> {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<TextStyle>;
}

/** Multiline native input sharing TextField's label/description/error shell. */
type TextAreaInstance = ComponentRef<typeof TextInput>;
export const TextArea: ForwardRefExoticComponent<TextAreaProps & RefAttributes<TextAreaInstance>> = forwardRef<TextAreaInstance, TextAreaProps>(function TextArea(
  {
    label,
    description,
    error,
    invalid,
    required,
    disabled,
    containerStyle,
    style,
    numberOfLines = 4,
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
  const fontSize = t.typography.size.base;
  const borderColor = field.invalid
    ? t.colors.statusDangerFg
    : focused
      ? t.colors.accentDefault
      : t.colors.borderControl;

  const control = (
    <View
      style={[
        {
          minHeight: t.spacing[16] + t.spacing[8],
          paddingHorizontal: t.spacing[3],
          paddingVertical: t.spacing[3],
          backgroundColor: t.colors.bgRaised,
          borderColor,
          borderWidth: t.hairlineWidth,
          borderRadius: t.radius.none,
          opacity: field.disabled ? 0.72 : 1,
        },
        containerStyle,
      ]}
    >
      <TextInput
        ref={ref}
        multiline
        numberOfLines={numberOfLines}
        textAlignVertical="top"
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
            padding: 0,
            color: t.colors.fgPrimary,
            fontFamily: t.font.sans,
            fontSize,
            lineHeight: Math.round(fontSize * t.typography.leading.normal),
          },
          style,
        ]}
      />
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
