import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Accordion defaultValue={["tokens"]}>
  <AccordionItem value="tokens">
    <AccordionHeader>
      <AccordionTrigger>令牌从哪里来？</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      唯一事实源是 DTCG JSON，构建脚本生成 CSS / TS / RN / 清单。
    </AccordionPanel>
  </AccordionItem>
</Accordion>`;

export function AccordionPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · DISCLOSURE"
        title="Accordion"
        lead="折叠面板，用于 FAQ 与分组说明。发丝线列表、衬线之外的中性无衬线问题文字、右侧箭头随展开旋转；基于 Base UI Accordion，并额外提供方向键 / Home / End 的触发器间移动。"
      />

      <Section
        title="实时示例"
        description="默认只展开一项；点击问题或聚焦后用 ↑ ↓ 移动、Enter / Space 切换。第四项演示禁用状态。"
      >
        <Demo layout="column" code={code}>
          <Accordion defaultValue={["tokens"]}>
            <AccordionItem value="tokens">
              <AccordionHeader>
                <AccordionTrigger>令牌从哪里来？</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                唯一事实源是 packages/tokens/tokens/visible.tokens.json（DTCG 2025.10
                兼容）；构建脚本生成 CSS 变量、TypeScript、RN 主题与清单。
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="theme">
              <AccordionHeader>
                <AccordionTrigger>有哪些主题？</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                只有 Visible 一个主题，Light / Dark 两种模式通过 data-mode 切换，不设多主题预设。
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="shape">
              <AccordionHeader>
                <AccordionTrigger>为什么所有组件都是直角？</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                对齐 Axis × Stoa 的锐利编辑风：圆角令牌全部为 0，阴影只有 shadow.none，层次由
                bg.canvas / bg.surface / bg.raised 与 1px 边框表达。
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="nested" disabled>
              <AccordionHeader>
                <AccordionTrigger>支持嵌套子面板吗？</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>当前版本暂不支持嵌套，后续按需求评估。</AccordionPanel>
            </AccordionItem>
          </Accordion>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "默认收起",
              children: (
                <span className="docs-state__text">
                  触发器 aria-expanded="false"，面板不挂载；只渲染问题行。
                </span>
              ),
            },
            {
              label: "展开",
              children: (
                <span className="docs-state__text">
                  面板高度从 0 过渡到 --accordion-panel-height（220ms ease-out），箭头旋转 180° 并转灰紫。
                </span>
              ),
            },
            {
              label: "单项 / 多项",
              children: (
                <span className="docs-state__text">
                  默认单项展开；传入 multiple 与 defaultValue={["a", "b"]} 可同时展开多项。
                </span>
              ),
            },
            {
              label: "禁用项",
              children: (
                <span className="docs-state__text">
                  AccordionItem 传 disabled：触发器 native disabled、颜色降为 fg.disabled，方向键跳过。
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Accordion props"
          rows={[
            {
              name: "Accordion · multiple",
              type: "boolean",
              default: "false",
              description: "是否允许同时展开多项；默认 false（打开新项会收起旧项）。",
            },
            {
              name: "Accordion · defaultValue / value / onValueChange",
              type: "string[]",
              description: "非受控或受控的展开项数组（Base UI 1.10 的 AccordionValue 始终为数组）。",
            },
            {
              name: "Accordion · orientation / disabled / loopFocus / keepMounted",
              type: "Base UI Root 属性",
              default: "vertical / false / true / false",
              description:
                "VisibleUI 自建 roving 的方向键映射（vertical ↑↓ / horizontal ←→）、整体禁用、首尾是否循环焦点、是否保留收起面板的 DOM。Base UI 1.10 按新版 APG 将 loopFocus / orientation 标为弃用；这里的 roving 是 VisibleUI 的刻意增强。",
            },
            {
              name: "AccordionItem · value / disabled",
              type: "string | number / boolean",
              description: "项的唯一值，以及是否禁用该项。",
            },
            {
              name: "AccordionHeader · render",
              type: "ReactElement",
              description: "标题容器默认渲染 h3；可通过 render={<h2 />} 调整大纲层级。",
            },
            {
              name: "AccordionTrigger · icon",
              type: "ReactNode",
              description: "覆盖右侧装饰图标（默认 ChevronDown，16px，自动旋转）。",
            },
            {
              name: "AccordionPanel · keepMounted",
              type: "boolean",
              default: "false",
              description: "收起时是否保留内容 DOM；面板高度使用 --accordion-panel-height 过渡。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "AccordionHeader 默认渲染 h3；请按页面大纲选择层级（通过 render 改成 h2 等），不要跳级。",
            "触发器是原生 <button>，带 aria-expanded 与 aria-controls；面板通过 aria-labelledby 关联触发器。",
            "在 Base UI 1.10 / 新版 APG 的默认 Tab 行为之上，VisibleUI 刻意补充触发器间 roving 焦点：按 orientation 用 ↑ ↓ 或 ← → 移到相邻启用项，Home / End 到首尾；loopFocus=false 时首尾不循环，并自动跳过禁用项。",
            "Enter / Space 切换当前项；禁用项使用 native disabled，不被激活也不进入方向键序列。",
            "面板高度过渡使用 --accordion-panel-height 与 220ms ease-out；prefers-reduced-motion 下停用过渡，直接展开。",
          ]}
          keys={[
            { keys: ["Tab"], action: "进入 / 离开折叠面板的触发器" },
            { keys: ["↑", "↓"], action: "移动到上一个 / 下一个启用项" },
            { keys: ["Home", "End"], action: "跳到第一个 / 最后一个启用项" },
            { keys: ["Enter", "Space"], action: "展开 / 收起当前项" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用于 FAQ、补充说明、高级设置等用户可以按需阅读的内容。",
            "问题写成一句完整、可扫读的短问句或主题句。",
            "默认只展开最相关的一项，或用 defaultValue 留空让用户自己选择。",
          ]}
          donts={[
            "不要把关键流程或必须阅读的错误信息折叠起来。",
            "不要在同一页面嵌套多层 Accordion；需要时改用 Tabs 或独立页面。",
            "不要用 Accordion 代替导航菜单；它是内容披露，不是动作列表。",
          ]}
        />
      </Section>
    </>
  );
}
