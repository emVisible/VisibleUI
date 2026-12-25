import { useMemo } from "react";
import type { ReactNode } from "react";
import {
  Modal,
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

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

export function Dialog({ open, defaultOpen = false, onOpenChange, children }: DialogProps) {
  const [current, setCurrent] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const context = useMemo(() => ({ open: current, setOpen: setCurrent }), [current, setCurrent]);
  return <OverlayContext.Provider value={context}>{children}</OverlayContext.Provider>;
}

export interface DialogTriggerProps {
  children?: ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
  accessibilityLabel?: string;
  onPress?: (event: GestureResponderEvent) => void;
}

export function DialogTrigger({
  children,
  disabled = false,
  style,
  textStyle,
  testID,
  accessibilityLabel,
  onPress,
}: DialogTriggerProps) {
  const t = useNativeTheme();
  const dialog = useOverlay("DialogTrigger");
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? textOf(children)}
      accessibilityState={{ disabled, expanded: dialog.open }}
      disabled={disabled}
      onPress={(event) => {
        onPress?.(event);
        dialog.setOpen(true);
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

export interface DialogContentProps {
  children?: ReactNode;
  /** Label for the close button (localize at the call site). @default "Close" */
  closeLabel?: string;
  showClose?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  animationType?: "none" | "fade" | "slide";
}

export function DialogContent({
  children,
  closeLabel = "Close",
  showClose = true,
  style,
  testID,
  animationType = "fade",
}: DialogContentProps) {
  const t = useNativeTheme();
  const dialog = useOverlay("DialogContent");
  const reduceMotion = useReduceMotion();

  return (
    <Modal
      visible={dialog.open}
      transparent
      animationType={reduceMotion ? "none" : animationType}
      onRequestClose={() => dialog.setOpen(false)}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          accessible={false}
          onPress={() => dialog.setOpen(false)}
          style={[StyleSheet.absoluteFill, { backgroundColor: t.colors.bgOverlay }]}
        />
        <View
          role="dialog"
          aria-modal
          accessibilityViewIsModal
          testID={testID}
          style={[
            {
              width: "100%",
              maxWidth: 480,
              maxHeight: "86%",
              backgroundColor: t.colors.bgRaised,
              borderColor: t.colors.borderDefault,
              borderWidth: t.hairlineWidth,
              borderRadius: t.radius.none,
              padding: t.spacing[5],
            },
            style,
          ]}
        >
          {showClose ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={closeLabel}
              onPress={() => dialog.setOpen(false)}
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
        </View>
      </View>
    </Modal>
  );
}

export interface DialogSectionProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function DialogHeader({ children, style, testID }: DialogSectionProps) {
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

export interface DialogTitleProps {
  children?: ReactNode;
  style?: StyleProp<TextStyle>;
  testID?: string;
}

export function DialogTitle({ children, style, testID }: DialogTitleProps) {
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

export function DialogDescription({ children, style, testID }: DialogTitleProps) {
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

export function DialogBody({ children, style, testID }: DialogSectionProps) {
  const t = useNativeTheme();
  return (
    <View testID={testID} style={[{ gap: t.spacing[3] }, style]}>
      {children}
    </View>
  );
}

export function DialogFooter({ children, style, testID }: DialogSectionProps) {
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

export interface DialogCloseProps {
  children?: ReactNode;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
  disabled?: boolean;
}

export function DialogClose({
  children,
  accessibilityLabel,
  style,
  textStyle,
  testID,
  disabled = false,
}: DialogCloseProps) {
  const t = useNativeTheme();
  const dialog = useOverlay("DialogClose");
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? textOf(children)}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => dialog.setOpen(false)}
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
          {
            color: t.colors.fgPrimary,
            fontSize: t.typography.size.base,
            fontWeight: "500",
          },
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
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
});
