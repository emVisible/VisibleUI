import { useState } from "react";
import { Link, Select, Switch } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Link href="#/components/button">Button 组件文档</Link>

<Link
  href="https://github.com/emVisible/VisibleUI"
  external
  externalHint="（在新标签页打开）"
>
  GitHub 仓库
</Link>`;

export function LinkPage() {
  const [tone, setTone] = useState<"default" | "subtle">("default");
  const [external, setExternal] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · TYPOGRAPHY"
        title="Link"
        lead="行内文本链接。始终保留下划线（1px + 3px 偏移，悬停加深），不靠颜色单独区分；外链可自动附带图标、target/rel 与读屏提示。"
      />

      <Section title="实时示例" description="切换色调与外链模式，观察下划线、图标与可访问名称的变化。">
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Control label="tone">
                <Select
                  aria-label="tone"
                  size="sm"
                  options={[
                    { value: "default", label: "default" },
                    { value: "subtle", label: "subtle" },
                  ]}
                  value={tone}
                  onValueChange={(value) =>
                    setTone((value ?? "default") as "default" | "subtle")
                  }
                />
              </Control>
              <Switch label="外链模式" checked={external} onCheckedChange={setExternal} />
            </>
          }
        >
          <p className="docs-tab-copy">
            阅读{" "}
            <Link
              href="#/components/button"
              tone={tone}
              external={external}
              externalHint="（在新标签页打开）"
            >
              Button 组件文档
            </Link>{" "}
            了解操作按钮的层级；也可以前往{" "}
            <Link
              href="https://github.com/emVisible/VisibleUI"
              target="_blank"
              rel="noopener noreferrer"
              externalHint="（在新标签页打开）"
              tone={tone}
              external
            >
              GitHub 仓库
            </Link>{" "}
            查看源码。
          </p>
          <span className="docs-live" role="status" aria-live="polite">
            tone: {tone} · {external ? "外链（新标签页打开）" : "站内链接"}
          </span>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "default",
              children: <Link href="#/overview">查看概览</Link>,
            },
            {
              label: "subtle",
              children: (
                <Link href="#/overview" tone="subtle">
                  次要链接
                </Link>
              ),
            },
            {
              label: "external",
              children: (
                <Link
                  href="https://github.com/emVisible/VisibleUI"
                  external
                  externalHint="（在新标签页打开）"
                >
                  GitHub 仓库
                </Link>
              ),
            },
            {
              label: "正文内嵌",
              children: (
                <span className="docs-caption">
                  运行前先阅读 <Link href="#/foundations/tokens">令牌参考</Link> 与{" "}
                  <code>CONTRIBUTING.md</code>。
                </span>
              ),
            },
            {
              label: "较长文案换行",
              children: (
                <span className="docs-caption">
                  <Link href="#/foundations/tokens">
                    如何用单一 DTCG 令牌源同时驱动 Web 与 React Native
                  </Link>
                </span>
              ),
            },
            {
              label: "微弱提示（subtle + 正文）",
              children: (
                <span className="docs-caption">
                  查看 <Link href="#/components/alert" tone="subtle">Alert</Link> 的关闭与恢复示例。
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Link props"
          rows={[
            {
              name: "external",
              type: "boolean",
              default: "false",
              description: "附加外链图标、默认 target=\"_blank\" / rel=\"noopener noreferrer\" 与读屏提示。",
            },
            {
              name: "externalHint",
              type: "string",
              default: '"(opens in a new tab)"',
              description: "外链的读屏提示；纯文本子节点时会并入 aria-label。",
            },
            {
              name: "tone",
              type: '"default" | "subtle"',
              default: '"default"',
              description: "default 使用 accent.fg；subtle 使用 fg.secondary，适合次要内嵌链接。",
            },
            { name: "href", type: "string", description: "原生锚点目标地址。" },
            {
              name: "target / rel",
              type: "string",
              description: "非外链时原样透传；external 时提供安全默认值。",
            },
            {
              name: "aria-label",
              type: "string",
              description: "覆盖可访问名称；不传时由文案与外链提示合成。",
            },
            {
              name: "…rest",
              type: "AnchorHTMLAttributes<HTMLAnchorElement>",
              description: "其余原生 a 属性透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "渲染原生 <a>；只用于导航，打开弹窗、提交或删除等动作应使用 Button。",
            "下划线始终存在（1px 线条、3px 偏移）并随悬停加深，不依赖颜色单独传达链接语义。",
            "external 时附加装饰图标（aria-hidden）与读屏提示；纯文本子节点会自动生成「文案 (opens in a new tab)」的 aria-label。",
            "可访问名称与可见文案一致（WCAG 2.5.3）；使用自定义 externalHint 时保持同样含义。",
            "焦点环 2px + 2px 偏移；accent.fg 在画布、表面与浮起层上对比度 ≥ 4.5:1（已纳入对比度门禁）。",
          ]}
          keys={[
            { keys: ["Tab"], action: "聚焦链接" },
            { keys: ["Enter"], action: "打开链接" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "链接文案写清目的地，例如「查看令牌参考」或「GitHub 仓库」。",
            "外链使用 external，自动获得新标签页行为、图标与读屏提示。",
            "正文内链接保持默认下划线与周围文本形成清晰区分。",
          ]}
          donts={[
            "不要用 Link 触发动作（打开对话框、提交表单）——使用 Button。",
            "不要移除下划线、只靠灰紫颜色区分链接。",
            "不要写「点击这里」「了解更多」这类脱离上下文的文案。",
          ]}
        />
      </Section>
    </>
  );
}
