import type { ReactNode } from "react";
import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";
import { useNativeTheme } from "../theme";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps {
  /** Inner padding. @default "md" */
  padding?: CardPadding;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** Flat hairline-bordered surface; elevation = surface step + border. */
export function Card({ padding = "md", children, style, testID }: CardProps) {
  const t = useNativeTheme();
  const paddingMap: Record<CardPadding, number> = {
    none: 0,
    sm: t.spacing[3],
    md: t.spacing[4],
    lg: t.spacing[6],
  };
  return (
    <View
      testID={testID}
      style={[
        {
          backgroundColor: t.colors.bgSurface,
          borderColor: t.colors.borderSubtle,
          borderWidth: t.hairlineWidth,
          borderRadius: t.radius.none,
          padding: paddingMap[padding],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface CardSectionProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function CardHeader({ children, style, testID }: CardSectionProps) {
  const t = useNativeTheme();
  return (
    <View testID={testID} style={[{ gap: t.spacing[1], marginBottom: t.spacing[3] }, style]}>
      {children}
    </View>
  );
}

export interface CardTitleProps extends CardSectionProps {
  /** Heading semantics for assistive technology. @default true */
  heading?: boolean;
  level?: 2 | 3 | 4;
}

export function CardTitle({ children, style, testID, heading = true, level = 3 }: CardTitleProps) {
  const t = useNativeTheme();
  const fontSize = t.typography.size.xl;
  return (
    <Text
      testID={testID}
      accessibilityRole={heading ? "header" : undefined}
      style={[
        {
          color: t.colors.fgPrimary,
          fontFamily: t.font.serif,
          fontSize,
          fontWeight: "500",
          lineHeight: Math.round(fontSize * t.typography.leading.snug),
        },
        style as StyleProp<TextStyle>,
      ]}
    >
      {children}
    </Text>
  );
}

export function CardDescription({ children, style, testID }: CardSectionProps) {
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
        style as StyleProp<TextStyle>,
      ]}
    >
      {children}
    </Text>
  );
}

export function CardContent({ children, style, testID }: CardSectionProps) {
  return (
    <View testID={testID} style={style}>
      {children}
    </View>
  );
}

export function CardFooter({ children, style, testID }: CardSectionProps) {
  const t = useNativeTheme();
  return (
    <View
      testID={testID}
      style={[
        { flexDirection: "row", flexWrap: "wrap", gap: t.spacing[2], marginTop: t.spacing[4] },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export const cardStyles = StyleSheet.create({});
