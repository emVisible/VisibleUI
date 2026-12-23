import { DoDont, PageHeader, Section } from "../components/PageBlocks";
import { tokenValue } from "../tokens";

const DURATIONS = [
  { key: "instant", label: "即时", usage: "状态切换不需要过渡时使用" },
  { key: "fast", label: "快速", usage: "悬停、按下、焦点环与颜色过渡" },
  { key: "base", label: "基础", usage: "下拉、气泡与对话框进出场" },
  { key: "slow", label: "较慢", usage: "较大布局展开或页面级过渡" },
];

const EASINGS = [
  { key: "out", usage: "进入、退出与位移；Axis 的 ease-edge，默认优先" },
  { key: "standard", usage: "颜色、边框与背景微交互；Stoa 的 motion-ease" },
  { key: "inOut", usage: "屏内往返、展开与收起" },
];

function curvePath(value: string): string {
  const nums = (value.match(/-?\d*\.?\d+/g) ?? [0, 0, 1, 1]).map(Number);
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = nums;
  const X = (x: number) => 4 + x * 92;
  const Y = (y: number) => 96 - y * 92;
  return `M ${X(0)} ${Y(0)} C ${X(x1)} ${Y(y1)}, ${X(x2)} ${Y(y2)}, ${X(1)} ${Y(1)}`;
}

export function MotionPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOUNDATIONS · MOTION"
        title="动效"
        lead="短、快、可关闭。动效只用于交代状态变化与空间关系，时长集中在 140–320ms：换色 140ms、展开 220ms、大布局 320ms，使用 Axis 的 ease-edge 与 Stoa 的 motion-ease，并尊重 prefers-reduced-motion。"
      />

      <Section
        title="时长"
        description="令牌 motion.duration.* 统一控制过渡与动画时长。"
      >
        <div className="docs-duration-list">
          {DURATIONS.map((item) => {
            const ms = Number.parseFloat(tokenValue(`motion.duration.${item.key}`));
            return (
              <div className="docs-duration" key={item.key}>
                <div className="docs-duration__head">
                  <code>motion.duration.{item.key}</code>
                  <span className="docs-duration__value">{tokenValue(`motion.duration.${item.key}`)}</span>
                </div>
                <div className="docs-duration__track" aria-hidden="true">
                  <span
                    className="docs-duration__bar"
                    style={{ width: `${Math.max(2, (ms / 320) * 100)}%` }}
                  />
                </div>
                <p>{item.usage}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        title="缓动"
        description="三条 cubic-bezier 曲线覆盖进入、微交互与往返。曲线卡片按令牌值实时绘制。"
      >
        <div className="docs-ease-grid">
          {EASINGS.map((item) => {
            const value = tokenValue(`motion.ease.${item.key}`);
            return (
              <div className="docs-ease" key={item.key}>
                <div className="docs-ease__head">
                  <code>motion.ease.{item.key}</code>
                  <span className="docs-ease__value">{value}</span>
                </div>
                <svg
                  className="docs-ease__curve"
                  viewBox="0 0 100 100"
                  role="img"
                  aria-label={`motion.ease.${item.key} 曲线`}
                >
                  <line x1="4" y1="96" x2="96" y2="96" className="docs-ease__axis" />
                  <line x1="4" y1="4" x2="4" y2="96" className="docs-ease__axis" />
                  <line x1="4" y1="96" x2="96" y2="4" className="docs-ease__diag" />
                  <path d={curvePath(value)} className="docs-ease__path" />
                </svg>
                <p>{item.usage}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        title="过渡示例"
        description="把指针悬停或键盘聚焦在卡片上，感受三档时长。VisibleUI 组件在全部样式中使用同样的节奏：140ms 换色、220ms 浮层、320ms 大布局。"
      >
        <div className="docs-motion-demos">
          {(["fast", "base", "slow"] as const).map((duration) => (
            <button
              type="button"
              className="docs-motion-demo"
              key={duration}
              style={{ transitionDuration: `var(--vis-motion-duration-${duration})` }}
            >
              <span className="docs-motion-demo__name">motion.duration.{duration}</span>
              <span className="docs-motion-demo__value">{tokenValue(`motion.duration.${duration}`)}</span>
            </button>
          ))}
        </div>
        <p className="docs-caption">
          在 <code>prefers-reduced-motion: reduce</code> 下，组件库把过渡缩短至 0.01ms 并停用加载旋转动画。
        </p>
      </Section>

      <Section title="使用规则">
        <DoDont
          dos={[
            "只过渡 opacity、transform 与颜色，避免触发布局抖动。",
            "浮层用淡入 + 4px 以内位移，时长不超过 220ms；不做缩放或回弹。",
            "为减少动效偏好提供降级，加载态保留可读的 aria-busy。",
          ]}
          donts={[
            "不做弹跳、缩放或超过 320ms 的入场动画。",
            "不用动效阻塞操作，或让用户等待动画结束才能继续。",
            "不让动效成为唯一的关键信息载体。",
          ]}
        />
      </Section>
    </>
  );
}
