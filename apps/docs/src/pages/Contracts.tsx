import type { CSSProperties } from "react";
import { Alert, Button, Link, VisibleUIProvider } from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../components/PageBlocks";

const layerCode = `@layer vis-tokens, vis-base, vis-components, vis-utils;

/* 组件覆盖用 --vis-<component>-* 变量，不改主题： */
.my-toolbar .vis-button { --vis-button-height: 44px; }`;

const messageCode = `<VisibleUIProvider
  messages={{
    alertDismiss: "关闭",
    dialogClose: "关闭对话框",
    linkExternalHint: "（在新标签页打开）",
  }}
>
  <App />
</VisibleUIProvider>

// 优先级：组件局部 props > VisibleUIProvider messages > 默认英文`;

const whiteBoxCode = `<Card className="plan-card">
  <CardHeader>
    <CardTitle as="h2">Billing</CardTitle>
  </CardHeader>
  <CardContent>Monthly</CardContent>
</Card>

// slot 类：.vis-card__header / .vis-card__title / .vis-card__content
// 状态：data-padding="md"；Dialog/Card 等均为可拆子部件，不依赖私有 DOM 顺序`;

const VARIABLES = [
  ["Button", "--vis-button-height · padding-x · gap"],
  ["IconButton", "--vis-icon-button-size"],
  ["Field / Fieldset", "--vis-field-gap · --vis-fieldset-gap · --vis-field-control-height · padding-x"],
  ["TextField", "--vis-text-field-height · padding-x"],
  ["TextArea", "--vis-text-area-min-height · padding-y · padding-x"],
  ["Select", "--vis-select-height · padding-x · item-min-height · item-padding-y/x"],
  ["Checkbox / Switch", "--vis-checkbox-size · --vis-switch-width · height · thumb-size · travel"],
  ["Badge", "--vis-badge-height · padding-x"],
  ["Alert", "--vis-alert-padding-y · padding-x · rule-width"],
  ["Card", "--vis-card-padding"],
  ["Tabs", "--vis-tabs-gap · tab-height · tab-padding-x"],
  ["Dialog", "--vis-dialog-max-width · padding"],
  ["Tooltip", "--vis-tooltip-max-width · padding-y · padding-x"],
  ["Popover", "--vis-popover-width · padding"],
  ["Menu", "--vis-menu-min-width · max-width · padding · item-min-height · item-padding-y/x"],
  ["Accordion", "--vis-accordion-trigger-min-height · trigger-padding-y · content-max-width"],
  ["Table", "--vis-table-radius · cell-padding-y · cell-padding-x"],
  ["Link / Kbd", "--vis-link-color · underline-offset · --vis-kbd-height · min-width · padding-x"],
  ["Separator / Skeleton", "--vis-separator-thickness · --vis-skeleton-line-height"],
];

export function ContractsPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOUNDATIONS · CONTRACTS"
        title="契约"
        lead="VisibleUI 的白盒与性能契约：级联层、组件级 CSS 变量、可拆槽位与状态属性、可覆写文案，以及按组件导入与 RSC 边界。组件 API 与样式规则以本文和 docs/architecture.md 为准。"
      />

      <Section
        title="CSS 级联层"
        description="组件样式统一落入可预测的层顺序，消费者覆盖优先使用组件变量或稳定类名，不依赖 !important。单份 CSS 体积保持小量；组件 JS 按入口 tree-shake。"
      >
        <CodeBlock code={layerCode} filename="packages/react/src/styles/visible-ui.css" />
        <ul className="docs-note-list">
          <li>
            <strong>vis-tokens</strong>（令牌层名）→ <strong>vis-base</strong>（盒模型）→{" "}
            <strong>vis-components</strong>（组件与 reduced-motion）→ <strong>vis-utils</strong>（工具类）。
          </li>
          <li>组件变量默认值保持现有视觉；不新增主题预设，Light / Dark 仍只由 data-mode 切换。</li>
          <li>样式仍只消费 --vis-* 令牌与 Base UI 运行时变量；128 组对比度门禁不放宽。</li>
        </ul>
      </Section>

      <Section
        title="组件变量与实机示例"
        description="在组件类或祖先上设置 --vis-<component>-* 即可局部覆盖；下方按钮通过变量改为 44px 高，Alert 与 Link 使用中文文案 Provider。"
      >
        <VisibleUIProvider
          messages={{
            alertDismiss: "关闭",
            dialogClose: "关闭对话框",
            linkExternalHint: "（在新标签页打开）",
          }}
        >
          <div className="docs-row docs-contract-demo">
            <div style={{ ["--vis-button-height" as string]: "44px" } as CSSProperties}>
              <Button variant="secondary">44px 高按钮</Button>
            </div>
            <Alert tone="info" onDismiss={() => undefined} title="文案可覆写">
              内置关闭按钮已由 Provider 改为「关闭」。
            </Alert>
            <Link href="https://github.com/emVisible/VisibleUI" external>
              VisibleUI 仓库
            </Link>
          </div>
        </VisibleUIProvider>
        <div className="docs-table-wrap" tabIndex={0} role="region" aria-label="组件变量清单">
          <table className="docs-table">
            <thead>
              <tr>
                <th scope="col">组件</th>
                <th scope="col">公开变量</th>
              </tr>
            </thead>
            <tbody>
              {VARIABLES.map(([component, variables]) => (
                <tr key={component}>
                  <td>{component}</td>
                  <td className="docs-table__type">{variables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="docs-note">
          完整变量清单与合并规则见 <code>docs/architecture.md</code>；每个变量均有默认值，并由样式单测覆盖。
        </p>
      </Section>

      <Section
        title="白盒组合与 props 合并"
        description="组件由语义子部件组成，槽位使用稳定 .vis-* 类与导出子部件；状态通过 data-* 暴露，不泄漏 Base UI 内部命名空间。"
      >
        <CodeBlock code={whiteBoxCode} filename="组合契约" />
        <ul className="docs-note-list">
          <li>className 与稳定 .vis-* 类合并；style 与原生属性透传；实现 forwardRef 的部件转发 ref。</li>
          <li>
            Base UI 支持的部件（DialogTrigger/Content、Popover、Menu、Tabs 等）接受 render 委托；合并规则沿用 Base
            UI（className/style/事件/ref 合并，消费者值在冲突时优先）。纯 HTML 部件不伪造 render。
          </li>
          <li>
            状态属性：data-variant / data-size / data-tone / data-disabled / data-invalid /
            data-mode，以及各原语公开的状态 data 属性；样式只响应属性与 CSS 变量。
          </li>
        </ul>
      </Section>

      <Section
        title="文案与 i18n"
        description="轻量 messages Provider 只覆盖内置文案，不引入 locale 库或语言包；局部 props 始终优先。"
      >
        <CodeBlock code={messageCode} filename="@visible-ui/react/provider" />
        <ul className="docs-note-list">
          <li>
            键：alertDismiss（默认 Dismiss）、dialogClose（Close）、linkExternalHint（(opens in a new
            tab)）。
          </li>
          <li>无 Provider 时保持默认英文；可在应用根部包一层，也可按子树/页面局部覆写。</li>
          <li>应用负责 lang/dir 与文案翻译；表单错误文案属于应用校验逻辑，由 FieldError 传入。</li>
        </ul>
      </Section>

      <Section
        title="表单与导入边界"
        description="Field/Fieldset 位于 /field 子路径与根入口；表单库集成见 Field 文档。每个组件都可从 /button、/dialog 等子路径按需导入；需要 RSC 时由 Next App Router 直接消费。"
      >
        <ul className="docs-note-list">
          <li>
            根入口 <code>@visible-ui/react</code> 保持兼容；按需入口如 <code>@visible-ui/react/button</code> /
            <code>@visible-ui/react/field</code>。样式显式导入一次{" "}
            <code>@visible-ui/react/styles.css</code>，无需 Tailwind/PostCSS 配置。
          </li>
          <li>
            每个客户端组件模块带 <code>"use client"</code>；<code>apps/rsc-smoke</code> 验证 Server Component
            可直接消费，<code>apps/consumer-smoke</code> 验证仅导入 Button 的 JS 裁剪。
          </li>
          <li>
            体积门禁：整包 JS ≤ 45 kB min / 8.5 kB gzip、CSS ≤ 48 kB min / 6.5 kB gzip；超出需在设计记录中说明。
          </li>
        </ul>
      </Section>
    </>
  );
}
