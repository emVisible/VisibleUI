import { useMemo, useRef } from "react";
import type { ReactNode } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useNativeTheme } from "../theme";
import { textOf, useControllableState, useReduceMotion } from "../internal";
import { OverlayContext, useOverlay } from "./_overlay";

export type SheetPlacement = "bottom" | "top" | "left" | "right";

export interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

export function Sheet({ open, defaultOpen = false, onOpenChange, children }: SheetProps) {
  const [current, setCurrent] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const context = useMemo(() => ({ open: current, setOpen: setCurrent }), [current, setCurrent]);
  return <OverlayContext.Provider value={context}>{children}</OverlayContext.Provider>;
}

export interface SheetTriggerProps {
  children?: ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
  accessibilityLabel?: string;
  onPress?: (event: GestureResponderEvent) => void;
}

export function SheetTrigger({
  children,
  disabled = false,
  style,
  textStyle,
  testID,
  accessibilityLabel,
  onPress,
}: SheetTriggerProps) {
  const t = useNativeTheme();
  const sheet = useOverlay("SheetTrigger");
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? textOf(children)}
      accessibilityState={{ disabled, expanded: sheet.open }}
      disabled={disabled}
      onPress={(event) => {
        onPress?.(event);
        sheet.setOpen(true);
      }}
      style={[
        {
          minHeight: t.minTouchTarget,
          minWidth: t.minTouchTarget,
          paddingHorizontal: t.spacing[3],
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "flex-start",
          borderWidth: t.hairlineWidth,
          borderColor: t.colors.borderDefault,
          opacity: disabled ? 0.72 : 1,
        },
        style,
      ]}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text style={[{ color: t.colors.fgPrimary, fontSize: t.typography.size.base }, textStyle]}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

export interface SheetInsets {
  top?: number;
  bottom?: number;
}

export interface SheetContentProps {
  children?: ReactNode;
  /** Bottom is the sheet; left/right/top are edge drawers. @default "bottom" */
  placement?: SheetPlacement;
  closeLabel?: string;
  showClose?: boolean;
  /** Safe-area insets supplied by the hosting app (Expo/RN safe-area). */
  insets?: SheetInsets;
  keyboardAvoiding?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  animationType?: "none" | "fade" | "slide";
}

export function SheetContent({
  children,
  placement = "bottom",
  closeLabel = "Close",
  showClose = true,
  insets,
  keyboardAvoiding = true,
  style,
  testID,
  animationType = "fade",
}: SheetContentProps) {
  const t = useNativeTheme();
  const sheet = useOverlay("SheetContent");
  const reduceMotion = useReduceMotion();
  const translateY = useRef(new Animated.Value(0)).current;

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_event, gesture) =>
          placement === "bottom" && gesture.dy > 6 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderMove: (_event, gesture) => {
          if (gesture.dy > 0) translateY.setValue(gesture.dy);
        },
        onPanResponderRelease: (_event, gesture) => {
          if (gesture.dy > 72 || gesture.vy > 0.8) {
            sheet.setOpen(false);
            translateY.setValue(0);
          } else if (reduceMotion) {
            translateY.setValue(0);
          } else {
            Animated.timing(translateY, {
              toValue: 0,
              duration: t.motion.duration.fast,
              useNativeDriver: true,
            }).start();
          }
        },
        onPanResponderTerminate: () => translateY.setValue(0),
      }),
    [placement, sheet, reduceMotion, translateY, t.motion.duration.fast]
  );

  const topInset = insets?.top ?? 0;
  const bottomInset = insets?.bottom ?? 0;
  const panelStyle: ViewStyle = (() => {
    switch (placement) {
      case "top":
        return {
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          maxHeight: "84%",
          borderBottomWidth: t.hairlineWidth,
          paddingTop: t.spacing[5] + topInset,
          paddingBottom: t.spacing[5],
          paddingHorizontal: t.spacing[5],
        };
      case "left":
        return {
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "88%",
          maxWidth: 380,
          borderRightWidth: t.hairlineWidth,
          paddingTop: t.spacing[5] + topInset,
          paddingBottom: t.spacing[5] + bottomInset,
          paddingHorizontal: t.spacing[5],
        };
      case "right":
        return {
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "88%",
          maxWidth: 380,
          borderLeftWidth: t.hairlineWidth,
          paddingTop: t.spacing[5] + topInset,
          paddingBottom: t.spacing[5] + bottomInset,
          paddingHorizontal: t.spacing[5],
        };
      case "bottom":
      default:
        return {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          maxHeight: "88%",
          borderTopWidth: t.hairlineWidth,
          paddingTop: t.spacing[2],
          paddingBottom: t.spacing[5] + bottomInset,
          paddingHorizontal: t.spacing[5],
        };
    }
  })();

  const content = (
    <View style={styles.root}>
      <Pressable
        accessible={false}
        onPress={() => sheet.setOpen(false)}
        style={[StyleSheet.absoluteFill, { backgroundColor: t.colors.bgOverlay }]}
      />
      <Animated.View
        role="dialog"
        aria-modal
        accessibilityViewIsModal
        testID={testID}
        style={[
          panelStyle,
          {
            backgroundColor: t.colors.bgRaised,
            borderColor: t.colors.borderDefault,
          },
          placement === "bottom" ? { transform: [{ translateY }] } : null,
          style,
        ]}
      >
        {placement === "bottom" ? (
          <View
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            {...pan.panHandlers}
            style={{ alignItems: "center", paddingVertical: t.spacing[2] }}
          >
            <View
              style={{
                width: 44,
                height: 3,
                backgroundColor: t.colors.borderDefault,
              }}
            />
          </View>
        ) : null}
        {showClose ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
            onPress={() => sheet.setOpen(false)}
            style={{
              position: "absolute",
              top: t.spacing[2],
              right: t.spacing[2],
              width: t.minTouchTarget,
              height: t.minTouchTarget,
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <Text style={{ color: t.colors.fgSecondary, fontSize: 20, lineHeight: 22 }}>×</Text>
          </Pressable>
        ) : null}
        {children}
      </Animated.View>
    </View>
  );

  return (
    <Modal
      visible={sheet.open}
      transparent
      animationType={reduceMotion ? "none" : animationType}
      onRequestClose={() => sheet.setOpen(false)}
      statusBarTranslucent
    >
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.root}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </Modal>
  );
}

export interface SheetSectionProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function SheetHeader({ children, style, testID }: SheetSectionProps) {
  const t = useNativeTheme();
  return (
    <View
      testID={testID}
      style={[
        { gap: t.spacing[2], marginBottom: t.spacing[4], paddingRight: t.spacing[10] },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface SheetTitleProps {
  children?: ReactNode;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

export function SheetTitle({ children, style, testID }: SheetTitleProps) {
  const t = useNativeTheme();
  const fontSize = t.typography.size["2xl"];
  return (
    <Text
      testID={testID}
      accessibilityRole="header"
      style={[
        {
          color: t.colors.fgPrimary,
          fontFamily: t.font.serif,
          fontSize,
          fontWeight: "500",
          lineHeight: Math.round(fontSize * t.typography.leading.snug),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function SheetDescription({ children, style, testID }: SheetTitleProps) {
  const t = useNativeTheme();
  const fontSize = t.typography.size.md;
  return (
    <Text
      testID={testID}
      style={[
        {
          color: t.colors.fgSecondary,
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

export function SheetBody({ children, style, testID }: SheetSectionProps) {
  const t = useNativeTheme();
  return (
    <View testID={testID} style={[{ gap: t.spacing[3] }, style]}>
      {children}
    </View>
  );
}

export function SheetFooter({ children, style, testID }: SheetSectionProps) {
  const t = useNativeTheme();
  return (
    <View
      testID={testID}
      style={[
        {
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "flex-end",
          gap: t.spacing[2],
          marginTop: t.spacing[5],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface SheetCloseProps {
  children?: ReactNode;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
  disabled?: boolean;
}

export function SheetClose({
  children,
  accessibilityLabel,
  style,
  textStyle,
  testID,
  disabled = false,
}: SheetCloseProps) {
  const t = useNativeTheme();
  const sheet = useOverlay("SheetClose");
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? textOf(children)}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => sheet.setOpen(false)}
      style={[
        {
          minHeight: t.minTouchTarget,
          minWidth: t.minTouchTarget,
          paddingHorizontal: t.spacing[3],
          alignItems: "center",
          justifyContent: "center",
          borderWidth: t.hairlineWidth,
          borderColor: t.colors.borderDefault,
          opacity: disabled ? 0.72 : 1,
        },
        style,
      ]}
    >
      <Text
        style={[
          { color: t.colors.fgPrimary, fontSize: t.typography.size.base, fontWeight: "500" },
          textStyle,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
