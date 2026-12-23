import { useState } from "react";
import { VisibleMark } from "@visible-ui/icons";
import { Skeleton, Switch } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<div role="status" aria-busy={loading} aria-live="polite">
  {loading ? (
    <>
      <span className="vis-visually-hidden">正在加载令牌管线说明</span>
      <Skeleton width={40} height={40} />
      <Skeleton lines={3} />
    </>
  ) : (
    <RealContent />
  )}
</div>`;

export function SkeletonPage() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FEEDBACK"
        title="Skeleton"
        lead="安静的加载占位：直角平面块 + 1.6s 透明度脉冲，没有渐变扫光。支持单块与多行文本；本身装饰性（aria-hidden），加载状态由容器上的 aria-busy 与视觉隐藏文案承担。"
      />

      <Section title="实时示例" description="切换「加载中」，观察骨架与真实内容之间的切换、aria-busy 与读屏状态。">
        <Demo
          layout="column"
          code={code}
          controls={<Switch label="加载中" checked={loading} onCheckedChange={setLoading} />}
        >
          <div className="docs-row">
            <div
              className="docs-skeleton-demo"
              role="status"
              aria-busy={loading}
              aria-live="polite"
            >
              {loading ? (
                <>
                  <span className="vis-visually-hidden">正在加载令牌管线说明</span>
                  <div className="docs-skeleton-demo__head">
                    <Skeleton width={40} height={40} />
                    <Skeleton lines={2} width="60%" />
                  </div>
                  <Skeleton lines={3} />
                </>
              ) : (
                <>
                  <div className="docs-skeleton-demo__head">
                    <span className="docs-mark-card__tile docs-mark-card__tile--sm">
                      <VisibleMark
                        size={18}
                        dotColor="var(--vis-color-violet-400)"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="docs-skeleton-demo__title">令牌管线</span>
                  </div>
                  <div className="docs-skeleton-demo__body">
                    <span className="docs-skeleton-demo__text">
                      一份 DTCG JSON 生成 CSS 变量、TypeScript、RN 主题与清单。
                    </span>
                    <span className="docs-skeleton-demo__text">
                      修改令牌后运行 <code>pnpm build:tokens</code>，所有产物同步更新。
                    </span>
                  </div>
                </>
              )}
            </div>
            <span className="docs-live" role="status" aria-live="polite">
              {loading ? "加载中（骨架占位）" : "已载入真实内容"}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "单行 · 60%",
              children: <Skeleton width="60%" />,
            },
            {
              label: "媒体块 · 160 × 96",
              children: <Skeleton width={160} height={96} />,
            },
            {
              label: "方片 · 40 × 40",
              children: <Skeleton width={40} height={40} />,
            },
            {
              label: "文本 · 3 行",
              children: <Skeleton lines={3} />,
            },
            {
              label: "文本 · 2 行（末行 40%）",
              children: <Skeleton lines={2} lastLineWidth="40%" />,
            },
            {
              label: "文本 · 自定义行高 16px",
              children: <Skeleton lines={2} height={16} lastLineWidth="70%" />,
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Skeleton props"
          rows={[
            {
              name: "width",
              type: "number | string",
              default: '"100%"',
              description: "CSS 宽度；数字按 px 处理。lines 模式下每行默认 100%。",
            },
            {
              name: "height",
              type: "number | string",
              default: "block 16px · line 12px",
              description: "CSS 高度；数字按 px 处理。设置后覆盖 lines 的默认行高。",
            },
            {
              name: "lines",
              type: "number",
              default: "0",
              description: "大于 0 时渲染堆叠的文本行，而不是单个方块。",
            },
            {
              name: "lastLineWidth",
              type: "number | string",
              default: '"62%"',
              description: "lines > 1 时最后一行的宽度，模拟段落自然收尾。",
            },
            {
              name: "className / style / …rest",
              type: "HTMLAttributes<HTMLSpanElement>",
              description: "根 span 的样式与其余属性透传；组件固定输出 aria-hidden=\"true\"。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "Skeleton 固定输出 aria-hidden=\"true\"，读屏跳过纯装饰的占位块。",
            "加载区域使用 role=\"status\" + aria-busy=\"true\" + aria-live=\"polite\"，并在骨架内提供视觉隐藏文案（如「正在加载令牌管线说明」）。",
            "载入完成后移除 aria-busy 与骨架，替换为真实内容；失败的请求应显示错误与重试，而不是无限骨架。",
            "脉冲动画使用 opacity 关键帧（1.6s），不依赖渐变；prefers-reduced-motion 下停用动画，静态色块仍清晰可辨。",
            "骨架尺寸尽量贴近真实内容布局，减少载入完成时的跳动；不要用假文字或过期数据填充。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用与最终内容相近的块尺寸和行数占位（方片 40×40、2–3 行文本、末行缩短）。",
            "在容器上声明 role=\"status\"、aria-busy 与视觉隐藏的加载文案。",
            "加载超过数秒时补充进度说明或取消入口，避免无限等待。",
          ]}
          donts={[
            "不要用渐变扫光、弹跳或高对比闪烁；脉冲要安静克制。",
            "不要在骨架里放真实或编造的数据——载入后直接替换为真实内容。",
            "不要在按钮或输入框内部使用大块骨架；按钮已有 loading 态。",
          ]}
        />
      </Section>
    </>
  );
}
