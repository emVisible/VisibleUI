import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Kbd, Select } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { kbdCopy } from "../../content/components/kbd";

function normalizeKey(key: string): string {
  const map: Record<string, string> = {
    " ": "Space",
    Escape: "Esc",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Meta: "⌘",
    Control: "Ctrl",
    Enter: "Enter",
    Backspace: "⌫",
    Delete: "Del",
    Shift: "Shift",
    Alt: "Alt",
  };
  if (map[key]) return map[key];
  return key.length === 1 ? key.toUpperCase() : key;
}

export function KbdPage() {
  const copy = pickCopy(useDocsLocale(), kbdCopy);
  const [size, setSize] = useState<"sm" | "md">("md");
  const [lastKey, setLastKey] = useState<string | null>(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Tab") return;
    event.preventDefault();
    setLastKey(normalizeKey(event.key));
  };

  return (
    <>
      <SpecimenHeader slug="components/kbd"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.sizeLabel}>
              <Select
                aria-label={copy.sizeLabel}
                size="sm"
                options={[
                  { value: "md", label: copy.sizeOptions.md },
                  { value: "sm", label: copy.sizeOptions.sm },
                ]}
                value={size}
                onValueChange={(value) => setSize((value ?? "md") as "sm" | "md")}
              />
            </Control>
          }
        >
          <div className="docs-setting-list">
            <div className="docs-row">
              <span className="docs-caption">{copy.demoOpenPalette}</span>
              <Kbd size={size}>⌘</Kbd>
              <Kbd size={size}>K</Kbd>
            </div>
            <div className="docs-row">
              <span className="docs-caption">{copy.demoToggleTheme}</span>
              <Kbd size={size}>⌘</Kbd>
              <Kbd size={size}>⇧</Kbd>
              <Kbd size={size}>L</Kbd>
            </div>
            <div className="docs-row">
              <span className="docs-caption">{copy.demoDialogMove}</span>
              <Kbd size={size}>Tab</Kbd>
              <Kbd size={size}>Esc</Kbd>
            </div>
          </div>
          <button
            type="button"
            className="docs-key-capture"
            onKeyDown={handleKeyDown}
          >
            {lastKey ? (
              <>
                {copy.captureLastKey} <Kbd size={size}>{lastKey}</Kbd>
              </>
            ) : (
              <>
                {copy.capturePrompt} <Kbd size={size}>?</Kbd>
              </>
            )}
          </button>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            { label: copy.stateMdLabel, children: <Kbd>Esc</Kbd> },
            { label: copy.stateSmLabel, children: <Kbd size="sm">Tab</Kbd> },
            {
              label: copy.stateComboLabel,
              children: (
                <span className="docs-row">
                  <Kbd>⌘</Kbd>
                  <Kbd>⇧</Kbd>
                  <Kbd>K</Kbd>
                </span>
              ),
            },
            {
              label: copy.stateArrowsLabel,
              children: (
                <span className="docs-row">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                  <Kbd>←</Kbd>
                  <Kbd>→</Kbd>
                </span>
              ),
            },
            {
              label: copy.stateInlineLabel,
              children: (
                <span className="docs-caption">
                  {copy.stateInlineBefore}
                  <Kbd size="sm">Esc</Kbd>
                  {copy.stateInlineAfter}
                </span>
              ),
            },
            {
              label: copy.statePlusLabel,
              children: (
                <span className="docs-caption">
                  <Kbd size="sm">Ctrl</Kbd> + <Kbd size="sm">Enter</Kbd>
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: copy.propsSizeDesc,
            },
            {
              name: "children",
              type: "ReactNode",
              description: copy.propsChildrenDesc,
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLElement>",
              description: copy.propsRestDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
