import { Tabs, TabsContent, TabsList, TabsTrigger } from "@visible-ui/react";
import { PageHeader } from "../../components/PageBlocks";
import { ConfirmUndoPatternContent } from "./ConfirmUndoPatternPage";
import { FormErrorsPatternContent } from "./FormErrorsPatternPage";
import { SettingsPatternContent } from "./SettingsPatternPage";
import { TableToolbarPatternContent } from "./TableToolbarPatternPage";

const PATTERNS = [
  { value: "settings", label: "设置页", content: <SettingsPatternContent /> },
  { value: "form-errors", label: "表单错误与提交", content: <FormErrorsPatternContent /> },
  { value: "confirm-undo", label: "确认与撤销", content: <ConfirmUndoPatternContent /> },
  { value: "table-toolbar", label: "表格工具栏与筛选", content: <TableToolbarPatternContent /> },
] as const;

function initialPattern(): string {
  const match = window.location.hash.match(/^#\/patterns\/([^/?]+)/);
  const candidate = match?.[1];
  return PATTERNS.some((pattern) => pattern.value === candidate) ? candidate! : "settings";
}

export function PatternsPage() {
  return (
    <>
      <PageHeader
        eyebrow="PATTERNS"
        title="模式"
        lead="四个真实任务页，展示如何用 VisibleUI 组合出完整的交互与状态闭环。"
      />
      <Tabs className="docs-patterns" defaultValue={initialPattern()}>
        <TabsList aria-label="模式示例">
          {PATTERNS.map((pattern) => (
            <TabsTrigger key={pattern.value} value={pattern.value}>
              {pattern.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {PATTERNS.map((pattern) => (
          <TabsContent key={pattern.value} value={pattern.value} keepMounted>
            <div className="docs-pattern-panel">{pattern.content}</div>
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
