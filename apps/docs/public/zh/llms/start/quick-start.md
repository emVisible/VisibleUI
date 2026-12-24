# 快速开始

从环境、安装与样式引入，到第一个组件、模式、按需导入、文案覆写与 React Native 主题。

## 环境要求

Node.js ≥ 22 与 pnpm 11；React 与 React DOM 作为 peerDependencies 由应用提供（≥ 19）。

### Node.js ≥ 22

构建脚本与测试使用 Node 22+ 运行时。

### pnpm 11

仓库锁定 packageManager 为 pnpm@11.7.0；包之间使用 workspace 协议。

### React 19

peerDependencies 要求 react 与 react-dom ≥ 19；行为原语来自 @base-ui/react。

### 样式与构建

无需 Tailwind、PostCSS 或运行时 CSS-in-JS；样式是两份显式导入的 CSS。

## 安装

令牌、图标与 React 组件包一起安装；@visible-ui/native 仅在需要 React Native 主题时安装。

**终端**

```
pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons
```

当前包版本为 0.1.0，尚未发布到 npm；仓库内通过 pnpm workspace 消费与测试。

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

@visible-ui/native 从同一 DTCG 令牌源生成 React Native 主题数据（当前仅主题）。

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

四个可发布包 + 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。

### `@visible-ui/tokens`

DTCG 令牌源，生成 CSS 变量、TS、RN 主题与清单。

### `@visible-ui/icons`

基于 Lucide 的 24px 图标集与 VisibleMark 标志；已内联、使用 currentColor、默认装饰性。

### `@visible-ui/react`

30 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable、NavList、ScrollArea 与 CodeBlock。

### `@visible-ui/native`

由同一令牌源生成的 React Native 主题，无第二份色表。

## 继续阅读

[组件索引按领域查看全部组件及其职责摘要。](/zh/start/components)[契约白盒槽位、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界。](/zh/foundations/contracts)

---

[返回文档索引](/zh/llms.txt)
