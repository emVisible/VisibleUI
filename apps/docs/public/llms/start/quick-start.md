# 快速开始

用最短路径把第一个 VisibleUI 组件放进页面，然后按需了解 Light / Dark 模式、子路径导入、文案覆写与 React Native 主题。

## 第一个组件

在应用入口引入令牌与组件样式，然后在任意 React 19 组件中使用。把 data-mode 设在 <html> 或任意子树根元素上即可切换 Light / Dark；未设置时默认 Light。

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

Light 与 Dark 共用同一套语义令牌；Portal 弹层（Select、Dialog、Tooltip 等）自动携带最近祖先的 data-mode。切换右上角模式开关，整站与所有浮层即时跟随。

Lightcanvas #F7F6F4 · accent #696179

界面标题示例无衬线正文与控件标签。

主要操作accent.soft 选中态

Darkcanvas #0E0E0D · accent #A99FC0

界面标题示例无衬线正文与控件标签。

主要操作accent.soft 选中态

## 按需导入

全部组件提供独立子路径入口，按需导入；根入口 @visible-ui/react 保持兼容。子路径模块保留 "use client" 边界，适用于 Next App Router 与 RSC。样式始终只需一份 @visible-ui/react/styles.css。

**src/features/settings.tsx**

```
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";
import { ToastProvider, useToast } from "@visible-ui/react/toast";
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
        toastDismiss: "关闭通知",
      }}
    >
      {children}
    </VisibleUIProvider>
  );
}
```

## React Native 主题

@visible-ui/native 从同一 DTCG 令牌源生成 React Native 主题数据（当前仅主题），与 Web 共享语义色、间距、0 圆角、字体栈与动效时长。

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

## 继续阅读

[组件索引按领域查看全部组件及其职责摘要。](#/start/components)[契约白盒槽位、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界。](#/foundations/contracts)

---

[返回文档索引](/llms.txt)
