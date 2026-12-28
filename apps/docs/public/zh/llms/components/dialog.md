# Dialog

基于 React Native Modal 的模态对话框：发丝面板、遮罩关闭、关闭按钮，以及遵循减弱动效的过渡。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 34DialogREACT NATIVE · PREVIEW

基于 React Native Modal 的模态对话框：发丝面板、遮罩关闭、关闭按钮，以及遵循减弱动效的过渡。#dialog

## 用法

**RenameDialog.tsx**

```
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, DialogClose } from "@visible-ui/native/dialog";
import { Button } from "@visible-ui/native/button";

<Dialog>
  <DialogTrigger>打开对话框</DialogTrigger>
  <DialogContent closeLabel="关闭对话框">
    <DialogHeader>
      <DialogTitle>重命名工作区</DialogTitle>
      <DialogDescription>会立即修改访问地址。</DialogDescription>
    </DialogHeader>
    <DialogBody>…</DialogBody>
    <DialogFooter>
      <DialogClose>取消</DialogClose>
      <Button>保存</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Dialog open / defaultOpen / onOpenChange | boolean / boolean / (open: boolean) => void | — | 受控或非受控的显示状态。 |
| DialogContent closeLabel / showClose | string / boolean | "Close" / true | 关闭按钮的可本地化名称；页脚操作足够时可隐藏。 |
| DialogContent animationType | "none" \| "fade" \| "slide" | "fade" | 传给 Modal；开启减弱动效时自动改为 "none"。 |

## 触控与无障碍

- 面板暴露 role="dialog"、aria-modal 与 accessibilityViewIsModal；关闭按钮至少 44pt / 48dp。
- Modal 的 onRequestClose 处理 Android 返回键；点击遮罩可关闭。
- 面板使用 bgRaised + borderDefault，0 圆角、无阴影；DialogHeader 会为关闭按钮留出空间。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

基于 React Native Modal 的模态对话框：发丝面板、遮罩关闭、关闭按钮，以及遵循减弱动效的过渡。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 34DialogREACT NATIVE · PREVIEW

基于 React Native Modal 的模态对话框：发丝面板、遮罩关闭、关闭按钮，以及遵循减弱动效的过渡。#dialog

## 用法

**RenameDialog.tsx**

```
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, DialogClose } from "@visible-ui/native/dialog";
import { Button } from "@visible-ui/native/button";

<Dialog>
  <DialogTrigger>打开对话框</DialogTrigger>
  <DialogContent closeLabel="关闭对话框">
    <DialogHeader>
      <DialogTitle>重命名工作区</DialogTitle>
      <DialogDescription>会立即修改访问地址。</DialogDescription>
    </DialogHeader>
    <DialogBody>…</DialogBody>
    <DialogFooter>
      <DialogClose>取消</DialogClose>
      <Button>保存</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Dialog open / defaultOpen / onOpenChange | boolean / boolean / (open: boolean) => void | — | 受控或非受控的显示状态。 |
| DialogContent closeLabel / showClose | string / boolean | "Close" / true | 关闭按钮的可本地化名称；页脚操作足够时可隐藏。 |
| DialogContent animationType | "none" \| "fade" \| "slide" | "fade" | 传给 Modal；开启减弱动效时自动改为 "none"。 |

## 触控与无障碍

- 面板暴露 role="dialog"、aria-modal 与 accessibilityViewIsModal；关闭按钮至少 44pt / 48dp。
- Modal 的 onRequestClose 处理 Android 返回键；点击遮罩可关闭。
- 面板使用 bgRaised + borderDefault，0 圆角、无阴影；DialogHeader 会为关闭按钮留出空间。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
