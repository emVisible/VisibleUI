import type { CSSProperties } from "react";
import { Alert, Button, Link, VisibleUIProvider } from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../components/PageBlocks";

const layerCode = `@layer vis-tokens, vis-base, vis-components, vis-utils;

/* 组件覆盖用 --vis-<component>-* 变量，不改主题： */
.my-toolbar .vis-button { --vis-button-height: 44px; }
.my-form .vis-combobox__control { --vis-combobox-height: 40px; }`;

const messageCode = `<VisibleUIProvider
  messages={{
    alertDismiss: "关闭",
    codeCopy: "复制",
    codeCopied: "已复制",
    codeCopyFailed: "复制失败",
    dialogClose: "关闭对话框",
    linkExternalHint: "（在新标签页打开）",
    numberFieldDecrement: "减少",
    numberFieldIncrement: "增加",
    comboboxClear: "清除",
    comboboxToggle: "展开选项",
    comboboxRemove: "移除",
    toastDismiss: "关闭通知",
    toastRegion: "通知",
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
  ["Combobox", "--vis-combobox-height · padding-x · button-size · item-min-height · item-padding-y/x"],
  ["NumberField", "--vis-number-field-height · padding-x · step-width"],
  ["Checkbox / Switch", "--vis-checkbox-size · --vis-switch-width · height · thumb-size · travel"],
  ["Badge", "--vis-badge-height · padding-x"],
  ["Alert", "--vis-alert-padding-y · padding-x · rule-width"],
  ["Card", "--vis-card-padding"],
  ["Tabs", "--vis-tabs-gap · tab-height · tab-padding-x"],
  ["Dialog", "--vis-dialog-max-width · padding"],
  ["Drawer", "--vis-drawer-width · sheet-height · padding · max-width"],
  ["Toast", "--vis-toast-max-width · padding-y · padding-x"],
  ["Tooltip", "--vis-tooltip-max-width · padding-y · padding-x"],
  ["Popover", "--vis-popover-width · padding"],
  ["Menu", "--vis-menu-min-width · max-width · padding · item-min-height · item-padding-y/x"],
  ["Accordion", "--vis-accordion-trigger-min-height · trigger-padding-y · content-max-width"],
  ["Table", "--vis-table-radius · cell-padding-y · cell-padding-x"],
  ["DataTable", "--vis-data-table-gap · radius · toolbar-gap · cell-padding-y/x"],
  ["Link / Kbd", "--vis-link-color · underline-offset · --vis-kbd-height · min-width · padding-x"],
  ["Separator / Skeleton", "--vis-separator-thickness · --vis-skeleton-line-height"],
  ["NavList", "--vis-nav-list-gap · group-gap · item-height · padding-x · font-size"],
  ["ScrollArea", "--vis-scroll-area-size · thumb · thumb-hover · thumb-inset · track"],
  ["CodeBlock", "--vis-code-block-padding-x · padding-y · font-size · header-height · bg · header-bg · border"],
];

export function ContractsPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOUNDATIONS · CONTRACTS"
        title="契约"
        lead="白盒组合、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界的契约。"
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
            toastDismiss: "关闭通知",
            toastRegion: "通知",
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
            键：alertDismiss（Dismiss）、dialogClose（Close）、linkExternalHint（(opens in a new tab)）、
            numberFieldDecrement / numberFieldIncrement（Decrease / Increase）、comboboxClear /
            comboboxToggle / comboboxRemove（Clear / Toggle options / Remove）、toastDismiss / toastRegion
            （Dismiss notification / Notifications）。
          </li>
          <li>无 Provider 时保持默认英文；可在应用根部包一层，也可按子树/页面局部覆写。</li>
          <li>应用负责 lang/dir 与文案翻译；表单错误文案属于应用校验逻辑，由 FieldError 传入。</li>
        </ul>
      </Section>

      <Section
        title="表单与导入边界"
        description="Field/Fieldset 位于 /field；新组件提供 /combobox、/number-field、/toast、/drawer、/data-table 子路径与根入口导出。每个组件都可按需导入；需要 RSC 时由 Next App Router 直接消费。"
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

      <Section
        title="v0.4 组合与行为边界"
        description="新组件继续遵守同一白盒契约：Base UI 原语在内部，公开 API 与样式槽位稳定；Pattern、表单库与复杂数据组合只做组合，不另造行为层。"
      >
        <ul className="docs-note-list">
          <li>
            <strong>表单闭环：</strong> NumberField（step/min/max/格式化/禁用/只读）与 Combobox（单选/多选、异步
            loading/loadError、标签移除）可独立带字段壳或配合 Field/Fieldset；字段错误统一通过 error /
            FieldError 关联。
          </li>
          <li>
            <strong>反馈与浮层：</strong> ToastProvider + useToast 提供队列、live region、自动关闭、撤销 action 与
            promise；Drawer 提供四个 placement（bottom 即 Sheet）与焦点陷阱/滚动锁；破坏性确认复用 Dialog 的{" "}
            <code>role="alertdialog"</code>。
          </li>
          <li>
            <strong>数据组合：</strong> DataTable 仅组合 Table + TextField/Select/Checkbox/Button/Skeleton，不改变
            Table 语义，不引入虚拟滚动或重型数据依赖；大数据与服务端筛选按 loading/error/onRetry/受控选择接入。
          </li>
          <li>
            <strong>决策与延后：</strong> DatePicker/Calendar、OTP/Password、Command Palette 未触发真实任务需求，保持延后并记录
           触发条件；不产生半成品 API；表单状态由 React Hook Form / TanStack Form 或应用管理。
          </li>
        </ul>
      </Section>

      <Section
        title="AI 可读文档（v0.5）"
        description="从 docs 单一源生成静态 Markdown 与 llms.txt，供 agent 检索；生成物禁手改，stale 与站内链接由门禁校验。"
      >
        <ul className="docs-note-list">
          <li>
            <a href="/llms.txt">/llms.txt</a>：全部 39 页的标题、摘要、站内链接与分组索引。
          </li>
          <li>
            <code>/llms/&lt;slug&gt;.md</code>：每页 Markdown（标题、说明、示例、Props、无障碍/键盘、Do / Don't 与 Pattern 边界）。
          </li>
          <li>
            生成：先 <code>pnpm build</code>，再 <code>pnpm docs:generate</code>；校验：<code>pnpm docs:check</code>，已接入 <code>pnpm check</code>。
          </li>
          <li>
            MCP / Agent Skills 未触发真实调用需求，按 <code>docs/adr-v0.5-gate.md</code> 记录延后与重评条件；不手改生成物。
          </li>
        </ul>
      </Section>
    </>
  );
}
