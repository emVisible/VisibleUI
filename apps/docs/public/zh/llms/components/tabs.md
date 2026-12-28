# Tabs

下划线页签：可横向滚动的页签列表，支持受控 / 非受控状态与页签无障碍语义。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 32TabsREACT NATIVE · PREVIEW

三个下划线标签与一个内容面板。#tabs

## 用法

**Sections.tsx**

```
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@visible-ui/native/tabs";

<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList accessibilityLabel="页面分区">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="activity">活动</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| value / defaultValue / onValueChange | string / string / (value: string) => void | — | 受控或非受控的当前页签。 |
| TabsList accessibilityLabel | string | — | 为页签列表命名。 |
| TabsTrigger value / disabled | string / boolean | — | 页签标识与禁用状态；最小高度为平台触控目标。 |
| TabsContent value | string | — | 只在与当前页签匹配时渲染。 |

## 触控与无障碍

- TabsList 位于横向 ScrollView 内、角色为 tablist；触发器角色为 tab，带 aria-selected 与 aria-disabled。
- 选中下划线为 2px accent.default；未选中透明占位，切换时不跳动。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

下划线页签：可横向滚动的页签列表，支持受控 / 非受控状态与页签无障碍语义。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 32TabsREACT NATIVE · PREVIEW

三个下划线标签与一个内容面板。#tabs

## 用法

**Sections.tsx**

```
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@visible-ui/native/tabs";

<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList accessibilityLabel="页面分区">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="activity">活动</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| value / defaultValue / onValueChange | string / string / (value: string) => void | — | 受控或非受控的当前页签。 |
| TabsList accessibilityLabel | string | — | 为页签列表命名。 |
| TabsTrigger value / disabled | string / boolean | — | 页签标识与禁用状态；最小高度为平台触控目标。 |
| TabsContent value | string | — | 只在与当前页签匹配时渲染。 |

## 触控与无障碍

- TabsList 位于横向 ScrollView 内、角色为 tablist；触发器角色为 tab，带 aria-selected 与 aria-disabled。
- 选中下划线为 2px accent.default；未选中透明占位，切换时不跳动。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
