import { useState } from "react";
import { ArrowRight } from "@visible-ui/icons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Select,
} from "@visible-ui/react";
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

const code = `<Card>
  <CardHeader>
    <CardTitle as="h2">令牌管线</CardTitle>
    <CardDescription>一份 JSON，四种产物。</CardDescription>
  </CardHeader>
  <CardContent>
    修改 visible.tokens.json 后运行 pnpm build:tokens。
  </CardContent>
  <CardFooter>
    <Button variant="ghost">查看差异</Button>
    <Button variant="secondary" iconEnd={<ArrowRight size={14} />}>
      打开文档
    </Button>
  </CardFooter>
</Card>`;

export function CardPage() {
  const [padding, setPadding] = useState<"none" | "sm" | "md" | "lg">("md");

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · LAYOUT"
        title="Card"
        lead="内容容器，把标题、说明、正文与操作区组合成一张可扫读的卡片。bg.surface 平面、1px border.subtle、0 圆角；标题默认衬线 500，头部与页脚以发丝线分隔。"
      />

      <Section title="实时示例" description="切换内边距档位；卡片标题为衬线 17px，操作区右对齐。">
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="padding">
              <Select
                aria-label="padding"
                size="sm"
                options={[
                  { value: "none", label: "none" },
                  { value: "sm", label: "sm · 12px" },
                  { value: "md", label: "md · 20px" },
                  { value: "lg", label: "lg · 32px" },
                ]}
                value={padding}
                onValueChange={(value) =>
                  setPadding((value ?? "md") as "none" | "sm" | "md" | "lg")
                }
              />
            </Control>
          }
        >
          <Card padding={padding} className="docs-card-demo">
            <CardHeader>
              <CardTitle as="h2">令牌管线</CardTitle>
              <CardDescription>一份 JSON，四种产物。</CardDescription>
            </CardHeader>
            <CardContent>
              修改 <code>visible.tokens.json</code> 后运行 <code>pnpm build:tokens</code>
              ，CSS 变量、TS、RN 主题与清单会同步更新。
            </CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm">
                查看差异
              </Button>
              <Button variant="secondary" size="sm" iconEnd={<ArrowRight size={14} />}>
                打开文档
              </Button>
            </CardFooter>
          </Card>
        </Demo>
      </Section>

      <Section title="状态与规格">
        <StateGrid
          items={[
            {
              label: "md · 默认内边距",
              children: (
                <Card padding="sm">
                  <CardHeader>
                    <CardTitle>默认密度</CardTitle>
                    <CardDescription>20px 内边距，适合大多数仪表盘卡片。</CardDescription>
                  </CardHeader>
                  <CardContent>正文 14px / 1.55。</CardContent>
                </Card>
              ),
            },
            {
              label: "sm · 紧凑",
              children: (
                <Card padding="sm">
                  <CardHeader>
                    <CardTitle>紧凑卡片</CardTitle>
                    <CardDescription>12px 内边距，适合侧栏与列表。</CardDescription>
                  </CardHeader>
                </Card>
              ),
            },
            {
              label: "仅内容",
              children: (
                <Card padding="md">
                  <CardContent>没有标题与页脚时，Card 只是一块带发丝边框的表面。</CardContent>
                </Card>
              ),
            },
            {
              label: "内嵌字段与操作",
              children: (
                <Card padding="sm">
                  <CardContent>
                    <p className="docs-card-copy">卡片可以直接包裹表单控件，间距由内边距统一管理。</p>
                  </CardContent>
                  <CardFooter>
                    <Button size="sm">保存</Button>
                  </CardFooter>
                </Card>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Card props"
          rows={[
            {
              name: "Card · padding",
              type: '"none" | "sm" | "md" | "lg"',
              default: '"md"',
              description: "内边距：0 / 12 / 20 / 32px。",
            },
            {
              name: "CardTitle · as",
              type: '"h2" | "h3" | "h4" | "div"',
              default: '"h3"',
              description: "标题元素或组件，按页面大纲选择合适层级。",
            },
            {
              name: "CardHeader / CardContent / CardFooter",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "结构与间距容器；Header 纵向排列标题与说明，Footer 右对齐操作区。",
            },
            {
              name: "CardDescription",
              type: "HTMLAttributes<HTMLParagraphElement>",
              description: "标题下的说明文字，使用 fg.secondary。",
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "Card 根 div 的其余属性透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "标题通过 CardTitle 的 as 属性输出真实标题元素，默认 h3；文档页应选择与大纲匹配的层级。",
            "卡片本身不是可点击区域，不设置 tabIndex 与 role；交互只放在内部按钮或链接上，避免嵌套交互。",
            "标题使用衬线栈 + 500 字重与收紧字距，与正文形成明确层级，同时保持文本对比度 ≥ 4.5:1。",
            "边框 border.subtle 与表面 bg.surface 在画布上形成低噪音但可辨的边界。",
            "卡片内代码使用等宽字体与 bg.subtle 底色，不依赖颜色传达信息。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 CardTitle 概括卡片主题，说明文字回答「这是什么 / 为什么重要」。",
            "操作区最多放两个动作，次要动作在左、主要动作在右。",
            "同一页面里的卡片保持一致的 padding 档位。",
          ]}
          donts={[
            "不要把整张卡片做成可点击区域并在里面再放按钮——会造成嵌套交互与焦点混乱。",
            "不要在卡片里嵌套过深的卡片层级；需要分组时优先用分隔线或间距。",
            "不要用卡片承载整页内容；页面结构用布局与 Section 表达。",
          ]}
        />
      </Section>
    </>
  );
}
