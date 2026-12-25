import { Tabs, TabsContent, TabsList, TabsTrigger } from "@visible-ui/react";
import { PageHeader } from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { patternsCopy } from "../../content/patterns";
import { ConfirmUndoPatternContent } from "./ConfirmUndoPatternPage";
import { FormErrorsPatternContent } from "./FormErrorsPatternPage";
import { SettingsPatternContent } from "./SettingsPatternPage";
import { TableToolbarPatternContent } from "./TableToolbarPatternPage";
import { AuthRecipe } from "./AuthRecipe";
import { TableCrudRecipe } from "./TableCrudRecipe";
import { ThemeSwitchRecipe } from "./ThemeSwitchRecipe";
import { TanStackGridRecipe } from "./TanStackGridRecipe";

const PATTERNS = [
  { value: "settings", tab: "settings", content: <SettingsPatternContent /> },
  { value: "form-errors", tab: "formErrors", content: <FormErrorsPatternContent /> },
  { value: "confirm-undo", tab: "confirmUndo", content: <ConfirmUndoPatternContent /> },
  { value: "table-toolbar", tab: "tableToolbar", content: <TableToolbarPatternContent /> },
  { value: "auth", tab: "auth", content: <AuthRecipe /> },
  { value: "table-crud", tab: "tableCrud", content: <TableCrudRecipe /> },
  { value: "theme-switch", tab: "themeSwitch", content: <ThemeSwitchRecipe /> },
  { value: "tanstack-grid", tab: "tanstackGrid", content: <TanStackGridRecipe /> },
] as const;

function initialPattern(): string {
  if (typeof window === "undefined") return "settings";
  const state = window.history.state as { patternTab?: string } | null;
  const match = window.location.pathname.match(/\/patterns\/([^/]+)/);
  const candidate = state?.patternTab ?? match?.[1];
  return PATTERNS.some((pattern) => pattern.value === candidate) ? candidate! : "settings";
}

export function PatternsPage() {
  const copy = pickCopy(useDocsLocale(), patternsCopy);
  return (
    <>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Tabs className="docs-patterns" defaultValue={initialPattern()}>
        <TabsList aria-label={copy.tabsLabel}>
          {PATTERNS.map((pattern) => (
            <TabsTrigger key={pattern.value} value={pattern.value}>
              {copy.tabs[pattern.tab]}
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
