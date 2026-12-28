# 快速开始

从环境、安装与样式引入，到第一个组件、模式、按需导入、文案覆写与 React Native 主题。

## 环境要求

React 19 与 React DOM 19 作为 peerDependencies 由应用提供；Node.js ≥ 22 与 pnpm 11 仅用于本仓库工具链。

### React 19

react 与 react-dom ≥ 19 作为 peerDependencies 由应用提供；行为原语来自 @base-ui/react。

### 任意包管理器

消费者可用 npm、pnpm、yarn 或 bun；本仓库工具链锁定 pnpm 11.7.0。

### 样式

无需 Tailwind、PostCSS 或运行时 CSS-in-JS；在应用入口导入两份 CSS 即可。

### Node.js ≥ 22

仅构建脚本与测试需要，安装和使用组件包不需要。

## 安装

用下面的命令安装令牌与 React 组件包；React 19 由应用提供。0.7.0-beta.1 的 npm 发布暂缓，在此之前通过 pnpm pack（packages/*）生成 tarball 并用 npm overrides 安装。独立的 @visible-ui/native 为 Preview（React Native 主题与组件，非 Web 对齐）。

**终端**

```
pnpm add @visible-ui/tokens @visible-ui/react
```

版本 0.7.0-beta.1（MIT）。npm 暂未提供该版本前，可用 pnpm pack 生成可安装的 tarball；贡献者命令见 CONTRIBUTING.md。

## 引入样式

在应用入口显式导入令牌 CSS 与组件 CSS；组件样式位于 @layer vis-tokens, vis-base, vis-components, vis-utils，覆盖优先使用组件级 --vis-<component>-* 变量。

**src/main.tsx**

```
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
```

## 第一个组件

在任意 React 19 组件中使用；把 data-mode 设在 <html> 或子树根元素上即可切换 Light / Dark，未设置时默认 Light。

**src/Settings.tsx**

```
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}
```

## 主题与模式

Light 与 Dark 共用同一套语义令牌；Portal 弹层自动携带最近祖先的 data-mode。切换右上角模式开关，整站与所有浮层即时跟随。

Lightcanvas #F7F6F4 · accent #696179

界面标题示例无衬线正文与控件标签。

主要操作accent.soft 选中态

Darkcanvas #0E0E0D · accent #A99FC0

界面标题示例无衬线正文与控件标签。

主要操作accent.soft 选中态

## 按需导入与 RSC

全部组件提供独立子路径入口，模块保留 "use client" 边界，可在 Server Component 中直接导入；样式始终只需一份组件 CSS。

**src/features/settings.tsx**

```
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";
import { ToastProvider, useToast } from "@visible-ui/react/toast";
```

**app/page.tsx**

```
// app/layout.tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";

// app/page.tsx (Server Component)
import { Button } from "@visible-ui/react/button";

export default function Page() {
  return <Button variant="primary">Save changes</Button>;
}
```

## 文案覆写

组件内置文案默认为英文；用 VisibleUIProvider 的 messages 集中覆写，组件局部 props 仍然优先。完整键名见契约页。

**src/AppProviders.tsx**

```
import { VisibleUIProvider } from "@visible-ui/react/provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <VisibleUIProvider
      messages={{
        dialogClose: "关闭对话框",
        comboboxToggle: "展开选项",
        codeCopy: "复制",
        codeCopied: "已复制",
        toastDismiss: "关闭通知",
      }}
    >
      {children}
    </VisibleUIProvider>
  );
}
```

## React Native 主题

@visible-ui/native 为 Preview 包，由同一 DTCG 源生成（主题 Provider + 14 个组件子路径），不与 Web 对齐。

**theme.ts**

```
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // 与 Web 同一语义令牌
theme.colors.bgRaised;        // 浮起层表面（平面，配 1px 边框使用）
theme.spacing[4];             // 16（number）
theme.radius.md;              // 0（number）
theme.typography.family.sans; // string[] 回退栈
theme.motion.duration.base;   // 220（ms）
```

## 包结构

五个可发布包（tokens、icons、react、native、charts）+ 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。

### `@visible-ui/tokens`

DTCG 令牌源，生成 CSS 变量、TS、RN 主题与清单。

### `@visible-ui/icons`

基于 Lucide 的 24px 图标集与 VisibleMark 标志；已内联、使用 currentColor、默认装饰性。

### `@visible-ui/react`

38 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable、NavList、ScrollArea 与 CodeBlock。

### `@visible-ui/native`

由同一令牌源生成的 React Native 主题，无第二份色表。

## 继续阅读

[组件索引按领域查看全部组件及其职责摘要。](/zh/start/components)[契约白盒槽位、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界。](/zh/foundations/contracts)[主题Theme Contract v1：在 Visible 默认之上启用品牌覆盖、compact 密度、soft 形状与可选阴影。](/zh/foundations/theming)

## 移动端（React Native）

安装 @visible-ui/native 与令牌包，可选地套上主题 Provider，再从子路径按需导入组件。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

## 环境要求

- React 19 与 React Native ≥ 0.79（图表按新架构设计；静态原语只使用 RN 原生视图）。
- 本仓库验证的候选环境是 Expo SDK 58 / RN 0.88；Expo Go 只支持静态原语。
- 图表需要 react-native-skia@^3 与 Development Build；Android 还需要 minSdk 26 + Vulkan 1.1。

## 安装

静态原语不依赖动画库或 Skia；只有导入 @visible-ui/charts/native 时才需要 Skia。

**终端**

```
pnpm add @visible-ui/tokens @visible-ui/native
# 图表（需要 Development Build）
pnpm add @visible-ui/charts react-native-skia@^3
```

## 跟随系统主题

不包 Provider 也可以：组件跟随 useColorScheme()。需要局部锁定 Light / Dark 时再用 NativeThemeProvider。

**App.tsx**

```
import { NativeThemeProvider } from "@visible-ui/native/theme";

export function Root() {
  return (
    <NativeThemeProvider mode="system">
      <App />
    </NativeThemeProvider>
  );
}
```

## 第一个组件

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

export function SaveBar({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <Button variant="primary" loading={saving} onPress={onSave}>
      保存更改
    </Button>
  );
}
```

## 子路径导入

**imports**

```
import { useNativeTheme } from "@visible-ui/native/theme";
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";
import { Sheet, SheetContent } from "@visible-ui/native/sheet";
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Chart, ChartPlot, LineMark } from "@visible-ui/charts/native";
```

## 图表与 Skia v3

图表与 Web 共用同一套 Scene 引擎，但移动端用 Skia v3 Graphite 渲染；Expo Go 不包含 Skia v3，需要 Development Build。

**Traffic.tsx**

```
import { LineChart } from "@visible-ui/charts/native";

const traffic = [{ month: "Jan", desktop: 120, mobile: 64 }];

<LineChart
  data={traffic}
  xKey="month"
  series={[{ key: "desktop", label: "Desktop" }]}
  height={240}
/>;
```

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
