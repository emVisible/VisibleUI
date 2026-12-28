# Button

触发操作的主按钮，提供四种变体、三档高度与加载/禁用态。

PLATE 01ButtonWEB · REACT 19

主操作、次要、幽灵与危险四个变体，覆盖 sm / md / lg，并同时展示加载与禁用态。#button

## 实时示例

切换变体、尺寸与状态，按钮即时更新。代码区为最小用法。

## 状态

变体 × 状态矩阵，外加三档尺寸。悬停与按下由 CSS 伪类驱动，可用上方示例实时感受。

- **primary · 默认**
- **primary · 加载中**
- **primary · 禁用**
- **secondary · 默认**
- **secondary · 加载中**
- **secondary · 禁用**
- **ghost · 默认**
- **ghost · 禁用**
- **danger · 默认**
- **danger · 加载中**
- **danger · 禁用**
- **fullWidth · sm**
- **sm · 32px**
- **md · 36px**
- **lg · 40px**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | 视觉层级。primary 为灰紫实底；secondary 为 1px 描边；ghost 无边框；danger 为砖红描边。 |
| size | "sm" \| "md" \| "lg" | "md" | 高度 32 / 36 / 40px，sm 同时收窄内边距与字号。 |
| loading | boolean | false | 显示旋转指示，自动禁用并设置 aria-busy。 |
| iconStart | ReactNode | — | 文字前的装饰图标，包裹在 aria-hidden 容器中。 |
| iconEnd | ReactNode | — | 文字后的装饰图标（如箭头）。 |
| fullWidth | boolean | false | 撑满容器宽度。 |
| disabled | boolean | false | 禁用态：不可点击、不可聚焦。 |
| type | "button" \| "submit" \| "reset" | "button" | 默认不提交表单，提交按钮请显式指定 submit。 |

## 无障碍与键盘

### 无障碍

- 渲染原生 <button>，默认 type="button"，避免在表单里误触发提交。
- loading 时同时设置 disabled 与 aria-busy="true"，防止重复提交。
- 装饰图标位于 aria-hidden 容器内，按钮名称只来自可见文字。
- 焦点环使用:focus-visible 与 --vis-color-focus-ring，2px 宽、外偏移 2px。
- 禁用态改用 fg.disabled / bg.subtle 令牌，而非整体透明度。

### 键盘

- **`Tab`**: 移动到下一个可聚焦控件
- **`Enter`**: 激活按钮
- **`Space`**: 激活按钮

## Do / Don't

### 推荐

- 一屏只放一个 primary 主操作，其余使用 secondary 或 ghost。
- 异步提交使用 loading，并保持文案不变（如「保存更改」），避免布局跳动。
- 破坏性操作使用 danger 变体（砖红描边，悬停转为浅底），并配合确认对话框或清晰的后果说明。

### 避免

- 不要用 ghost 承载危险操作，也不要用 primary 堆满整个工具条。
- 不要用 disabled 代替校验提示；告诉用户为什么不能继续、需要改什么。
- 不要在按钮里放无意义的图标；图标应与动作含义一致。

## 移动端（React Native）

原生操作按钮：四种变体、平台触控目标、加载态与发丝边框。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 01ButtonREACT NATIVE · PREVIEW

四种变体，含加载、禁用与图标插槽。#button

## 用法

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  保存更改
</Button>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | 取自共享令牌色板的视觉权重。 |
| size | "sm" \| "md" \| "lg" | "md" | sm / md 使用平台触控目标（iOS 44pt / Android 48dp）；lg 再加 8。 |
| loading | boolean | false | 显示 ActivityIndicator、禁用点击并设置 accessibilityState.busy。 |
| iconStart / iconEnd | ReactNode | — | 装饰节点，读屏会忽略；加载时 iconEnd 隐藏。 |
| fullWidth | boolean | false | 撑满容器宽度。 |
| disabled | boolean | false | 禁用交互并设置 accessibilityState.disabled。 |

## 触控与无障碍

- 渲染为 role="button" 的 Pressable；标签默认取文本子节点，内容较复杂时传 accessibilityLabel。
- 最小命中区 iOS 44×44pt / Android 48×48dp；0 圆角；边框使用主题发丝线。
- 加载态同时暴露 busy 与 disabled；按压使用 Pressable 的 pressed 状态取令牌颜色。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
