import { CodeBlock, PageHeader, Section } from "../../components/PageBlocks";
import { componentNavItems } from "../../nav";

const installCode = `pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons`;

const cssCode = `import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";`;

const rscCode = `// app/layout.tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";

// app/page.tsx (Server Component)
import { Button } from "@visible-ui/react/button";

export default function Page() {
  return <Button variant="primary">Save changes</Button>;
}`;

const packages = [
  {
    name: "@visible-ui/tokens",
    desc: "DTCG 令牌源，生成 CSS 变量、TS、RN 主题与清单。",
  },
  {
    name: "@visible-ui/icons",
    desc: "基于 Lucide 的 24px 图标集与 VisibleMark 标志；已内联、使用 currentColor、默认装饰性。",
  },
  {
    name: "@visible-ui/react",
    desc: `${componentNavItems.length} 个 React 19 组件：Base UI 行为原语 + 自有直角样式；含 Field 表单底座、Combobox、NumberField、Toast、Drawer、DataTable 与 NavList / ScrollArea。`,
  },
  {
    name: "@visible-ui/native",
    desc: "由同一令牌源生成的 React Native 主题，无第二份色表。",
  },
];

export function InstallationPage() {
  return (
    <>
      <PageHeader
        eyebrow="GETTING STARTED · INSTALLATION"
        title="安装"
        lead="环境要求、包安装、样式引入与包结构。VisibleUI 由 pnpm workspace 管理，四个可发布包共享同一份 DTCG 令牌源。"
      />

      <Section
        title="环境要求"
        description="需要 Node.js 与 pnpm；React 与 React DOM 作为 peerDependencies 由应用提供。"
      >
        <div className="docs-card-grid docs-card-grid--two">
          <div className="docs-info-card">
            <h3>Node.js ≥ 22</h3>
            <p>构建脚本与测试使用 Node 22+ 运行时。</p>
          </div>
          <div className="docs-info-card">
            <h3>pnpm 11</h3>
            <p>仓库锁定 packageManager 为 pnpm@11.7.0；包之间使用 workspace 协议。</p>
          </div>
          <div className="docs-info-card">
            <h3>React 19</h3>
            <p>peerDependencies 要求 react 与 react-dom ≥ 19；行为原语来自 @base-ui/react。</p>
          </div>
          <div className="docs-info-card">
            <h3>样式与构建</h3>
            <p>无需 Tailwind、PostCSS 或运行时 CSS-in-JS；样式是两份显式导入的 CSS。</p>
          </div>
        </div>
      </Section>

      <Section
        title="安装包"
        description="令牌、图标与 React 组件包一起安装；@visible-ui/native 仅在需要 React Native 主题时安装。"
      >
        <CodeBlock code={installCode} filename="终端" />
        <p className="docs-caption">
          当前包版本为 0.1.0，尚未发布到 npm；仓库内通过 pnpm workspace 消费与测试。
        </p>
      </Section>

      <Section
        title="引入样式"
        description="在应用入口显式导入令牌 CSS 与组件 CSS。组件样式位于 @layer vis-tokens, vis-base, vis-components, vis-utils，覆盖优先使用组件级 --vis-<component>-* 变量。"
      >
        <CodeBlock code={cssCode} filename="src/main.tsx" />
      </Section>

      <Section
        title="包结构"
        description="四个可发布包 + 一个私有文档站，pnpm workspace 管理，Changesets 固定版本组。"
      >
        <div className="docs-card-grid docs-card-grid--two">
          {packages.map((pkg) => (
            <div className="docs-info-card" key={pkg.name}>
              <h3>
                <code>{pkg.name}</code>
              </h3>
              <p>{pkg.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Next.js 与 RSC"
        description={`每个组件都提供独立子路径入口（如 @visible-ui/react/button、/field、/toast），模块保留 "use client" 边界；可以在 Server Component 中直接导入客户端组件，并在根布局引入两份 CSS。`}
      >
        <CodeBlock code={rscCode} filename="app/page.tsx" />
        <p className="docs-caption">
          根入口 import {"{ Button }"} from &quot;@visible-ui/react&quot; 同样可用；子路径入口用于更清晰的依赖边界与按需裁剪。
        </p>
      </Section>
    </>
  );
}
