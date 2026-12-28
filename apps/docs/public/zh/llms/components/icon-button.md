# IconButton

只有图标、需要可访问名称的方形操作按钮。

PLATE 02IconButtonWEB · REACT 19

主操作、次要与幽灵三种方形图标按钮。#icon-button

## 实时示例

方形 32 / 36 / 40px，沿用 Button 的四种变体与全部状态。

## 状态

- **ghost · 默认**
- **secondary · 默认**
- **primary · 默认**
- **danger · 默认**
- **ghost · 加载中**
- **secondary · 禁用**
- **sm · 32px**
- **md · 36px**
- **lg · 40px**
- **primary · 禁用**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| icon | ReactNode | — | 按钮内的图标元素，建议 16px（sm 14px / lg 18px）。 |
| label | string | — | 必填。成为 aria-label，也是唯一可访问名称来源。 |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "ghost" | 视觉层级，默认 ghost 适合工具条。 |
| size | "sm" \| "md" \| "lg" | "md" | 正方形边长 32 / 36 / 40px。 |
| loading | boolean | false | 显示旋转指示，自动禁用并设置 aria-busy。 |
| disabled | boolean | false | 禁用态：不可点击、不可聚焦。 |
| type | "button" \| "submit" \| "reset" | "button" | 默认不提交表单。 |

## 无障碍与键盘

### 无障碍

- label 为必填字符串，渲染为 aria-label，满足非文本控件的名称要求。
- 图标位于按钮内部，按钮本身已是可访问名称来源，图标不再重复朗读。
- 与 Tooltip 组合时，Tooltip 仅作补充说明，不能替代 label。
- loading 时设置 aria-busy，保留原 aria-label，方便读屏告知正在处理。
- 焦点环、禁用态与对比度规则与 Button 共用同一套样式。

### 键盘

- **`Tab`**: 移动到下一个可聚焦控件
- **`Enter`**: 激活按钮
- **`Space`**: 激活按钮

## Do / Don't

### 推荐

- 始终提供描述动作的 label，例如「复制链接」「关闭对话框」。
- 在工具条里使用 ghost 变体，减少视觉噪音。
- 必要时配合 Tooltip 展示与 label 一致的说明文字。

### 避免

- 不要用没有 label 的 IconButton，也不要把 label 写成「按钮」这类空泛词。
- 不要把多个 IconButton 挤在没有间距的容器里——保持至少 4px 间隔以保证触达。
- 不要让仅图标按钮承担页面唯一的主要提交动作；搭配文字更清晰。

## 移动端（React Native）

用于工具条与标题栏的方形图标按钮，必须提供可访问名称。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 02IconButtonREACT NATIVE · PREVIEW

主操作、次要与幽灵三种方形图标按钮。#icon-button

## 用法

**Header.tsx**

```
import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="关闭面板" icon={<CloseGlyph />} onPress={close} variant="ghost" />;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | string | — | 必填的可访问名称；纯图标按钮没有可见文字。 |
| icon | ReactNode | — | 图标节点，读屏会忽略。 |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "secondary" | 与 Button 相同的色板映射。 |
| size | "sm" \| "md" \| "lg" | "md" | sm / md 为平台触控目标；lg 再加 8。 |
| loading / disabled | boolean | false | 显示加载指示或禁用 Pressable。 |

## 触控与无障碍

- 始终通过 accessibilityLabel 播报名称；图标子树会从无障碍树移除。
- 视觉方块与命中区都不小于 44×44pt / 48×48dp。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
