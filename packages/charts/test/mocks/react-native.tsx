/* Test shim for React Native primitives in jsdom. Mirrors the props our components rely on. */
import type { HTMLAttributes, ReactNode } from "react";

type AnyProps = Record<string, unknown>;
type DivProps = HTMLAttributes<HTMLElement> & Record<string, unknown>;

function flattenStyle(style: unknown): Record<string, unknown> {
  if (Array.isArray(style)) return Object.assign({}, ...style.map(flattenStyle));
  return style && typeof style === "object" ? (style as Record<string, unknown>) : {};
}

const STYLE_KEYS = new Set([
  "width", "height", "minWidth", "minHeight", "maxWidth", "maxHeight", "position",
  "left", "top", "right", "bottom", "opacity", "backgroundColor", "borderColor",
  "borderWidth", "minWidth", "minHeight", "maxWidth", "maxHeight", "padding", "paddingHorizontal", "paddingVertical", "paddingTop",
  "paddingBottom", "marginTop", "flexDirection", "flexWrap", "flexGrow", "flexShrink",
  "alignItems", "justifyContent", "alignSelf", "gap", "zIndex",
]);

function toDomStyle(style: unknown): Record<string, unknown> {
  const flat = flattenStyle(style);
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(flat)) {
    if (key === "backgroundColor" || key === "borderColor" || key === "color") out[key] = value;
    else if (STYLE_KEYS.has(key) && typeof value === "number") out[key] = value;
  }
  return out;
}

function roleOf(props: AnyProps): string | undefined {
  if (typeof props.role === "string") return props.role;
  const role = props.accessibilityRole;
  if (role === "adjustable") return "slider";
  if (role === "image") return "img";
  if (role === "none" || role === "text") return undefined;
  if (role === "header") return "heading";
  return typeof role === "string" ? role : undefined;
}

function a11y(props: AnyProps): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (props.accessibilityLabel != null) out["aria-label"] = props.accessibilityLabel;
  if (props.accessibilityHint != null) out.title = String(props.accessibilityHint);
  const value = props.accessibilityValue as { text?: string } | undefined;
  if (value?.text != null) out["aria-valuetext"] = value.text;
  if (props.accessibilityLiveRegion != null) out["aria-live"] = props.accessibilityLiveRegion;
  if (props.accessibilityViewIsModal) out["aria-modal"] = "true";
  if (props["aria-modal"] != null) out["aria-modal"] = props["aria-modal"] === true ? "true" : props["aria-modal"];
  if (props["aria-invalid"] != null) out["aria-invalid"] = props["aria-invalid"];
  const state = props.accessibilityState as Record<string, unknown> | undefined;
  if (state) {
    if (state.checked != null) out["aria-checked"] = state.checked === "mixed" ? "mixed" : Boolean(state.checked);
    if (state.selected != null) out["aria-selected"] = state.selected;
    if (state.disabled != null) out["aria-disabled"] = state.disabled;
    if (state.expanded != null) out["aria-expanded"] = state.expanded;
    if (state.busy != null) out["aria-busy"] = state.busy;
  }
  return out;
}

function accessibilityKeyDown(props: AnyProps) {
  const handler = props.onAccessibilityAction as ((event: { nativeEvent: { actionName: string } }) => void) | undefined;
  if (!handler) return undefined;
  return (event: { key: string; preventDefault?: () => void }) => {
    const map: Record<string, string> = {
      ArrowRight: "increment", ArrowDown: "increment",
      ArrowLeft: "decrement", ArrowUp: "decrement", Enter: "activate",
    };
    const actionName = map[event.key];
    if (!actionName) return;
    event.preventDefault?.();
    handler({ nativeEvent: { actionName } });
  };
}

export function View(props: AnyProps & { children?: ReactNode }) {
  const { children, style, testID, pointerEvents: _pointerEvents, ...rest } = props;
  const dom: DivProps = {
    ...(a11y(rest) as DivProps),
    "data-view": "true",
    style: toDomStyle(style) as DivProps["style"],
  };
  if (testID) dom["data-testid"] = testID;
  const role = roleOf(rest);
  if (role) dom.role = role;
  const onKeyDown = accessibilityKeyDown(rest);
  if (onKeyDown) dom.onKeyDown = onKeyDown as DivProps["onKeyDown"];
  return <div {...dom}>{children}</div>;
}

export function Text(props: AnyProps & { children?: ReactNode }) {
  const { children, style, numberOfLines: _n, testID, ...rest } = props;
  const dom: DivProps = {
    ...(a11y(rest) as DivProps),
    "data-text": "true",
    style: toDomStyle(style) as DivProps["style"],
  };
  if (testID) dom["data-testid"] = testID;
  const role = roleOf(rest);
  if (role) dom.role = role;
  return <span {...dom}>{children}</span>;
}

export function TextInput(props: AnyProps) {
  const { style, value, defaultValue, placeholder, onChangeText, editable, onFocus, onBlur, testID, ...rest } = props;
  return (
    <input
      {...(a11y(rest) as Record<string, never>)}
      data-input="true"
      data-testid={testID as string | undefined}
      style={toDomStyle(style) as React.CSSProperties}
      value={((value ?? defaultValue) as string) ?? ""}
      placeholder={placeholder as string | undefined}
      readOnly={editable === false}
      onChange={(event) => (onChangeText as ((text: string) => void) | undefined)?.(event.target.value)}
      onFocus={() => (onFocus as ((event: unknown) => void) | undefined)?.({ nativeEvent: {} })}
      onBlur={() => (onBlur as ((event: unknown) => void) | undefined)?.({ nativeEvent: {} })}
    />
  );
}

export function Pressable(
  props: AnyProps & { children?: ReactNode | ((state: { pressed: boolean }) => ReactNode) }
) {
  const { children, style, disabled, onPress, onPressIn: _in, onPressOut: _out, accessible, testID, ...rest } = props;
  const resolved = typeof style === "function" ? style({ pressed: false }) : style;
  const dom: DivProps = {
    ...(a11y(rest) as DivProps),
    style: toDomStyle(resolved) as DivProps["style"],
    "aria-disabled": (disabled ? true : (rest as AnyProps)["aria-disabled"]) as boolean | undefined,
  };
  if (testID) dom["data-testid"] = testID;
  if (accessible !== false) dom.role = roleOf(rest) ?? "button";
  const onKeyDown = accessibilityKeyDown(rest);
  if (onKeyDown) dom.onKeyDown = onKeyDown as DivProps["onKeyDown"];
  return (
    <div
      {...dom}
      onClick={(event) => {
        if (!disabled) (onPress as ((event: unknown) => void) | undefined)?.(event);
      }}
    >
      {typeof children === "function" ? children({ pressed: false }) : children}
    </div>
  );
}

export function ScrollView(props: AnyProps & { children?: ReactNode }) {
  const { children, style, contentContainerStyle: _c, ...rest } = props;
  return (
    <div {...(a11y(rest) as DivProps)} data-scrollview="true" style={toDomStyle(style) as DivProps["style"]}>
      {children}
    </div>
  );
}

export function KeyboardAvoidingView(props: AnyProps & { children?: ReactNode }) {
  const { children, style, behavior: _b, ...rest } = props;
  return (
    <div {...(a11y(rest) as DivProps)} data-keyboard-avoiding="true" style={toDomStyle(style) as DivProps["style"]}>
      {children}
    </div>
  );
}

export function Switch(props: AnyProps) {
  const { value, onValueChange, disabled, ...rest } = props;
  return (
    <input
      {...(a11y(rest) as Record<string, never>)}
      type="checkbox"
      role="switch"
      checked={Boolean(value)}
      disabled={Boolean(disabled)}
      onChange={(event) => (onValueChange as ((next: boolean) => void) | undefined)?.(event.target.checked)}
    />
  );
}

export function Modal(props: AnyProps & { children?: ReactNode }) {
  if (!props.visible) return null;
  return (
    <div data-modal="true" data-animation-type={props.animationType as string | undefined}>
      {props.children as ReactNode}
    </div>
  );
}

export function ActivityIndicator(props: AnyProps) {
  return <span role="progressbar" aria-label="loading" data-color={props.color as string | undefined} />;
}

export const Animated = {
  View,
  Value: class {
    constructor(public value: number) {}
    setValue(next: number) {
      this.value = next;
    }
  },
  timing: () => ({ start: (cb?: () => void) => cb?.(), stop: () => {} }),
  spring: () => ({ start: (cb?: () => void) => cb?.(), stop: () => {} }),
};

export const PanResponder = {
  create: (config: Record<string, unknown>) => ({ panHandlers: config }),
};

export const Platform = {
  OS: "ios" as const,
  select: <T,>(obj: Record<string, T>): T | undefined => obj.ios ?? obj.default,
};

export function useColorScheme(): "light" | "dark" {
  return "light";
}

const absoluteFillObject = { position: "absolute", left: 0, right: 0, top: 0, bottom: 0 };

export const StyleSheet = {
  create: <T extends Record<string, unknown>>(styles: T): T => styles,
  flatten: flattenStyle,
  hairlineWidth: 1,
  absoluteFillObject,
  absoluteFill: absoluteFillObject,
};

export const AppState = {
  currentState: "active",
  addEventListener: (_event: string, _handler: (state: string) => void) => ({ remove: () => {} }),
};

export const AccessibilityInfo = {
  isReduceMotionEnabled: async () => false,
  addEventListener: (_event: string, _handler: (value: boolean) => void) => ({ remove: () => {} }),
};
