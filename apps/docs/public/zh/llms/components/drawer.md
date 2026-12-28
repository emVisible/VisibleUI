# Sheet

原生 Sheet 是 Web Drawer 的移动端对应：底部 / 顶部 Sheet 或左右抽屉，基于 React Native Modal、Animated 与 PanResponder。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 35SheetREACT NATIVE · PREVIEW

边缘抽屉的触发器与侧边任务标题表面。#drawer

## 用法

**FiltersSheet.tsx**

```
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter, SheetClose } from "@visible-ui/native/sheet";

<Sheet>
  <SheetTrigger>打开筛选</SheetTrigger>
  <SheetContent placement="bottom" insets={{ bottom: 16 }} closeLabel="关闭面板">
    <SheetHeader>
      <SheetTitle>筛选</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <SheetClose>完成</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| placement | "bottom" \| "top" \| "left" \| "right" | "bottom" | 底部 / 顶部 Sheet 或左右抽屉，按方向添加发丝边框。 |
| insets | { top?: number; bottom?: number } | 0 | 由宿主传入的安全区，叠加在令牌内边距上。 |
| keyboardAvoiding | boolean | true | 用 KeyboardAvoidingView 包裹（iOS padding，Android height）。 |
| closeLabel / showClose | string / boolean | "Close" / true | 关闭按钮名称与可见性。 |
| animationType | "none" \| "fade" \| "slide" | "fade" | 遵循减弱动效；底部 Sheet 还可通过把手下拉关闭。 |

## 触控与无障碍

- 底部 Sheet 带 44px 宽拖拽把手；下拉超过 72px 或快速滑动会关闭，否则回弹（减弱动效时不做回弹动画）。
- 面板带 role="dialog" + aria-modal + accessibilityViewIsModal；点击遮罩与 Android 返回键可关闭。
- 安全区与键盘避让分别通过 insets / keyboardAvoiding 开启；Sheet 不加阴影、不加圆角。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

原生 Sheet 是 Web Drawer 的移动端对应：底部 / 顶部 Sheet 或左右抽屉，基于 React Native Modal、Animated 与 PanResponder。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 35SheetREACT NATIVE · PREVIEW

边缘抽屉的触发器与侧边任务标题表面。#drawer

## 用法

**FiltersSheet.tsx**

```
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter, SheetClose } from "@visible-ui/native/sheet";

<Sheet>
  <SheetTrigger>打开筛选</SheetTrigger>
  <SheetContent placement="bottom" insets={{ bottom: 16 }} closeLabel="关闭面板">
    <SheetHeader>
      <SheetTitle>筛选</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <SheetClose>完成</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| placement | "bottom" \| "top" \| "left" \| "right" | "bottom" | 底部 / 顶部 Sheet 或左右抽屉，按方向添加发丝边框。 |
| insets | { top?: number; bottom?: number } | 0 | 由宿主传入的安全区，叠加在令牌内边距上。 |
| keyboardAvoiding | boolean | true | 用 KeyboardAvoidingView 包裹（iOS padding，Android height）。 |
| closeLabel / showClose | string / boolean | "Close" / true | 关闭按钮名称与可见性。 |
| animationType | "none" \| "fade" \| "slide" | "fade" | 遵循减弱动效；底部 Sheet 还可通过把手下拉关闭。 |

## 触控与无障碍

- 底部 Sheet 带 44px 宽拖拽把手；下拉超过 72px 或快速滑动会关闭，否则回弹（减弱动效时不做回弹动画）。
- 面板带 role="dialog" + aria-modal + accessibilityViewIsModal；点击遮罩与 Android 返回键可关闭。
- 安全区与键盘避让分别通过 insets / keyboardAvoiding 开启；Sheet 不加阴影、不加圆角。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
