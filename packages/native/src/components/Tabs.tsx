import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";
import { useNativeTheme } from "../theme";
import { textOf, useControllableState } from "../internal";

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(component: string): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error(`${component} must be used inside <Tabs>.`);
  return ctx;
}

export interface TabsProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function Tabs({ value, defaultValue = "", onValueChange, children, style, testID }: TabsProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const context = useMemo(() => ({ value: current, setValue: setCurrent }), [current, setCurrent]);
  return (
    <TabsContext.Provider value={context}>
      <View testID={testID} style={style}>
        {children}
      </View>
    </TabsContext.Provider>
  );
}

export interface TabsListProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export function TabsList({ children, style, testID, accessibilityLabel }: TabsListProps) {
  const t = useNativeTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
      <View
        testID={testID}
        accessibilityRole="tablist"
        accessibilityLabel={accessibilityLabel}
        style={[
          styles.list,
          { borderBottomColor: t.colors.borderSubtle, borderBottomWidth: t.hairlineWidth },
          style,
        ]}
      >
        {children}
      </View>
    </ScrollView>
  );
}

export interface TabsTriggerProps {
  value: string;
  children?: ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
}

export function TabsTrigger({ value, children, disabled = false, style, textStyle, testID }: TabsTriggerProps) {
  const t = useNativeTheme();
  const tabs = useTabs("TabsTrigger");
  const selected = tabs.value === value;
  const fontSize = t.typography.size.base;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="tab"
      accessibilityLabel={textOf(children)}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => tabs.setValue(value)}
      style={[
        {
          minHeight: t.minTouchTarget,
          paddingHorizontal: t.spacing[3],
          justifyContent: "center",
          borderBottomWidth: 2,
          borderBottomColor: selected ? t.colors.accentDefault : "transparent",
          opacity: disabled ? 0.72 : 1,
        },
        style,
      ]}
    >
      <Text
        style={[
          {
            color: selected ? t.colors.fgPrimary : t.colors.fgSecondary,
            fontFamily: t.font.sans,
            fontSize,
            fontWeight: selected ? "500" : "400",
            lineHeight: Math.round(fontSize * t.typography.leading.snug),
          },
          textStyle,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

export interface TabsContentProps {
  value: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function TabsContent({ value, children, style, testID }: TabsContentProps) {
  const t = useNativeTheme();
  const tabs = useTabs("TabsContent");
  if (tabs.value !== value) return null;
  return (
    <View testID={testID} style={[{ paddingTop: t.spacing[4] }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
});
