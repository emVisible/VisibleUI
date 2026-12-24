import { ArrowRight } from "@visible-ui/icons";
import { Badge } from "@visible-ui/react";
import { Section } from "../../components/PageBlocks";
import { componentNavItems } from "../../nav";
import { tokenManifest } from "../../tokens";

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

const nextSteps = [
  {
    href: "#/start/installation",
    title: "安装",
    desc: "环境要求、包安装、样式引入、包结构与 Next.js / RSC 说明。",
  },
  {
    href: "#/start/quick-start",
    title: "快速开始",
    desc: "第一个组件、Light / Dark 模式、按需导入、文案覆写与 React Native 主题。",
  },
  {
    href: "#/start/components",
    title: "组件索引",
    desc: `${componentNavItems.length} 个组件按领域分组的入口与摘要。`,
  },
];

export function IntroductionPage() {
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
          一个主题，两种模式。VisibleUI 是一套令牌优先的 React 19 组件库与设计系统：
          {componentNavItems.length} 个可访问组件、单一 DTCG 令牌源（生成 CSS 变量、TypeScript 与
          React Native 主题），支持按组件导入与 Next.js App Router。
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
          <a
            className="vis-button"
            data-variant="primary"
            data-size="md"
            href="#/start/quick-start"
          >
            <span className="vis-button__label">快速开始</span>
            <span className="vis-button__icon" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </a>
          <a
            className="vis-button"
            data-variant="secondary"
            data-size="md"
            href="#/start/components"
          >
            <span className="vis-button__label">浏览组件</span>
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

      <Section title="开始使用" description="按顺序完成安装与第一个组件，或直接按领域查找组件。">
        <div className="docs-card-grid docs-card-grid--two">
          {nextSteps.map((step) => (
            <a className="docs-link-card" href={step.href} key={step.href}>
              <span className="docs-link-card__title">
                {step.title}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="docs-link-card__desc">{step.desc}</span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
