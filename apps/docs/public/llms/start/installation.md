# 安装

环境要求、包安装、样式引入与包结构。VisibleUI 由 pnpm workspace 管理，四个可发布包共享同一份 DTCG 令牌源。

## 环境要求

需要 Node.js 与 pnpm；React 与 React DOM 作为 peerDependencies 由应用提供。

### Node.js ≥ 22

构建脚本与测试使用 Node 22+ 运行时。

### pnpm 11

仓库锁定 packageManager 为 pnpm@11.7.0；包之间使用 workspace 协议。

### React 19

peerDependencies 要求 react 与 react-dom ≥ 19；行为原语来自 @base-ui/react。

### 样式与构建

无需 Tailwind、PostCSS 或运行时 CSS-in-JS；样式是两份显式导入的 CSS。

## 安装包

令牌、图标与 React 组件包一起安装；@visible-ui/native 仅在需要 React Native 主题时安装。

**终端**

```
pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons
```

当前包版本为 0.1.0，尚未发布到 npm；仓库内通过 pnpm workspace 消费与测试。

## 引入样式

在应用入口显式导入令牌 CSS 与组件 CSS。组件样式位于 @layer vis-tokens, vis-base, vis-components, vis-utils，覆盖优先使用组件级 --vis-<component>-* 变量。

**src/main.tsx**

```
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
```

## 包结构

四个可发布包 + 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。

### `@visible-ui/tokens`

DTCG 令牌源，生成 CSS 变量、TS、RN 主题与清单。

### `@visible-ui/icons`

基于 Lucide 的 24px 图标集与 VisibleMark 标志；已内联、使用 currentColor、默认装饰性。

### `@visible-ui/react`

29 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable 与 NavList / ScrollArea。

### `@visible-ui/native`

由同一令牌源生成的 React Native 主题，无第二份色表。

## Next.js 与 RSC

每个组件都提供独立子路径入口（如 @visible-ui/react/button、/field、/toast），模块保留 "use client" 边界；可以在 Server Component 中直接导入客户端组件，并在根布局引入两份 CSS。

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

根入口 import { Button } from "@visible-ui/react" 同样可用；子路径入口用于更清晰的依赖边界与按需裁剪。

---

[返回文档索引](/llms.txt)
