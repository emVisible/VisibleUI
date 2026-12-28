import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle } from "@visible-ui/react";
import { Search } from "@visible-ui/icons";
import type { ChromeCopy } from "../content/chrome";
import { localizedNavGroups } from "../i18n/nav";
import { iconEntries } from "../icons";
import type { DocsLocale } from "../routes";
import type { TokenMode } from "../tokens";
import { supportsMobile, type DocsPlatform } from "../platform";
import { searchDocs, type SearchableDoc } from "../search";

interface PageDoc extends SearchableDoc {
  kind: "page";
  slug: string;
}

interface ActionDoc extends SearchableDoc {
  kind: "action";
  action: "platform" | "theme";
}

interface IconDoc extends SearchableDoc {
  kind: "icon";
  iconName: string;
}

type CommandDoc = PageDoc | ActionDoc | IconDoc;

function groupLabel(title: string): string {
  return title.replace(/^[^·]+·\s*/, "");
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const pattern = terms
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|");
  if (!pattern) return <>{text}</>;
  const split = text.split(new RegExp(`(${pattern})`, "gi"));
  return (
    <>
      {split.map((part, index) =>
        index % 2 === 1 ? (
          <mark className="docs-command__mark" key={index}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

function highlightNode(node: ReactNode, terms: string[]): ReactNode {
  return typeof node === "string" ? <Highlight text={node} terms={terms} /> : node;
}

export function CommandPalette({
  open,
  onOpenChange,
  locale,
  platform,
  mode,
  chrome,
  onNavigate,
  onIconSelect,
  onPlatformChange,
  onModeChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: DocsLocale;
  platform: DocsPlatform;
  mode: TokenMode;
  chrome: ChromeCopy;
  onNavigate: (slug: string) => void;
  onIconSelect: (name: string) => void;
  onPlatformChange: (platform: DocsPlatform) => void;
  onModeChange: (mode: TokenMode) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const pages = useMemo<PageDoc[]>(() => {
    let order = 0;
    return localizedNavGroups(locale).flatMap((group) =>
      group.items.map((item) => ({
        id: `page-${item.slug}`,
        kind: "page" as const,
        slug: item.slug,
        label: item.label,
        summary: item.summary,
        group: groupLabel(group.title),
        keywords: [
          item.keywords,
          item.slug.replace(/[/-]/g, " "),
          supportsMobile(item.slug) ? "mobile react native 移动端" : "",
        ]
          .filter(Boolean)
          .join(" "),
        order: order++,
      }))
    );
  }, [locale]);

  const actions = useMemo<ActionDoc[]>(() => {
    const platformLabel =
      platform === "mobile" ? chrome.searchSwitchToWeb : chrome.searchSwitchToMobile;
    const themeLabel = mode === "dark" ? chrome.searchSwitchToLight : chrome.searchSwitchToDark;
    return [
      {
        id: "action-platform",
        kind: "action",
        action: "platform",
        label: platformLabel,
        group: chrome.searchActionGroup,
        keywords: "platform web mobile docs 平台 移动端 文档 切换",
        order: 0,
      },
      {
        id: "action-theme",
        kind: "action",
        action: "theme",
        label: themeLabel,
        group: chrome.searchActionGroup,
        keywords: "theme mode dark light 主题 模式 深色 浅色 颜色 color",
        order: 1,
      },
    ];
  }, [chrome, mode, platform]);

  const iconDocs = useMemo<IconDoc[]>(() => {
    const group = locale === "zh-CN" ? "图标" : "Icons";
    return iconEntries.map((icon, index) => ({
      id: `icon-${icon.name}`,
      kind: "icon" as const,
      iconName: icon.name,
      label: icon.export,
      summary:
        locale === "zh-CN"
          ? `${icon.title["zh-CN"]} · ${icon.title.en}`
          : `${icon.title.en} · ${icon.title["zh-CN"]}`,
      keywords: [
        icon.name,
        icon.category,
        icon.aliases.join(" "),
        icon.tags.join(" "),
        icon.title.en,
        icon.title["zh-CN"],
      ].join(" "),
      group,
      order: 1000 + index,
    }));
  }, [locale]);

  const trimmed = query.trim();
  const results = useMemo<CommandDoc[]>(() => {
    if (!trimmed) return pages;
    return searchDocs<CommandDoc>([...pages, ...actions, ...iconDocs], trimmed);
  }, [actions, iconDocs, pages, trimmed]);

  const active = results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1;
  const terms = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmed]);

  useEffect(() => {
    if (!open || active < 0) return;
    document
      .getElementById(`docs-command-option-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const select = (result: CommandDoc) => {
    onOpenChange(false);
    if (result.kind === "page") {
      onNavigate(result.slug);
    } else if (result.kind === "icon") {
      onIconSelect(result.iconName);
    } else if (result.action === "platform") {
      onPlatformChange(platform === "mobile" ? "web" : "mobile");
    } else {
      onModeChange(mode === "dark" ? "light" : "dark");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length) setActiveIndex((active + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length) setActiveIndex((active - 1 + results.length) % results.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (active >= 0) select(results[active]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="docs-command-dialog" size="lg" showClose={false}>
        <DialogTitle className="docs-visually-hidden">{chrome.searchDialogLabel}</DialogTitle>
        <div className="docs-command">
          <div className="docs-command__field">
            <Search size={16} aria-hidden="true" />
            <input
              ref={inputRef}
              className="docs-command__input"
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="docs-command-list"
              aria-autocomplete="list"
              aria-activedescendant={active >= 0 ? `docs-command-option-${active}` : undefined}
              aria-label={chrome.searchGlobalPlaceholder}
              placeholder={chrome.searchGlobalPlaceholder}
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onKeyDown}
            />
            <kbd className="docs-command__kbd">Esc</kbd>
          </div>
          <div
            className="docs-command__list"
            id="docs-command-list"
            role="listbox"
            aria-label={chrome.searchResultsLabel}
          >
            {results.length === 0 ? (
              <p className="docs-command__empty" role="status">
                {chrome.noResults(trimmed)}
              </p>
            ) : (
              results.map((result, index) => (
                <div
                  key={result.id}
                  id={`docs-command-option-${index}`}
                  className="docs-command__option"
                  role="option"
                  aria-selected={index === active}
                  data-active={index === active ? "" : undefined}
                  onMouseMove={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(result)}
                >
                  <span className="docs-command__option-head">
                    <span className="docs-command__option-label">
                      {highlightNode(result.label, terms)}
                    </span>
                    <span className="docs-command__option-meta">{result.group}</span>
                  </span>
                  {result.summary ? (
                    <span className="docs-command__option-summary">
                      {highlightNode(result.summary, terms)}
                    </span>
                  ) : null}
                </div>
              ))
            )}
          </div>
          <div className="docs-command__footer">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> {chrome.searchHintNavigate}
            </span>
            <span>
              <kbd>↵</kbd> {chrome.searchHintOpen}
            </span>
            <span>
              <kbd>Esc</kbd> {chrome.searchHintClose}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
