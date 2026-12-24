import { useState } from "react";
import type { CSSProperties } from "react";
import { ScrollArea, Select } from "@visible-ui/react";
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

const code = `<ScrollArea className="panel" axis="vertical" tabIndex={0} aria-label="最近更新">
  <ol>…</ol>
</ScrollArea>

/* 组件变量可局部覆盖 */
.my-rail .vis-scroll-area {
  --vis-scroll-area-thumb: var(--vis-color-accent-default);
}`;

const ROWS = [
  "Button · 主操作与加载态",
  "TextField · 标签、说明与错误",
  "Select · 单选列表",
  "Combobox · 搜索与多选",
  "NumberField · 步进与范围",
  "Checkbox · 复选与不确定态",
  "Switch · 二元设置",
  "Tabs · 下划线标签页",
  "Dialog · 模态对话框",
];

const PANELS = ["01 · 令牌", "02 · 组件", "03 · 文档", "04 · 产物", "05 · 验收"];

const MATRIX = [
  "r1c1", "r1c2", "r1c3", "r1c4", "r1c5", "r1c6",
  "r2c1", "r2c2", "r2c3", "r2c4", "r2c5", "r2c6",
  "r3c1", "r3c2", "r3c3", "r3c4", "r3c5", "r3c6",
  "r4c1", "r4c2", "r4c3", "r4c4", "r4c5", "r4c6",
  "r5c1", "r5c2", "r5c3", "r5c4", "r5c5", "r5c6",
  "r6c1", "r6c2", "r6c3", "r6c4", "r6c5", "r6c6",
];

type Axis = "vertical" | "horizontal" | "both";

export function ScrollAreaPage() {
  const [axis, setAxis] = useState<Axis>("vertical");

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · LAYOUT"
        title="ScrollArea"
        lead="令牌化滚动区域：内部保留原生滚动，由组件绘制直角发丝滑块。"
      />

      <Section title="实时示例" description="切换滚动轴：纵向列表、横向面板与双向矩阵共用同一容器与滑块样式。">
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="axis">
              <Select
                aria-label="axis"
                size="sm"
                options={[
                  { value: "vertical", label: "vertical" },
                  { value: "horizontal", label: "horizontal" },
                  { value: "both", label: "both" },
                ]}
                value={axis}
                onValueChange={(value) => setAxis((value ?? "vertical") as Axis)}
              />
            </Control>
          }
        >
          {axis === "vertical" ? (
            <ScrollArea
              className="docs-scroll-demo"
              tabIndex={0}
              aria-label="纵向滚动示例"
            >
              {ROWS.map((row, index) => (
                <div className="docs-scroll-demo__row" key={row}>
                  <span className="docs-scroll-demo__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="docs-scroll-demo__label">{row}</span>
                </div>
              ))}
            </ScrollArea>
          ) : null}
          {axis === "horizontal" ? (
            <ScrollArea
              className="docs-scroll-demo"
              axis="horizontal"
              tabIndex={0}
              aria-label="横向滚动示例"
            >
              <div className="docs-scroll-demo__panels">
                {PANELS.map((panel) => (
                  <div className="docs-scroll-demo__panel" key={panel}>
                    <span className="docs-scroll-demo__index">{panel}</span>
                    <span className="docs-caption">横向滚动查看下一列</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : null}
          {axis === "both" ? (
            <ScrollArea
              className="docs-scroll-demo docs-scroll-demo--both"
              axis="both"
              tabIndex={0}
              aria-label="双向滚动示例"
            >
              <div className="docs-scroll-demo__matrix">
                {MATRIX.map((cell) => (
                  <div className="docs-scroll-demo__cell" key={cell}>
                    {cell}
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : null}
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "默认 · 纵向",
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={{ height: 110, maxWidth: 260 }}
                  tabIndex={0}
                  aria-label="默认纵向滚动"
                >
                  {ROWS.slice(0, 5).map((row, index) => (
                    <div className="docs-scroll-demo__row" key={row}>
                      <span className="docs-scroll-demo__index">0{index + 1}</span>
                      <span className="docs-scroll-demo__label">{row}</span>
                    </div>
                  ))}
                </ScrollArea>
              ),
            },
            {
              label: "强调色滑块 · 变量覆写",
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={
                    {
                      height: 110,
                      maxWidth: 260,
                      "--vis-scroll-area-thumb": "var(--vis-color-accent-default)",
                    } as CSSProperties
                  }
                  tabIndex={0}
                  aria-label="强调色滑块示例"
                >
                  {ROWS.slice(0, 5).map((row, index) => (
                    <div className="docs-scroll-demo__row" key={row}>
                      <span className="docs-scroll-demo__index">0{index + 1}</span>
                      <span className="docs-scroll-demo__label">{row}</span>
                    </div>
                  ))}
                </ScrollArea>
              ),
            },
            {
              label: "未溢出 · 不出现滑块",
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={{ height: 96, maxWidth: 260 }}
                  aria-label="未溢出示例"
                >
                  <div className="docs-scroll-demo__row">只有一行内容</div>
                  <div className="docs-scroll-demo__row">不显示滑块</div>
                </ScrollArea>
              ),
            },
            {
              label: "容器内滚动 · 内容保持 DOM 顺序",
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={{ height: 110, maxWidth: 260 }}
                  tabIndex={0}
                  aria-label="容器内滚动示例"
                >
                  <div className="docs-scroll-demo__row">初始可见区</div>
                  <div className="docs-scroll-demo__row">继续向下滚动</div>
                  <div className="docs-scroll-demo__row">焦点留在容器上</div>
                  <div className="docs-scroll-demo__row">末项</div>
                </ScrollArea>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="ScrollArea props"
          rows={[
            {
              name: "axis",
              type: '"vertical" | "horizontal" | "both"',
              default: '"vertical"',
              description: "滚动方向；同时决定显示纵向、横向或两条滚动轨道。",
            },
            {
              name: "scrollbar",
              type: '"visible" | "hidden"',
              default: '"visible"',
              description: "是否绘制滚动条轨道；hidden 隐藏滑块但保留原生滚动与键盘可达性。",
            },
            {
              name: "viewportClassName",
              type: "string",
              description: "可选，附加到内部滚动 viewport 的类名。",
            },
            {
              name: "tabIndex / role / aria-* / onScroll",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "转发到内部滚动 viewport；传入 aria-label 或 aria-labelledby 时 role 默认为 region，onScroll 在原生滚动后触发。",
            },
            {
              name: "className / style / …rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "根容器样式类、尺寸与数据属性透传；ref 指向根容器。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "内部 viewport 保留原生 overflow 滚动：滚轮、触控板、触摸与键盘滚动行为不变；原生滚动条被隐藏，视觉滑块由组件绘制并标记 aria-hidden。",
            "独立滚动区传入 tabIndex={0} 与 aria-label（或 aria-labelledby）时，viewport 自动成为带名称的 region 地标，键盘可聚焦后用方向键、PageUp/PageDown、Home/End 滚动。",
            "默认滑块使用 border.strong，悬停/拖动为 accent.default 与 accent.active，槽位固定 8px、滑块 4px 直角；位于 bg.canvas、bg.surface 与 bg.raised 上均可辨认。",
            "滑块支持指针拖动与点击轨道定位，使用 setPointerCapture 保持拖动；ResizeObserver 与 MutationObserver 在内容变化后重新计算长度。",
            "--vis-scroll-area-* 变量可局部覆写滑块与槽位；不要移除 viewport 的 focus-visible 轮廓。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 ScrollArea 约束侧栏、代码区、列表或面板的高度，让滚动发生在局部。",
            "为键盘可达的独立滚动区补 tabIndex={0} 与可访问名称，让它成为有名称的滚动 region。",
            "需要语义强调时只覆写 --vis-scroll-area-* 变量，不复制组件内部的 rail / thumb 结构。",
          ]}
          donts={[
            "不要在页面主滚动上再包一层固定高度容器，形成双重纵向滚动。",
            "不要用圆角、阴影或渐变滑块；滚动条遵循直角发丝语言。",
            "不要用 overflow: hidden 裁掉内容来替代滚动——用户需要可见的滚动位置提示。",
          ]}
        />
      </Section>
    </>
  );
}
