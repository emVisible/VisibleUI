import { ArrowRight } from "@visible-ui/icons";
import { Badge } from "@visible-ui/react";
import { CodeBlock, Section } from "../components/PageBlocks";
import { componentNavItems } from "../nav";
import { tokenManifest, tokenValue } from "../tokens";

const installCode = `pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons`;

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
    desc: `${componentNavItems.length} 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable 与 NavList / ScrollArea。`,
  },
  {
    name: "@visible-ui/native",
    desc: "由同一令牌源生成的 React Native 主题，无第二份色表。",
  },
];

const principles = [
  {
    title: "直角与发丝线",
    body: "圆角统一为 0，不使用阴影；层次由纸面 / 表面 / 浮起三层底色与 1px 边框表达。",
  },
  {
    title: "单一令牌源",
    body: "一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件 CSS 不出现任何裸色值。",
  },
  {
    title: "Light / Dark 两种模式",
    body: "同一套语义令牌提供 Light 与 Dark 两种取值，通过 data-mode 切换；不设主题预设。",
  },
  {
    title: "无障碍与质量门禁",
    body: "焦点、键盘与 ARIA 由 Base UI 原语提供；发布前通过对比度检查、组件单测、axe 与截图基线验证。",
  },
];

const stats = [
  { value: String(tokenManifest.length), label: "令牌叶子" },
  { value: String(componentNavItems.length), label: "核心组件" },
  { value: "128", label: "对比度校验" },
  { value: "2", label: "模式 Light / Dark" },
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

export function OverviewPage() {
  return (
    <>
      <div className="docs-hero">
        <div className="docs-hero__brandline">
          <div>
            <p className="docs-eyebrow">REACT COMPONENT LIBRARY · V0.5</p>
            <h1>VisibleUI</h1>
          </div>
        </div>
        <p className="docs-hero__lead">
          一个主题，两种模式。VisibleUI 是一套令牌优先的 React 19 组件库与设计系统：{componentNavItems.length} 个可访问组件、单一
          DTCG 令牌源（生成 CSS 变量、TypeScript 与 React Native 主题），支持按组件导入与 Next.js
          App Router。
        </p>
        <div className="docs-hero__meta">
          <Badge tone="accent" dot>
            Visible 统一主题
          </Badge>
          <Badge tone="neutral">Light / Dark</Badge>
          <Badge tone="neutral">React 19</Badge>
          <Badge tone="neutral">Base UI 行为层</Badge>
          <Badge tone="neutral">DTCG 2025.10</Badge>
        </div>
        <div className="docs-hero__actions">
          <a className="vis-button" data-variant="primary" data-size="md" href="#/components/button">
            <span className="vis-button__label">浏览组件</span>
            <span className="vis-button__icon" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </a>
          <a
            className="vis-button"
            data-variant="secondary"
            data-size="md"
            href="#/foundations/tokens"
          >
            <span className="vis-button__label">令牌参考</span>
          </a>
        </div>
      </div>

      <div className="docs-stats">
        {stats.map((stat) => (
          <div className="docs-stat" key={stat.label}>
            <span className="docs-stat__value">{stat.value}</span>
            <span className="docs-stat__label">{stat.label}</span>
          </div>
        ))}
      </div>

      <Section
        title="一个主题，两种模式"
        description="Light 与 Dark 共用同一套语义令牌，通过 data-mode 切换，Portal 弹层会自动继承最近的模式。组件使用直角、无阴影的平面表面与 1px 边框；切换右上角的模式开关即可查看两种模式。"
      >
        <div className="docs-mode-grid">
          <ModeCard mode="light" />
          <ModeCard mode="dark" />
        </div>
      </Section>

      <Section
        title="快速开始"
        description="安装令牌与 React 包，在应用入口引入样式，然后把 data-mode 设在 <html> 或任意子树根元素上。Select、Dialog、Tooltip 的 Portal 弹层会自动携带最近祖先的模式。"
      >
        <CodeBlock code={installCode} filename="终端" />
        <CodeBlock code={usageCode} filename="src/Settings.tsx" />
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

      <Section title="设计约定">
        <div className="docs-card-grid docs-card-grid--two">
          {principles.map((item) => (
            <div className="docs-info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="组件索引"
        description="每个组件页都包含实时示例、状态矩阵、Props、无障碍与键盘说明，以及 Do / Don't。"
      >
        <div className="docs-card-grid docs-card-grid--two">
          {componentNavItems.map((item) => (
            <a className="docs-link-card" href={`#/${item.slug}`} key={item.slug}>
              <span className="docs-link-card__title">
                {item.label}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="docs-link-card__desc">{item.summary}</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
