import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "@visible-ui/icons";
import { TextField } from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../components/PageBlocks";
import { useMode } from "../mode";
import { tokenManifest, valueInMode } from "../tokens";

const commands = `pnpm build:tokens     # 生成 CSS 变量 / TS / RN 主题 / 清单
pnpm check:contrast   # WCAG 2.2 对比度门禁
pnpm test             # tokens + react + native 单测
pnpm build            # 构建全部包与文档站
pnpm test:e2e         # Playwright / axe / 截图基线`;

const nativeSnippet = `import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;          // 与 Web 同一语义令牌
theme.spacing[4];               // 16（number）
theme.radius.md;                // 0（直角，number）
theme.typography.family.sans;   // string[]，供 RN 按平台回退
theme.motion.duration.base;     // 220（ms）`;

const OUTPUTS = [
  { file: "tokens.css", desc: "CSS 变量与 data-mode 模式选择器" },
  { file: "tokens.ts", desc: "primitives / semanticColors / scales / manifest" },
  { file: "native.ts · native.json", desc: "React Native 主题（颜色、间距、圆角、字体、动效）" },
  { file: "manifest.json", desc: "全量令牌清单，供文档与工具消费" },
];

export function TokensPage() {
  const mode = useMode();
  const [query, setQuery] = useState("");

  const available = useMemo(
    () => tokenManifest.filter((entry) => entry.mode === null || entry.mode === mode),
    [mode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return available;
    return available.filter((entry) => {
      const value = valueInMode(entry, mode);
      return (
        entry.path.toLowerCase().includes(q) ||
        entry.cssVar.toLowerCase().includes(q) ||
        value.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q)
      );
    });
  }, [available, mode, query]);

  return (
    <>
      <PageHeader
        eyebrow="FOUNDATIONS · TOKENS"
        title="令牌"
        lead="唯一事实源是 packages/tokens/tokens/visible.tokens.json（DTCG 2025.10 兼容）。构建脚本把它投影为 CSS 变量、TypeScript、React Native 主题与清单，组件与文档都只消费生成产物。"
      />

      <Section
        title="生成管线"
        description="零依赖构建脚本解析别名、展开语义色并输出四类产物；任何一处令牌修改都从这里流向全部平台。圆角全部为 0，阴影只有 shadow.none——层次由 bg.canvas / bg.surface / bg.raised 与 1px 边框表达。另有 focus.width / focus.offset 焦点几何与 layer.* 层级令牌，颜色 / 字体 / 间距 / 动效之外的尺寸也不再散落魔法数字。"
      >
        <div className="docs-pipeline">
          <div className="docs-pipeline__source">
            <span className="docs-pipeline__tag">SOURCE</span>
            <strong>visible.tokens.json</strong>
            <span>DTCG 2025.10 · primitive + semantic (Light / Dark)</span>
          </div>
          <div className="docs-pipeline__arrow" aria-hidden="true">
            <ArrowRight size={18} />
          </div>
          <div className="docs-pipeline__outputs">
            {OUTPUTS.map((output) => (
              <div className="docs-pipeline__out" key={output.file}>
                <code>{output.file}</code>
                <span>{output.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="常用命令">
        <CodeBlock code={commands} filename="终端" />
      </Section>

      <Section
        title="React Native 主题"
        description="v0.1 交付由同一 JSON 生成的 RN 主题（@visible-ui/native）；RN 组件试点放在下一阶段。尺寸、字重、行高与时长已转换为数值，字体族保留为可回退数组。"
      >
        <CodeBlock code={nativeSnippet} filename="theme.ts" />
      </Section>

      <Section
        title="令牌目录"
        description="默认展示当前模式的语义色与全部 primitive / 尺度令牌。输入关键词可筛选路径、CSS 变量、值或说明。"
      >
        <div className="docs-token-toolbar">
          <TextField
            size="sm"
            aria-label="筛选令牌"
            placeholder="筛选路径、变量或值…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            leading={<Search size={14} aria-hidden="true" />}
            trailing={
              query ? (
                <button
                  type="button"
                  className="docs-search-clear"
                  aria-label="清空筛选"
                  onClick={() => setQuery("")}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              ) : undefined
            }
            containerClassName="docs-token-search"
          />
          <span className="docs-token-count" aria-live="polite">
            {filtered.length} / {available.length} 条 · 当前模式 {mode}
          </span>
        </div>
        {filtered.length === 0 ? (
          <p className="docs-empty">没有匹配「{query}」的令牌。</p>
        ) : (
          <div
            className="docs-table-wrap docs-token-table"
            tabIndex={0}
            role="region"
            aria-label="令牌目录表格"
          >
            <table className="docs-table">
              <thead>
                <tr>
                  <th scope="col">Token 路径</th>
                  <th scope="col">CSS 变量</th>
                  <th scope="col">当前值</th>
                  <th scope="col">类型</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr key={`${entry.path}-${entry.mode ?? "base"}`}>
                    <td>{entry.path}</td>
                    <td className="docs-table__type">{entry.cssVar}</td>
                    <td className="docs-table__type">
                      <span className="docs-token-value">
                        {entry.group === "color" && (
                          <span
                            className="docs-token-dot"
                            aria-hidden="true"
                            style={{ background: `var(${entry.cssVar})` }}
                          />
                        )}
                        {valueInMode(entry, mode)}
                      </span>
                    </td>
                    <td className="docs-table__type">{entry.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
    </>
  );
}
