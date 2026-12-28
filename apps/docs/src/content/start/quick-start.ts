const en = {
  metaTitle: "Quick start",
  metaDescription:
    "Environment, installation, styles, first component, modes, on-demand imports, copy overrides and the React Native theme.",
  eyebrow: "GETTING STARTED · QUICK START",
  title: "Quick start",
  lead: "From environment setup and installation to the first component, modes, on-demand imports, copy overrides and the React Native theme.",
  installCode: `pnpm add @visible-ui/tokens @visible-ui/react`,
  cssCode: `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";`,
  usageCode: `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}`,
  subpathCode: `import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";
import { ToastProvider, useToast } from "@visible-ui/react/toast";`,
  rscCode: `// app/layout.tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";

// app/page.tsx (Server Component)
import { Button } from "@visible-ui/react/button";

export default function Page() {
  return <Button variant="primary">Save changes</Button>;
}`,
  providerCode: `import { VisibleUIProvider } from "@visible-ui/react/provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <VisibleUIProvider
      messages={{
        dialogClose: "Close dialog",
        comboboxToggle: "Toggle options",
        codeCopy: "Copy",
        codeCopied: "Copied",
        toastDismiss: "Dismiss notification",
      }}
    >
      {children}
    </VisibleUIProvider>
  );
}`,
  nativeCode: `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // same semantic tokens as Web
theme.colors.bgRaised;        // raised surface (flat, use with 1px border)
theme.spacing[4];             // 16 (number)
theme.radius.md;              // 0 (number)
theme.typography.family.sans; // string[] fallback stack
theme.motion.duration.base;   // 220 (ms)`,
  requirementsTitle: "Requirements",
  requirementsDescription:
    "React 19 and React DOM 19 are peerDependencies supplied by your app. Node.js ≥ 22 and pnpm 11 are needed only for repository tooling.",
  requirements: [
    { title: "React 19", body: "react and react-dom ≥ 19 are peerDependencies supplied by the app; behavior primitives come from @base-ui/react." },
    {
      title: "Any package manager",
      body: "npm, pnpm, yarn or bun work for consumers; the repository pins pnpm 11.7.0 for tooling.",
    },
    {
      title: "Styles",
      body: "No Tailwind, PostCSS or runtime CSS-in-JS; import the two CSS files once at your app entry.",
    },
    {
      title: "Node.js ≥ 22",
      body: "Only required for repository tooling and tests, not for installing or using the packages.",
    },
  ],
  installTitle: "Install",
  installDescription:
    "Install tokens and React components with the command below; React 19 is supplied by the app. Registry publication of 0.7.0-beta.1 is pending, so until then use the packed tarballs (pnpm pack in packages/*) with npm overrides. The separate @visible-ui/native package is a Preview for the React Native theme and components.",
  installFilename: "Terminal",
  installCaption:
    "Version 0.7.0-beta.1 (MIT). Until npm serves this version, pnpm pack produces installable tarballs; contributor commands live in CONTRIBUTING.md.",
  stylesTitle: "Import styles",
  stylesDescription:
    "Explicitly import token CSS and component CSS at the app entry; component styles live in @layer vis-tokens, vis-base, vis-components, vis-utils, and overrides should prefer component-level --vis-<component>-* variables.",
  firstComponentTitle: "First component",
  firstComponentDescription:
    "Use it in any React 19 component; set data-mode on <html> or a subtree root to switch Light / Dark, defaulting to Light when unset.",
  modesTitle: "Themes and modes",
  modesDescription:
    "Light and Dark share the same semantic tokens; Portal overlays automatically inherit the nearest ancestor's data-mode. Toggle the mode switch in the top-right to update the whole site and all overlays instantly.",
  modeLightLabel: "Light",
  modeDarkLabel: "Dark",
  modeMetrics: (canvas: string, accent: string) => `canvas ${canvas} · accent ${accent}`,
  modeHeadingSample: "Interface heading sample",
  modeBodySample: "Sans body text and control labels.",
  modeActionSample: "Primary action",
  modeSelectedSample: "accent.soft selected state",
  importsTitle: "On-demand imports and RSC",
  importsDescription:
    'All components expose standalone subpath entries; modules keep a "use client" boundary and can be imported directly in Server Components; styles always need just one component CSS file.',
  copyTitle: "Copy overrides",
  copyDescription:
    "Built-in component copy defaults to English; override it centrally with VisibleUIProvider messages, while per-component props still take precedence. See the Contracts page for all keys.",
  nativeTitle: "React Native theme",
  nativeDescription:
    "@visible-ui/native is a Preview package generated from the same DTCG source (theme provider + 14 subpath components); it is not at Web parity.",
  packagesTitle: "Package layout",
  packagesDescription:
    "Five publishable packages (tokens, icons, react, native, charts) + one private docs site, managed by pnpm workspace with a fixed version group in Changesets.",
  packages: (componentCount: number) => [
    {
      name: "@visible-ui/tokens",
      desc: "DTCG token source that generates CSS variables, TS, the RN theme and a manifest.",
    },
    {
      name: "@visible-ui/icons",
      desc: "Lucide-based 24px icon set and the VisibleMark logo; inlined, using currentColor and decorative by default.",
    },
    {
      name: "@visible-ui/react",
      desc: `${componentCount} React 19 components: Base UI behavior primitives + custom square-corner styling; includes the Field foundation, Combobox, NumberField, Toast, Drawer, DataTable, NavList, ScrollArea and CodeBlock.`,
    },
    {
      name: "@visible-ui/native",
      desc: "React Native theme generated from the same token source, with no second color table.",
    },
  ],
  nextTitle: "Read next",
  nextLinks: [
    {
      slug: "overview",
      title: "Introduction & component index",
      desc: "All components with live, interactive previews, grouped by domain.",
    },
    {
      slug: "foundations/contracts",
      title: "Contracts",
      desc: "White-box slots, CSS layers and component variables, copy overrides, on-demand imports and RSC boundaries.",
    },
    {
      slug: "foundations/theming",
      title: "Theming",
      desc: "Theme Contract v1: brand overrides, compact density, soft shape and opt-in shadow on top of Visible defaults.",
    },
  ],
};

const zh: typeof en = {
  metaTitle: "快速开始",
  metaDescription:
    "环境、安装、样式引入、第一个组件、模式、按需导入、文案覆写与 React Native 主题。",
  eyebrow: "GETTING STARTED · QUICK START",
  title: "快速开始",
  lead: "从环境、安装与样式引入，到第一个组件、模式、按需导入、文案覆写与 React Native 主题。",
  installCode: `pnpm add @visible-ui/tokens @visible-ui/react`,
  cssCode: `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";`,
  usageCode: `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}`,
  subpathCode: `import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";
import { ToastProvider, useToast } from "@visible-ui/react/toast";`,
  rscCode: `// app/layout.tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";

// app/page.tsx (Server Component)
import { Button } from "@visible-ui/react/button";

export default function Page() {
  return <Button variant="primary">Save changes</Button>;
}`,
  providerCode: `import { VisibleUIProvider } from "@visible-ui/react/provider";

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
}`,
  nativeCode: `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // 与 Web 同一语义令牌
theme.colors.bgRaised;        // 浮起层表面（平面，配 1px 边框使用）
theme.spacing[4];             // 16（number）
theme.radius.md;              // 0（number）
theme.typography.family.sans; // string[] 回退栈
theme.motion.duration.base;   // 220（ms）`,
  requirementsTitle: "环境要求",
  requirementsDescription:
    "React 19 与 React DOM 19 作为 peerDependencies 由应用提供；Node.js ≥ 22 与 pnpm 11 仅用于本仓库工具链。",
  requirements: [
    { title: "React 19", body: "react 与 react-dom ≥ 19 作为 peerDependencies 由应用提供；行为原语来自 @base-ui/react。" },
    {
      title: "任意包管理器",
      body: "消费者可用 npm、pnpm、yarn 或 bun；本仓库工具链锁定 pnpm 11.7.0。",
    },
    {
      title: "样式",
      body: "无需 Tailwind、PostCSS 或运行时 CSS-in-JS；在应用入口导入两份 CSS 即可。",
    },
    {
      title: "Node.js ≥ 22",
      body: "仅构建脚本与测试需要，安装和使用组件包不需要。",
    },
  ],
  installTitle: "安装",
  installDescription:
    "用下面的命令安装令牌与 React 组件包；React 19 由应用提供。0.7.0-beta.1 的 npm 发布暂缓，在此之前通过 pnpm pack（packages/*）生成 tarball 并用 npm overrides 安装。独立的 @visible-ui/native 为 Preview（React Native 主题与组件，非 Web 对齐）。",
  installFilename: "终端",
  installCaption: "版本 0.7.0-beta.1（MIT）。npm 暂未提供该版本前，可用 pnpm pack 生成可安装的 tarball；贡献者命令见 CONTRIBUTING.md。",
  stylesTitle: "引入样式",
  stylesDescription:
    "在应用入口显式导入令牌 CSS 与组件 CSS；组件样式位于 @layer vis-tokens, vis-base, vis-components, vis-utils，覆盖优先使用组件级 --vis-<component>-* 变量。",
  firstComponentTitle: "第一个组件",
  firstComponentDescription:
    "在任意 React 19 组件中使用；把 data-mode 设在 <html> 或子树根元素上即可切换 Light / Dark，未设置时默认 Light。",
  modesTitle: "主题与模式",
  modesDescription:
    "Light 与 Dark 共用同一套语义令牌；Portal 弹层自动携带最近祖先的 data-mode。切换右上角模式开关，整站与所有浮层即时跟随。",
  modeLightLabel: "Light",
  modeDarkLabel: "Dark",
  modeMetrics: (canvas: string, accent: string) => `canvas ${canvas} · accent ${accent}`,
  modeHeadingSample: "界面标题示例",
  modeBodySample: "无衬线正文与控件标签。",
  modeActionSample: "主要操作",
  modeSelectedSample: "accent.soft 选中态",
  importsTitle: "按需导入与 RSC",
  importsDescription:
    '全部组件提供独立子路径入口，模块保留 "use client" 边界，可在 Server Component 中直接导入；样式始终只需一份组件 CSS。',
  copyTitle: "文案覆写",
  copyDescription:
    "组件内置文案默认为英文；用 VisibleUIProvider 的 messages 集中覆写，组件局部 props 仍然优先。完整键名见契约页。",
  nativeTitle: "React Native 主题",
  nativeDescription:
    "@visible-ui/native 为 Preview 包，由同一 DTCG 源生成（主题 Provider + 14 个组件子路径），不与 Web 对齐。",
  packagesTitle: "包结构",
  packagesDescription:
    "五个可发布包（tokens、icons、react、native、charts）+ 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。",
  packages: (componentCount: number) => [
    {
      name: "@visible-ui/tokens",
      desc: "DTCG 令牌源，生成 CSS 变量、TS、RN 主题与清单。",
    },
    {
      name: "@visible-ui/icons",
      desc: "基于 Lucide 的 24px 图标集与 VisibleMark 标志；已内联、使用 currentColor、默认装饰性。",
    },
    {
      name: "@visible-ui/react",
      desc: `${componentCount} 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable、NavList、ScrollArea 与 CodeBlock。`,
    },
    {
      name: "@visible-ui/native",
      desc: "由同一令牌源生成的 React Native 主题，无第二份色表。",
    },
  ],
  nextTitle: "继续阅读",
  nextLinks: [
    {
      slug: "overview",
      title: "简介与组件索引",
      desc: "按领域查看全部组件，并直接试用实时预览。",
    },
    {
      slug: "foundations/contracts",
      title: "契约",
      desc: "白盒槽位、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界。",
    },
    {
      slug: "foundations/theming",
      title: "主题",
      desc: "Theme Contract v1：在 Visible 默认之上启用品牌覆盖、compact 密度、soft 形状与可选阴影。",
    },
  ],
};

export const quickStartCopy = { en, "zh-CN": zh };
