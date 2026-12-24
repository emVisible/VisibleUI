import { ArrowRight } from "@visible-ui/icons";
import { CodeBlock, PageHeader, Section } from "../../components/PageBlocks";
import { componentNavItems } from "../../nav";
import { tokenValue } from "../../tokens";

const installCode = `pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons`;

const cssCode = `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";`;

const usageCode = `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}`;

const subpathCode = `import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";
import { ToastProvider, useToast } from "@visible-ui/react/toast";`;

const rscCode = `// app/layout.tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";

// app/page.tsx (Server Component)
import { Button } from "@visible-ui/react/button";

export default function Page() {
  return <Button variant="primary">Save changes</Button>;
}`;

const providerCode = `import { VisibleUIProvider } from "@visible-ui/react/provider";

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
}`;

const nativeCode = `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // 与 Web 同一语义令牌
theme.colors.bgRaised;        // 浮起层表面（平面，配 1px 边框使用）
theme.spacing[4];             // 16（number）
theme.radius.md;              // 0（number）
theme.typography.family.sans; // string[] 回退栈
theme.motion.duration.base;   // 220（ms）`;

const packages = [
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
    desc: `${componentNavItems.length} 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable、NavList、ScrollArea 与 CodeBlock。`,
  },
  {
    name: "@visible-ui/native",
    desc: "由同一令牌源生成的 React Native 主题，无第二份色表。",
  },
];

const nextLinks = [
  {
    href: "#/start/components",
    title: "组件索引",
    desc: "按领域查看全部组件及其职责摘要。",
  },
  {
    href: "#/foundations/contracts",
    title: "契约",
    desc: "白盒槽位、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界。",
  },
];

function ModeCard({ mode }: { mode: "light" | "dark" }) {
  const label = mode === "light" ? "Light" : "Dark";
  const canvas = tokenValue(`color.semantic.${mode}.bg.canvas`);
  const accent = tokenValue(`color.semantic.${mode}.accent.default`);
  return (
    <div className="docs-mode-card" data-mode={mode}>
      <div className="docs-mode-card__head">
        <span className="docs-mode-card__name">{label}</span>
        <span className="docs-mode-card__meta">
          canvas {canvas} · accent {accent}
        </span>
      </div>
      <div className="docs-mode-card__surface">
        <span className="docs-mode-card__serif">界面标题示例</span>
        <span className="docs-mode-card__sans">无衬线正文与控件标签。</span>
        <div className="docs-mode-card__row">
          <span className="docs-mode-card__pill">主要操作</span>
          <span className="docs-mode-card__chip">accent.soft 选中态</span>
        </div>
      </div>
    </div>
  );
}

export function QuickStartPage() {
  return (
    <>
      <PageHeader
        eyebrow="GETTING STARTED · QUICK START"
        title="快速开始"
        lead="从环境、安装与样式引入，到第一个组件、模式、按需导入、文案覆写与 React Native 主题。"
      />

      <Section
        title="环境要求"
        description="Node.js ≥ 22 与 pnpm 11；React 与 React DOM 作为 peerDependencies 由应用提供（≥ 19）。"
      >
        <div className="docs-card-grid docs-card-grid--two">
          <div className="docs-info-card">
            <h3>Node.js ≥ 22</h3>
            <p>构建脚本与测试使用 Node 22+ 运行时。</p>
          </div>
          <div className="docs-info-card">
            <h3>pnpm 11</h3>
            <p>仓库锁定 packageManager 为 pnpm@11.7.0；包之间使用 workspace 协议。</p>
          </div>
          <div className="docs-info-card">
            <h3>React 19</h3>
            <p>peerDependencies 要求 react 与 react-dom ≥ 19；行为原语来自 @base-ui/react。</p>
          </div>
          <div className="docs-info-card">
            <h3>样式与构建</h3>
            <p>无需 Tailwind、PostCSS 或运行时 CSS-in-JS；样式是两份显式导入的 CSS。</p>
          </div>
        </div>
      </Section>

      <Section
        title="安装"
        description="令牌、图标与 React 组件包一起安装；@visible-ui/native 仅在需要 React Native 主题时安装。"
      >
        <CodeBlock code={installCode} filename="终端" />
        <p className="docs-caption">
          当前包版本为 0.1.0，尚未发布到 npm；仓库内通过 pnpm workspace 消费与测试。
        </p>
      </Section>

      <Section
        title="引入样式"
        description="在应用入口显式导入令牌 CSS 与组件 CSS；组件样式位于 @layer vis-tokens, vis-base, vis-components, vis-utils，覆盖优先使用组件级 --vis-<component>-* 变量。"
      >
        <CodeBlock code={cssCode} filename="src/main.tsx" />
      </Section>

      <Section
        title="第一个组件"
        description="在任意 React 19 组件中使用；把 data-mode 设在 <html> 或子树根元素上即可切换 Light / Dark，未设置时默认 Light。"
      >
        <CodeBlock code={usageCode} filename="src/Settings.tsx" />
      </Section>

      <Section
        title="主题与模式"
        description="Light 与 Dark 共用同一套语义令牌；Portal 弹层自动携带最近祖先的 data-mode。切换右上角模式开关，整站与所有浮层即时跟随。"
      >
        <div className="docs-mode-grid">
          <ModeCard mode="light" />
          <ModeCard mode="dark" />
        </div>
      </Section>

      <Section
        title="按需导入与 RSC"
        description="全部组件提供独立子路径入口，模块保留 &quot;use client&quot; 边界，可在 Server Component 中直接导入；样式始终只需一份组件 CSS。"
      >
        <CodeBlock code={subpathCode} filename="src/features/settings.tsx" />
        <CodeBlock code={rscCode} filename="app/page.tsx" />
      </Section>

      <Section
        title="文案覆写"
        description="组件内置文案默认为英文；用 VisibleUIProvider 的 messages 集中覆写，组件局部 props 仍然优先。完整键名见契约页。"
      >
        <CodeBlock code={providerCode} filename="src/AppProviders.tsx" />
      </Section>

      <Section
        title="React Native 主题"
        description="@visible-ui/native 从同一 DTCG 令牌源生成 React Native 主题数据（当前仅主题）。"
      >
        <CodeBlock code={nativeCode} filename="theme.ts" />
      </Section>

      <Section
        title="包结构"
        description="四个可发布包 + 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。"
      >
        <div className="docs-card-grid docs-card-grid--two">
          {packages.map((pkg) => (
            <div className="docs-info-card" key={pkg.name}>
              <h3>
                <code>{pkg.name}</code>
              </h3>
              <p>{pkg.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="继续阅读">
        <div className="docs-card-grid docs-card-grid--two">
          {nextLinks.map((item) => (
            <a className="docs-link-card" href={item.href} key={item.href}>
              <span className="docs-link-card__title">
                {item.title}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="docs-link-card__desc">{item.desc}</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
