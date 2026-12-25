import { View, type StyleProp, type ViewStyle } from "react-native";
import { useNativeTheme } from "../theme";

export interface SeparatorProps {
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** Decorative rules are removed from the accessibility tree. @default false */
  decorative?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** Hairline rule using the physical device hairline width. */
export function Separator({
  orientation = "horizontal",
  decorative = false,
  style,
  testID,
}: SeparatorProps) {
  const t = useNativeTheme();
  return (
    <View
      testID={testID}
      accessible={!decorative}
      accessibilityLabel={decorative ? undefined : "separator"}
      style={[
        {
          backgroundColor: t.colors.borderSubtle,
          flexShrink: 0,
          ...(orientation === "horizontal"
            ? { height: t.hairlineWidth, alignSelf: "stretch" }
            : { width: t.hairlineWidth, alignSelf: "stretch" }),
        },
        style,
      ]}
    />
  );
}
