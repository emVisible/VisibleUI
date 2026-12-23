import { Badge } from "@visible-ui/react";
import { contrastRatio } from "../color";
import { useMode } from "../mode";
import { PageHeader, Section } from "../components/PageBlocks";
import {
  localPath,
  primitiveColorManifest,
  semanticTokens,
  tokenManifest,
  type TokenEntry,
  type TokenMode,
} from "../tokens";

const GROUPS = [
  { title: "背景", prefix: "bg" },
  { title: "前景", prefix: "fg" },
  { title: "边框", prefix: "border" },
  { title: "强调", prefix: "accent" },
  { title: "焦点", prefix: "focus" },
  { title: "状态", prefix: "status" },
];

const CONTRAST_PAIRS: { label: string; fg: string; bg: string; threshold: number }[] = [
  { label: "正文 / 画布", fg: "fg.primary", bg: "bg.canvas", threshold: 4.5 },
  { label: "正文 / 表面", fg: "fg.primary", bg: "bg.surface", threshold: 4.5 },
  { label: "正文 / 浮起层", fg: "fg.primary", bg: "bg.raised", threshold: 4.5 },
  { label: "次要文字 / 浮起层", fg: "fg.secondary", bg: "bg.raised", threshold: 4.5 },
  { label: "元信息 / 表面", fg: "fg.tertiary", bg: "bg.surface", threshold: 4.5 },
  { label: "强调文字 / 画布", fg: "accent.fg", bg: "bg.canvas", threshold: 4.5 },
  { label: "强调实底文字 / 强调实底", fg: "accent.on", bg: "accent.default", threshold: 4.5 },
  { label: "危险文字 / 危险浅底", fg: "status.dangerFg", bg: "status.dangerSoft", threshold: 4.5 },
  { label: "成功文字 / 成功浅底", fg: "status.successFg", bg: "status.successSoft", threshold: 4.5 },
  { label: "提示气泡文字 / 墨底", fg: "fg.inverse", bg: "fg.primary", threshold: 4.5 },
  { label: "焦点环 / 浮起层", fg: "focus.ring", bg: "bg.raised", threshold: 3 },
  { label: "控件边框 / 画布", fg: "border.control", bg: "bg.canvas", threshold: 3 },
];

function semValue(mode: TokenMode, rel: string): string {
  return (
    tokenManifest.find((t) => t.mode === mode && t.path === `color.semantic.${mode}.${rel}`)
      ?.value ?? ""
  );
}

function Swatch({ entry }: { entry: TokenEntry }) {
  const overlay = entry.cssVar === "--vis-color-bg-overlay";
  return (
    <div className="docs-swatch">
      <div
        className="docs-swatch__chip"
        style={{
          background: overlay
            ? `linear-gradient(var(${entry.cssVar}), var(${entry.cssVar})), var(--vis-color-bg-canvas)`
            : `var(${entry.cssVar})`,
        }}
      />
      <span className="docs-swatch__name">{localPath(entry)}</span>
      <span className="docs-swatch__meta">
        {entry.value}
        <br />
        {entry.cssVar}
      </span>
    </div>
  );
}

export function ColorsPage() {
  const mode = useMode();
  const primitives = primitiveColorManifest();

  return (
    <>
      <PageHeader
        eyebrow="FOUNDATIONS · COLOR"
        title="颜色"
        lead="语义色随 Light / Dark 切换，primitive 色板保持不变。组件只引用语义令牌，所有关键配对都经过 WCAG 2.2 对比度门禁。"
      />

      <Section
        title={`当前模式语义色 · ${mode === "light" ? "Light" : "Dark"}`}
        description="以下色块直接读取当前模式下的 --vis-* 变量：暖纸与暖黑对齐，灰紫强调，橄榄 / 赭石 / 砖红表达状态。切换右上角的模式开关，可以看到语义映射如何随模式变化。"
      >
        <div className="docs-swatch-groups">
          {GROUPS.map((group) => (
            <div className="docs-swatch-group" key={group.prefix}>
              <h3>{group.title}</h3>
              <div className="docs-swatches">
                {semanticTokens(mode, group.prefix).map((entry) => (
                  <Swatch entry={entry} key={entry.cssVar} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Primitive 色板"
        description="Primitive 是语义层的原料，不随模式变化（neutral / violet / green / amber / red）。业务代码与组件 CSS 应始终使用语义色，而不是直接消费 primitive。"
      >
        <div className="docs-table-wrap docs-scale-wrap" tabIndex={0} role="region" aria-label="Primitive 色板">
          <div className="docs-scales">
            {primitives.map((group) => (
              <div className="docs-scale" key={group.name}>
                <span className="docs-scale__name">{group.name}</span>
                <div className="docs-scale__chips">
                  {group.entries.map((entry) => (
                    <div className="docs-scale__item" key={entry.path}>
                      <span
                        className="docs-scale__chip"
                        title={`${entry.path} — ${entry.value}`}
                        style={{ background: entry.value }}
                      />
                      <span className="docs-scale__value">{entry.value.replace("#", "")}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        title="对比度门禁"
        description="门禁使用 WCAG 2.2 对比度公式（先按 alpha 合成），文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1。APCA 暂不作为门禁标准。下表为当前模式下由清单值实时计算的结果。"
      >
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th scope="col">组合</th>
                <th scope="col">前景</th>
                <th scope="col">背景</th>
                <th scope="col">对比度</th>
                <th scope="col">门禁</th>
              </tr>
            </thead>
            <tbody>
              {CONTRAST_PAIRS.map((pair) => {
                const fg = semValue(mode, pair.fg);
                const bg = semValue(mode, pair.bg);
                const ratio = contrastRatio(fg, bg);
                const ok = ratio !== null && ratio >= pair.threshold;
                return (
                  <tr key={pair.label}>
                    <td className="docs-table__plain">{pair.label}</td>
                    <td className="docs-table__type">
                      {pair.fg} · {fg}
                    </td>
                    <td className="docs-table__type">
                      {pair.bg} · {bg}
                    </td>
                    <td className="docs-table__type">
                      {ratio === null ? "—" : `${ratio.toFixed(2)}:1`}
                    </td>
                    <td>
                      <Badge tone={ok ? "success" : "danger"} size="sm">
                        {ok ? "通过" : "未通过"} ≥ {pair.threshold}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="docs-caption">
          完整门禁覆盖 128 组配对（含文本、反色、非文本配对），通过 <code>pnpm check:contrast</code> 执行。
        </p>
      </Section>
    </>
  );
}
