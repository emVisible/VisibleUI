import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useNativeTheme } from "../theme";

export type ToastTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface ToastAction {
  label: string;
  onPress: () => void;
}

export interface ToastOptions {
  title: string;
  description?: string;
  /** @default "neutral" */
  tone?: ToastTone;
  action?: ToastAction;
  /** Auto-dismiss delay in ms. `0` keeps the toast until dismissed. @default 4000 */
  duration?: number;
}

export interface ToastApi {
  show: (options: ToastOptions | string) => string;
  dismiss: (id: string) => void;
}

export interface ToastProviderProps {
  children?: ReactNode;
  /** @default "bottom" */
  position?: "top" | "bottom";
  /** Safe-area insets supplied by the hosting app. */
  insets?: { top?: number; bottom?: number };
  /** Maximum toasts kept on screen (oldest hidden). @default 3 */
  maxToasts?: number;
  labels?: { dismiss?: string; region?: string };
}

interface ToastItem extends ToastOptions {
  id: string;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Read the toast queue API; must be inside `<ToastProvider>`. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast() must be used inside <ToastProvider>.");
  return api;
}

const DEFAULT_DURATION = 4000;

export function ToastProvider({
  children,
  position = "bottom",
  insets,
  maxToasts = 3,
  labels,
}: ToastProviderProps) {
  const t = useNativeTheme();
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const sequence = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  const show = useCallback(
    (options: ToastOptions | string) => {
      sequence.current += 1;
      const id = `vis-toast-${sequence.current}`;
      const item: ToastItem = {
        id,
        ...(typeof options === "string" ? { title: options } : options),
      };
      setToasts((previous) => [...previous, item]);
      const delay = item.duration ?? DEFAULT_DURATION;
      if (delay > 0) {
        const timer = setTimeout(() => {
          timers.current.delete(id);
          setToasts((previous) => previous.filter((toast) => toast.id !== id));
        }, delay);
        timers.current.set(id, timer);
      }
      return id;
    },
    []
  );

  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((timer) => clearTimeout(timer));
      map.clear();
    };
  }, []);

  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);
  const visible = toasts.slice(-Math.max(1, maxToasts));
  const dismissLabel = labels?.dismiss ?? "Dismiss";
  const regionLabel = labels?.region ?? "Notifications";

  return (
    <ToastContext.Provider value={api}>
      <View style={styles.wrapper}>
        {children}
        <View
          pointerEvents="box-none"
          style={[
            styles.region,
            {
              justifyContent: position === "top" ? "flex-start" : "flex-end",
              paddingTop: t.spacing[4] + (insets?.top ?? 0),
              paddingBottom: t.spacing[4] + (insets?.bottom ?? 0),
              paddingHorizontal: t.spacing[4],
            },
          ]}
        >
          <View
            pointerEvents="box-none"
            accessibilityLabel={regionLabel}
            accessibilityLiveRegion="polite"
            style={{ gap: t.spacing[2], width: "100%", maxWidth: 520, alignSelf: "center" }}
          >
            {visible.map((toast) => (
              <ToastCard key={toast.id} toast={toast} onDismiss={dismiss} dismissLabel={dismissLabel} />
            ))}
          </View>
        </View>
      </View>
    </ToastContext.Provider>
  );
}

function ToastCard({
  toast,
  onDismiss,
  dismissLabel,
}: {
  toast: ToastItem;
  onDismiss: (id: string) => void;
  dismissLabel: string;
}) {
  const t = useNativeTheme();
  const c = t.colors;
  const tone = toast.tone ?? "neutral";
  const tones: Record<ToastTone, { bg: string; border: string; fg: string }> = {
    neutral: { bg: c.bgRaised, border: c.borderDefault, fg: c.fgPrimary },
    success: { bg: c.statusSuccessSoft, border: c.statusSuccessBorder, fg: c.statusSuccessFg },
    warning: { bg: c.statusWarningSoft, border: c.statusWarningBorder, fg: c.statusWarningFg },
    danger: { bg: c.statusDangerSoft, border: c.statusDangerBorder, fg: c.statusDangerFg },
    info: { bg: c.statusInfoSoft, border: c.statusInfoBorder, fg: c.statusInfoFg },
  };
  const colors = tones[tone];
  const titleSize = t.typography.size.base;
  const descSize = t.typography.size.md;
  const label = toast.description ? `${toast.title}. ${toast.description}` : toast.title;

  return (
    <View
      accessibilityLiveRegion="polite"
      accessibilityRole={tone === "danger" ? "alert" : "text"}
      accessibilityLabel={label}
      style={[
        styles.card,
        {
          backgroundColor: colors.bg,
          borderColor: colors.border,
          borderWidth: t.hairlineWidth,
          padding: t.spacing[3],
          gap: t.spacing[2],
        },
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text
          style={{
            color: colors.fg,
            fontFamily: t.font.sans,
            fontSize: titleSize,
            fontWeight: "500",
            lineHeight: Math.round(titleSize * t.typography.leading.snug),
          }}
        >
          {toast.title}
        </Text>
        {toast.description ? (
          <Text
            style={{
              color: tone === "neutral" ? c.fgSecondary : colors.fg,
              fontSize: descSize,
              lineHeight: Math.round(descSize * t.typography.leading.normal),
            }}
          >
            {toast.description}
          </Text>
        ) : null}
      </View>
      {toast.action ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={toast.action.label}
          onPress={() => {
            toast.action?.onPress();
            onDismiss(toast.id);
          }}
          style={{
            minHeight: t.minTouchTarget,
            minWidth: t.minTouchTarget,
            paddingHorizontal: t.spacing[2],
            alignItems: "center",
            justifyContent: "center",
            borderWidth: t.hairlineWidth,
            borderColor: colors.border,
          }}
        >
          <Text style={{ color: colors.fg, fontSize: t.typography.size.md, fontWeight: "500" }}>
            {toast.action.label}
          </Text>
        </Pressable>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={dismissLabel}
        onPress={() => onDismiss(toast.id)}
        style={{
          width: t.minTouchTarget,
          height: t.minTouchTarget,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: colors.fg, fontSize: 18, lineHeight: 20 }}>×</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  region: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
});

export type ToastProviderStyle = StyleProp<ViewStyle>;
