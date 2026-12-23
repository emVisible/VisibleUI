import { Badge, Tabs, TabsContent, TabsList, TabsTrigger } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Tabs defaultValue="overview">
  <TabsList aria-label="令牌范围">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="tokens">令牌</TabsTrigger>
    <TabsTrigger value="a11y">无障碍</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="tokens">…</TabsContent>
  <TabsContent value="a11y">…</TabsContent>
</Tabs>`;

export function TabsPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · NAVIGATION"
        title="Tabs"
        lead="在同一区域切换同级内容。视觉是一条发丝下划线配 2px 强调色激活线，不用胶囊背景；行为基于 Base UI Tabs：方向键移动焦点并自动激活（activateOnFocus 默认开启），Home / End 跳转首尾。"
      />

      <Section
        title="实时示例"
        description="点击标签，或聚焦标签后用 ← → 切换。激活态是 2px 灰紫下划线；试试第四个被禁用的标签。"
      >
        <Demo layout="column" code={code} label="Tabs 示例">
          <Tabs defaultValue="overview">
            <TabsList aria-label="令牌范围">
              <TabsTrigger value="overview">概览</TabsTrigger>
              <TabsTrigger value="tokens">令牌</TabsTrigger>
              <TabsTrigger value="a11y">无障碍</TabsTrigger>
              <TabsTrigger value="experimental" disabled>
                实验性
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="docs-tab-copy">
                VisibleUI 只有一个主题 Visible，Light 与 Dark 是同一组语义令牌的两种取值；切换
                <code>data-mode</code> 即可整体换肤。
              </p>
            </TabsContent>
            <TabsContent value="tokens">
              <div className="docs-row">
                <Badge tone="accent">color</Badge>
                <Badge tone="neutral">font</Badge>
                <Badge tone="neutral">space</Badge>
                <Badge tone="neutral">radius</Badge>
                <Badge tone="neutral">shadow</Badge>
                <Badge tone="neutral">motion</Badge>
                <Badge tone="neutral">layout</Badge>
              </div>
            </TabsContent>
            <TabsContent value="a11y">
              <p className="docs-tab-copy">
                标签列表使用 <code>role="tablist"</code>，标签与面板通过
                <code>aria-controls</code> / <code>aria-labelledby</code> 关联；切换时只挂载当前面板。
              </p>
            </TabsContent>
            <TabsContent value="experimental">
              <p className="docs-tab-copy">这个面板不会通过点击或键盘被激活。</p>
            </TabsContent>
          </Tabs>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "默认 · 激活 / 未激活 / 禁用",
              children: (
                <Tabs defaultValue="active">
                  <TabsList aria-label="状态示例">
                    <TabsTrigger value="active">激活</TabsTrigger>
                    <TabsTrigger value="idle">未激活</TabsTrigger>
                    <TabsTrigger value="disabled" disabled>
                      禁用
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="active">当前面板内容</TabsContent>
                  <TabsContent value="idle">另一个面板</TabsContent>
                  <TabsContent value="disabled">不可达</TabsContent>
                </Tabs>
              ),
            },
            {
              label: "自定义激活（activateOnFocus=false）",
              children: (
                <Tabs defaultValue="a">
                  <TabsList aria-label="手动激活示例" activateOnFocus={false}>
                    <TabsTrigger value="a">A</TabsTrigger>
                    <TabsTrigger value="b">B</TabsTrigger>
                  </TabsList>
                  <TabsContent value="a">按 Enter / Space 才切换</TabsContent>
                  <TabsContent value="b">面板 B</TabsContent>
                </Tabs>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Tabs props"
          rows={[
            {
              name: "Tabs · defaultValue / value",
              type: "string | number | null",
              description: "默认或受控的激活标签值。",
            },
            {
              name: "Tabs · onValueChange",
              type: "(value, details) => void",
              description: "激活标签变化时回调（Base UI 签名）。",
            },
            {
              name: "Tabs · orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: "方向；影响方向键与 aria-orientation。",
            },
            {
              name: "TabsList · activateOnFocus",
              type: "boolean",
              default: "true",
              description: "方向键移动焦点时是否立即激活标签（本库默认开启）。",
            },
            {
              name: "TabsList · loopFocus",
              type: "boolean",
              default: "true",
              description: "到达首尾时是否循环。",
            },
            {
              name: "TabsTrigger · value",
              type: "string | number",
              description: "必填。标签对应的值，与面板 value 匹配。",
            },
            {
              name: "TabsTrigger · disabled",
              type: "boolean",
              default: "false",
              description: "禁用标签：aria-disabled，可获得焦点但不激活。",
            },
            {
              name: "TabsContent · value",
              type: "string | number",
              description: "必填。与标签值匹配的面板。",
            },
            {
              name: "TabsContent · keepMounted",
              type: "boolean",
              default: "false",
              description: "非激活时是否保留面板 DOM（用于保留内部状态）。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "根元素为 role=\"tablist\" 的标签列表与 role=\"tabpanel\" 的面板，均带 aria-orientation。",
            "标签使用 aria-selected、aria-controls；面板使用 aria-labelledby、tabIndex=0 便于 Tab 进入内容。",
            "roving tabindex：只有当前标签 tabIndex=0，其余为 -1。",
            "方向键在标签间移动焦点并自动激活；Home / End 跳到首尾；loopFocus 默认循环。",
            "禁用标签保留在 DOM 中可被发现，但不能被选中；非激活面板卸载或 hidden 并从可访问树隐藏。",
          ]}
          keys={[
            { keys: ["←", "→"], action: "切换到相邻标签（自动激活）" },
            { keys: ["Home", "End"], action: "跳到第一个 / 最后一个标签" },
            { keys: ["Tab"], action: "从标签列表进入当前面板内容" },
            { keys: ["Enter", "Space"], action: "在 activateOnFocus=false 时激活聚焦的标签" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用于同级、互斥内容的切换：概览 / 令牌 / 无障碍。",
            "标签名称保持 2–6 个字的短词，按内容分组顺序排列。",
            "面板内容较多时，确保面板内首个可聚焦元素紧跟在标签之后。",
          ]}
          donts={[
            "不要把 Tabs 当作页面级导航使用——导航用链接（hash 路由或路由库）。",
            "不要同时放超过 7 个标签；更多分组请拆成侧栏或 Select。",
            "不要隐藏当前激活状态；背景与文字的对比变化必须清晰可见。",
          ]}
        />
      </Section>
    </>
  );
}
