import { ArrowRight } from "@visible-ui/icons";
import { CodeBlock, PageHeader, Section } from "../../components/PageBlocks";
import { tokenValue } from "../../tokens";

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

const providerCode = `import { VisibleUIProvider } from "@visible-ui/react/provider";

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
}`;

const nativeCode = `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // 与 Web 同一语义令牌
theme.colors.bgRaised;        // 浮起层表面（平面，配 1px 边框使用）
theme.spacing[4];             // 16（number）
theme.radius.md;              // 0（number）
theme.typography.family.sans; // string[] 回退栈
theme.motion.duration.base;   // 220（ms）`;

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
        lead="用最短路径把第一个 VisibleUI 组件放进页面，然后按需了解 Light / Dark 模式、子路径导入、文案覆写与 React Native 主题。"
      />

      <Section
        title="第一个组件"
        description="在应用入口引入令牌与组件样式，然后在任意 React 19 组件中使用。把 data-mode 设在 <html> 或任意子树根元素上即可切换 Light / Dark；未设置时默认 Light。"
      >
        <CodeBlock code={usageCode} filename="src/Settings.tsx" />
      </Section>

      <Section
        title="主题与模式"
        description="Light 与 Dark 共用同一套语义令牌；Portal 弹层（Select、Dialog、Tooltip 等）自动携带最近祖先的 data-mode。切换右上角模式开关，整站与所有浮层即时跟随。"
      >
        <div className="docs-mode-grid">
          <ModeCard mode="light" />
          <ModeCard mode="dark" />
        </div>
      </Section>

      <Section
        title="按需导入"
        description="全部组件提供独立子路径入口，按需导入；根入口 @visible-ui/react 保持兼容。子路径模块保留 &quot;use client&quot; 边界，适用于 Next App Router 与 RSC。样式始终只需一份 @visible-ui/react/styles.css。"
      >
        <CodeBlock code={subpathCode} filename="src/features/settings.tsx" />
      </Section>

      <Section
        title="文案覆写"
        description="组件内置文案默认为英文；用 VisibleUIProvider 的 messages 集中覆写，组件局部 props 仍然优先。完整键名见契约页。"
      >
        <CodeBlock code={providerCode} filename="src/AppProviders.tsx" />
      </Section>

      <Section
        title="React Native 主题"
        description="@visible-ui/native 从同一 DTCG 令牌源生成 React Native 主题数据（当前仅主题），与 Web 共享语义色、间距、0 圆角、字体栈与动效时长。"
      >
        <CodeBlock code={nativeCode} filename="theme.ts" />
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
