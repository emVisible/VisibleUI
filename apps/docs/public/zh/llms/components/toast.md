# Toast

React Native 全局 Toast 队列：语义色调、自动消失、操作按钮、安全区内边距与 live region 播报。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 27ToastREACT NATIVE · PREVIEW

Toast 触发器与排队反馈说明。#toast

## 用法

**SaveToast.tsx**

```
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "草稿已保存",
          tone: "success",
          duration: 3000,
          action: { label: "撤销", onPress: undo },
        })
      }
    >
      保存
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| ToastProvider position | "top" \| "bottom" | "bottom" | Toast 队列靠哪一侧边缘。 |
| ToastProvider insets | { top?: number; bottom?: number } | — | 安全区，叠加在区域 padding 上。 |
| ToastProvider maxToasts | number | 3 | 超出数量时隐藏较早的 Toast。 |
| ToastProvider labels | { dismiss?: string; region?: string } | — | 可本地化的关闭按钮与区域名称。 |
| show({ title, description?, tone?, action?, duration? }) | ToastOptions \| string | — | 加入队列并返回 id；duration 为 0 时保持到手动关闭（默认 4000ms）。 |
| dismiss(id) | string | — | 立即移除并清理计时器。 |

## 触控与无障碍

- 区域使用 accessibilityLiveRegion="polite"；danger 色调的 Toast 切为 accessibilityRole="alert"。
- 操作与关闭控件至少 44pt / 48dp；每条 Toast 的可访问名称合并标题与描述。
- 关闭或卸载时会清理计时器；点击操作会先执行回调再关闭 Toast。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

React Native 全局 Toast 队列：语义色调、自动消失、操作按钮、安全区内边距与 live region 播报。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 27ToastREACT NATIVE · PREVIEW

Toast 触发器与排队反馈说明。#toast

## 用法

**SaveToast.tsx**

```
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "草稿已保存",
          tone: "success",
          duration: 3000,
          action: { label: "撤销", onPress: undo },
        })
      }
    >
      保存
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| ToastProvider position | "top" \| "bottom" | "bottom" | Toast 队列靠哪一侧边缘。 |
| ToastProvider insets | { top?: number; bottom?: number } | — | 安全区，叠加在区域 padding 上。 |
| ToastProvider maxToasts | number | 3 | 超出数量时隐藏较早的 Toast。 |
| ToastProvider labels | { dismiss?: string; region?: string } | — | 可本地化的关闭按钮与区域名称。 |
| show({ title, description?, tone?, action?, duration? }) | ToastOptions \| string | — | 加入队列并返回 id；duration 为 0 时保持到手动关闭（默认 4000ms）。 |
| dismiss(id) | string | — | 立即移除并清理计时器。 |

## 触控与无障碍

- 区域使用 accessibilityLiveRegion="polite"；danger 色调的 Toast 切为 accessibilityRole="alert"。
- 操作与关闭控件至少 44pt / 48dp；每条 Toast 的可访问名称合并标题与描述。
- 关闭或卸载时会清理计时器；点击操作会先执行回调再关闭 Toast。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
