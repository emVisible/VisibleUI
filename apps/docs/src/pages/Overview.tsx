import { ArrowRight, VisibleMark } from "@visible-ui/icons";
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
    desc: "精选 Lucide 图标与 VisibleMark「Vi」：24px 网格、纯字形、单色先成立。",
  },
  {
    name: "@visible-ui/react",
    desc: "17 个 React 19 组件：Base UI 行为原语 + 自有直角样式。",
  },
  {
    name: "@visible-ui/native",
    desc: "由同一令牌源生成的 React Native 主题，无第二份色表。",
  },
];

const principles = [
  {
    title: "直角与发丝线",
    body: "没有圆角、没有阴影。层次只由纸面 / 表面 / 浮起三层底色与 1px 边框表达，像 Axis 与 Stoa 一样锋利、安静。",
  },
  {
    title: "单一令牌源",
    body: "一份 DTCG JSON 投影出 CSS 变量、TypeScript、RN 主题与清单；组件 CSS 不出现任何裸色值。",
  },
  {
    title: "统一主题 Visible",
    body: "只有 Light / Dark 两种模式，暖纸与暖黑对齐，灰紫只做强调；不设主题预设，每种状态只有一种正确表达。",
  },
  {
    title: "行为与质量有据",
    body: "焦点、键盘与 ARIA 交给 Base UI；对比度门禁、组件单测、axe 与截图基线共同守住发布底线。",
  },
];

const stats = [
  { value: String(tokenManifest.length), label: "令牌叶子" },
  { value: "17", label: "核心组件" },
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
        <span className="docs-mode-card__serif">清晰可见</span>
        <span className="docs-mode-card__sans">衬线标题、无衬线界面、等宽数据。</span>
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
          <span className="docs-hero__mark">
            <VisibleMark
              size={44}
              dotColor="var(--vis-color-accent-default)"
              aria-hidden="true"
            />
          </span>
          <div>
            <p className="docs-eyebrow">DESIGN SYSTEM · V0.1</p>
            <h1>VisibleUI</h1>
          </div>
        </div>
        <p className="docs-hero__lead">
          一个主题，两种模式。直角、发丝线、纸面与暖黑、克制的灰紫强调；衬线标题、无衬线界面与等宽数据。
          VisibleUI 以单一 DTCG 令牌源驱动 Web 与 React Native。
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
        description="Light 与 Dark 是同一套语义令牌的两种取值：暖纸与暖黑对齐，灰紫只做强调，状态色用橄榄、赭石与砖红。没有圆角与阴影，层次只来自表面色阶和 1px 发丝线。切换右上角模式开关，整站与所有浮层即时跟随。"
      >
        <div className="docs-mode-grid">
          <ModeCard mode="light" />
          <ModeCard mode="dark" />
        </div>
      </Section>

      <Section
        title="品牌标记 · Vi"
        description="两笔写成一个锐利的 V，右臂上方悬着一点——那是 i 的点，也是被看见的那一点光。读作 Visible 的前两个字母：纯字形、无容器、单色先成立，点可用强调色点亮；应用图标是一枚无圆角的暖黑方印。"
      >
        <div className="docs-mark-grid">
          <div className="docs-mark-card">
            <span className="docs-mark-card__label">纯字形 · 纸面</span>
            <span className="docs-mark-card__glyph">
              <VisibleMark
                size={84}
                dotColor="var(--vis-color-accent-default)"
                aria-hidden="true"
              />
            </span>
            <span className="docs-mark-card__meta">锐利 V · 强调色一点 · 24 网格</span>
          </div>
          <div className="docs-mark-card" data-mode="dark">
            <span className="docs-mark-card__label">纯字形 · 墨面</span>
            <span className="docs-mark-card__glyph">
              <VisibleMark
                size={84}
                dotColor="var(--vis-color-accent-default)"
                aria-hidden="true"
              />
            </span>
            <span className="docs-mark-card__meta">单色成立，不依赖渐变或阴影</span>
          </div>
          <div className="docs-mark-card">
            <span className="docs-mark-card__label">应用图标</span>
            <span className="docs-mark-card__tile">
              <VisibleMark
                size={40}
                dotColor="var(--vis-color-violet-400)"
                aria-hidden="true"
              />
            </span>
            <span className="docs-mark-card__sizes">
              <span className="docs-mark-card__tile docs-mark-card__tile--sm">
                <VisibleMark
                  size={18}
                  dotColor="var(--vis-color-violet-400)"
                  aria-hidden="true"
                />
              </span>
              <span className="docs-mark-card__tile docs-mark-card__tile--md">
                <VisibleMark
                  size={22}
                  dotColor="var(--vis-color-violet-400)"
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="docs-mark-card__meta">无圆角方印 · 暖黑底 · 灰紫点</span>
          </div>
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

      <Section title="设计原则">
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
