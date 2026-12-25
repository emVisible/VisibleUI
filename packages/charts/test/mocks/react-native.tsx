import type { ReactNode } from "react";

type AnyProps = Record<string, unknown>;

const STYLE_KEYS = new Set([
  "width",
  "height",
  "minWidth",
  "minHeight",
  "maxWidth",
  "position",
  "left",
  "top",
  "opacity",
  "backgroundColor",
  "borderColor",
  "borderWidth",
  "padding",
  "paddingHorizontal",
  "paddingVertical",
  "marginTop",
  "flexDirection",
  "flexWrap",
  "alignItems",
  "justifyContent",
  "zIndex",
]);

export function flattenStyle(style: unknown): Record<string, unknown> {
  if (Array.isArray(style)) {
    return Object.assign({}, ...style.map(flattenStyle));
  }
  return style && typeof style === "object" ? (style as Record<string, unknown>) : {};
}

function toDomStyle(style: unknown): Record<string, unknown> {
  const flat = flattenStyle(style);
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(flat)) {
    if (key === "backgroundColor" || key === "borderColor") out[key] = value;
    else if (STYLE_KEYS.has(key) && typeof value === "number") out[key] = value;
  }
  return out;
}

function mapRole(role: unknown): string | undefined {
  if (role === "adjustable") return "slider";
  if (role === "image") return "img";
  if (role === "none") return undefined;
  return typeof role === "string" ? role : undefined;
}

function accessibilityProps(props: AnyProps) {
  const out: Record<string, unknown> = {};
  if (props.accessibilityLabel != null) out["aria-label"] = props.accessibilityLabel;
  if (props.accessibilityHint != null) out.title = String(props.accessibilityHint);
  const value = props.accessibilityValue as { text?: string } | undefined;
  if (value?.text != null) out["aria-valuetext"] = value.text;
  const state = props.accessibilityState as Record<string, unknown> | undefined;
  if (state) {
    if (state.checked != null) out["aria-checked"] = state.checked;
    if (state.selected != null) out["aria-selected"] = state.selected;
    if (state.disabled != null) out["aria-disabled"] = state.disabled;
    if (state.expanded != null) out["aria-expanded"] = state.expanded;
  }
  return out;
}

function accessibilityKeyDown(props: AnyProps) {
  const handler = props.onAccessibilityAction as ((event: { nativeEvent: { actionName: string } }) => void) | undefined;
  if (!handler) return undefined;
  return (event: { key: string; preventDefault?: () => void }) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault?.();
      handler({ nativeEvent: { actionName: "increment" } });
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault?.();
      handler({ nativeEvent: { actionName: "decrement" } });
    } else if (event.key === "Enter") {
      event.preventDefault?.();
      handler({ nativeEvent: { actionName: "activate" } });
    }
  };
}

export function View(props: AnyProps & { children?: ReactNode }) {
  const { children, style, testID, pointerEvents: _pointerEvents, ...rest } = props;
  const dom: Record<string, unknown> = {
    ...accessibilityProps(rest),
    "data-view": "true",
    style: toDomStyle(style),
  };
  if (rest.testID) dom["data-testid"] = rest.testID;
  else if (testID) dom["data-testid"] = testID;
  const role = mapRole(rest.accessibilityRole);
  if (role) dom.role = role;
  const onKeyDown = accessibilityKeyDown(rest);
  return (
    <div
      {...dom}
      onKeyDown={onKeyDown as never}
      onClick={() => (rest.onPress as (() => void) | undefined)?.()}
    >
      {children}
    </div>
  );
}

export function Text(props: AnyProps & { children?: ReactNode }) {
  const { children, style, ...rest } = props;
  const dom: Record<string, unknown> = {
    ...accessibilityProps(rest),
    "data-text": "true",
    style: toDomStyle(style),
  };
  return <span {...(dom as never)}>{children}</span>;
}

export function TextInput(props: AnyProps) {
  const { style, value, placeholder, onChangeText, editable, ...rest } = props;
  const dom = {
    ...accessibilityProps(rest),
    "data-input": "true",
    style: toDomStyle(style),
    value: (value as string) ?? "",
    placeholder: placeholder as string | undefined,
    disabled: editable === false,
    onChange: (event: { target: { value: string } }) =>
      (onChangeText as ((text: string) => void) | undefined)?.(event.target.value),
  };
  if (rest.testID) (dom as Record<string, unknown>)["data-testid"] = rest.testID;
  if (rest.accessibilityLabel) (dom as Record<string, unknown>)["aria-label"] = rest.accessibilityLabel;
  return <input {...(dom as never)} />;
}

export function Pressable(props: AnyProps & { children?: ReactNode | ((state: { pressed: boolean }) => ReactNode) }) {
  const { children, style, disabled, onPress, onPressIn: _in, onPressOut: _out, ...rest } = props;
  const resolvedStyle = typeof style === "function" ? style({ pressed: false }) : style;
  const dom: Record<string, unknown> = {
    ...accessibilityProps(rest),
    role: mapRole(rest.accessibilityRole) ?? "button",
    style: toDomStyle(resolvedStyle),
    "aria-disabled": disabled ? true : (rest as Record<string, unknown>)["aria-disabled"],
  };
  if (rest.testID) dom["data-testid"] = rest.testID;
  if (rest.accessibilityState) dom["aria-disabled"] = (rest.accessibilityState as { disabled?: boolean }).disabled ? true : dom["aria-disabled"];
  return (
    <div
      {...dom}
      onClick={() => {
        if (!disabled) (onPress as (() => void) | undefined)?.();
      }}
    >
      {typeof children === "function" ? children({ pressed: false }) : children}
    </div>
  );
}

export function ScrollView(props: AnyProps & { children?: ReactNode }) {
  const { children, style, contentContainerStyle: _ccs, ...rest } = props;
  return (
    <div {...(accessibilityProps(rest) as never)} data-scrollview="true" style={toDomStyle(style)}>
      {children}
    </div>
  );
}

export function Switch(props: AnyProps) {
  const { value, onValueChange, disabled, ...rest } = props;
  return (
    <input
      type="checkbox"
      role="switch"
      checked={Boolean(value)}
      disabled={Boolean(disabled)}
      onChange={(event) => (onValueChange as ((next: boolean) => void) | undefined)?.(event.target.checked)}
      {...(accessibilityProps(rest) as never)}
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
  View: View,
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
  create: (config: Record<string, unknown>) => ({
    panHandlers: {
      onStartShouldSetResponder: () => false,
      onMoveShouldSetResponder: () => false,
      ...config,
    },
  }),
};

export const Platform = {
  OS: "ios" as const,
  select: <T,>(obj: Record<string, T>): T | undefined => obj.ios ?? obj.default,
};

export function useColorScheme(): "light" | "dark" {
  return "light";
}

export const StyleSheet = {
  create: <T extends Record<string, unknown>>(styles: T): T => styles,
  flatten: flattenStyle,
  hairlineWidth: 1,
};

export const AccessibilityInfo = {
  isReduceMotionEnabled: async () => false,
  addEventListener: (_event: string, _handler: (value: boolean) => void) => ({ remove: () => {} }),
};

export const Linking = {
  openURL: async () => true,
};
