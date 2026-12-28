import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import * as IconSet from "@visible-ui/icons";
import type { IconComponent } from "@visible-ui/icons";
import { TextField } from "@visible-ui/react";
import { Search as SearchIcon, X as CloseIcon } from "@visible-ui/icons";
import { CodeBlock, DoDont, PageHeader, Section } from "../components/PageBlocks";
import { iconsCopy } from "../content/foundations/icons";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { iconCategories, iconEntries, type IconEntry } from "../icons";
import { searchDocs, type SearchableDoc } from "../search";

const iconComponents = IconSet as unknown as Record<string, IconComponent>;

const rawSvgModules = import.meta.glob("../../../../packages/icons/icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const rawSvgByName: Record<string, string> = Object.fromEntries(
  Object.entries(rawSvgModules).map(([path, source]) => {
    const name = path.split("/").pop()!.replace(/\.svg$/, "");
    return [name, source];
  })
);

const SIZES = [16, 20, 24, 32] as const;

interface IconDoc extends SearchableDoc {
  iconName: string;
}

function categoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const icon of iconEntries) counts[icon.category] = (counts[icon.category] ?? 0) + 1;
  return counts;
}

function reactSnippet(icon: IconEntry): string {
  return `import { ${icon.export} } from "@visible-ui/icons";\n\n<${icon.export} size={24} />`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back to a temporary textarea */
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function IconsPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, iconsCopy);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [size, setSize] = useState<number>(24);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<{ kind: "react" | "svg"; ok: boolean } | null>(null);

  const counts = useMemo(categoryCounts, []);

  const searchable = useMemo<IconDoc[]>(
    () =>
      iconEntries.map((icon, index) => ({
        id: `icon-${icon.name}`,
        iconName: icon.name,
        label: icon.export,
        summary:
          locale === "zh-CN"
            ? `${icon.title["zh-CN"]} · ${icon.title.en}`
            : `${icon.title.en} · ${icon.title["zh-CN"]}`,
        keywords: [
          icon.name,
          icon.category,
          icon.title.en,
          icon.title["zh-CN"],
          icon.description.en,
          icon.description["zh-CN"],
          ...icon.aliases,
          ...icon.tags,
        ].join(" "),
        group: copy.categoryLabels[icon.category] ?? icon.category,
        order: index,
      })),
    [copy, locale]
  );

  const filtered = useMemo(() => {
    const inCategory = searchable.filter((doc) => {
      if (category === "all") return true;
      const entry = iconEntries.find((icon) => icon.name === doc.iconName);
      return entry?.category === category;
    });
    const ranked = searchDocs(inCategory, query);
    return ranked
      .map((doc) => iconEntries.find((icon) => icon.name === doc.iconName))
      .filter((icon): icon is IconEntry => Boolean(icon));
  }, [category, query, searchable]);

  const selected = selectedName
    ? iconEntries.find((icon) => icon.name === selectedName) ?? null
    : null;

  const syncQuery = (name: string | null) => {
    const url = new URL(window.location.href);
    if (name) url.searchParams.set("icon", name);
    else url.searchParams.delete("icon");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
  };

  const selectIcon = (name: string | null) => {
    setSelectedName(name);
    setCopyState(null);
    syncQuery(name);
  };

  useEffect(() => {
    const valid = (name: string | null): name is string =>
      Boolean(name && iconEntries.some((icon) => icon.name === name));
    const applyFromUrl = () => {
      const name = new URLSearchParams(window.location.search).get("icon");
      setSelectedName(valid(name) ? name : null);
    };
    applyFromUrl();
    const onEvent = (event: Event) => {
      const name = (event as CustomEvent<string>).detail;
      if (valid(name)) {
        setSelectedName(name);
        setCopyState(null);
      }
    };
    window.addEventListener("vis-docs:icon", onEvent);
    window.addEventListener("popstate", applyFromUrl);
    return () => {
      window.removeEventListener("vis-docs:icon", onEvent);
      window.removeEventListener("popstate", applyFromUrl);
    };
  }, []);

  const handleCopy = async (kind: "react" | "svg") => {
    if (!selected) return;
    const text = kind === "react" ? reactSnippet(selected) : rawSvgByName[selected.name] ?? "";
    const ok = text ? await copyText(text) : false;
    setCopyState({ kind, ok });
  };

  const categories: Array<{ key: string; label: string; count: number }> = [
    { key: "all", label: copy.categoryAll, count: iconEntries.length },
    ...iconCategories.map((key) => ({
      key,
      label: copy.categoryLabels[key] ?? key,
      count: counts[key] ?? 0,
    })),
  ];

  return (
    <>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.specsTitle} description={copy.specsDescription}>
        <div className="docs-icon-specs">
          {copy.specs.map((spec) => (
            <div className="docs-icon-spec" key={spec.label}>
              <span className="docs-icon-spec__label">{spec.label}</span>
              <span className="docs-icon-spec__value">{spec.value}</span>
              <span className="docs-icon-spec__note">{spec.note}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.usageTitle} description={copy.usageDescription}>
        <div className="docs-icon-usage">
          <CodeBlock code={copy.usageCode} filename="Actions.tsx" />
          <div className="docs-icon-a11y">
            <h3>{copy.a11yTitle}</h3>
            <ul>
              {copy.a11yPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title={copy.browserTitle} description={copy.browserDescription}>
        <div className="docs-icons-toolbar">
          <TextField
            size="sm"
            aria-label={copy.searchLabel}
            placeholder={copy.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            leading={<SearchIcon size={14} aria-hidden="true" />}
            trailing={
              query ? (
                <button
                  type="button"
                  className="docs-search-clear"
                  aria-label={copy.searchClear}
                  onClick={() => setQuery("")}
                >
                  <CloseIcon size={13} aria-hidden="true" />
                </button>
              ) : undefined
            }
            containerClassName="docs-icons-search"
          />
          <div
            className="docs-icon-sizes"
            role="group"
            aria-label={copy.sizeLabel}
          >
            <span className="docs-icon-toolbar__label">{copy.sizeLabel}</span>
            {SIZES.map((value) => (
              <button
                key={value}
                type="button"
                className="docs-icon-size"
                aria-pressed={size === value}
                onClick={() => setSize(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div
          className="docs-icon-filters"
          role="group"
          aria-label={copy.categoryFilterLabel}
        >
          {categories.map((item) => (
            <button
              key={item.key}
              type="button"
              className="docs-icon-filter"
              aria-pressed={category === item.key}
              onClick={() => setCategory(item.key)}
            >
              {item.label}
              <span className="docs-icon-filter__count">{item.count}</span>
            </button>
          ))}
        </div>

        <p className="docs-token-count docs-icon-count" aria-live="polite">
          {copy.countLabel(filtered.length, iconEntries.length)}
        </p>

        {filtered.length === 0 ? (
          <p className="docs-empty">{copy.emptyLabel(query)}</p>
        ) : (
          <div className="docs-icons-layout" data-detail={selected ? "open" : "closed"}>
            <div className="docs-icons-grid" role="group" aria-label={copy.gridLabel}>
              {filtered.map((icon) => {
                const Icon = iconComponents[icon.export] as ComponentType<{
                  size?: number;
                }>;
                const active = selectedName === icon.name;
                return (
                  <button
                    key={icon.name}
                    type="button"
                    className="docs-icon-cell"
                    data-selected={active ? "" : undefined}
                    aria-pressed={active}
                    aria-label={copy.openIconLabel(icon.export, icon.title[locale])}
                    onClick={() => selectIcon(active ? null : icon.name)}
                  >
                    <span className="docs-icon-cell__art">
                      <Icon size={size} />
                    </span>
                    <span className="docs-icon-cell__name">{icon.export}</span>
                    <span className="docs-icon-cell__title">
                      {icon.title[locale]}
                    </span>
                  </button>
                );
              })}
            </div>

            {selected ? (
              <aside
                className="docs-icon-detail"
                aria-label={copy.openIconLabel(selected.export, selected.title[locale])}
              >
                <div className="docs-icon-detail__head">
                  <span className="docs-icon-detail__preview" aria-hidden="true">
                    {(() => {
                      const Preview = iconComponents[selected.export] as ComponentType<{
                        size?: number;
                      }>;
                      return <Preview size={48} />;
                    })()}
                  </span>
                  <div className="docs-icon-detail__heading">
                    <h3>{selected.export}</h3>
                    <code>{selected.name}</code>
                  </div>
                  <button
                    type="button"
                    className="docs-icon-detail__close"
                    aria-label={copy.detail.close}
                    onClick={() => selectIcon(null)}
                  >
                    <CloseIcon size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="docs-icon-detail__section">
                  <span className="docs-icon-toolbar__label">{copy.detail.description}</span>
                  <p>{selected.description[locale]}</p>
                </div>

                <dl className="docs-icon-meta">
                  <div>
                    <dt>{copy.detail.category}</dt>
                    <dd>{copy.categoryLabels[selected.category] ?? selected.category}</dd>
                  </div>
                  <div>
                    <dt>{copy.detail.direction}</dt>
                    <dd>{copy.detail.directions[selected.direction]}</dd>
                  </div>
                  <div>
                    <dt>{copy.detail.source}</dt>
                    <dd>
                      <code>{selected.name}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>{copy.detail.version}</dt>
                    <dd>
                      <code>{selected.introducedIn}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>{copy.detail.aliases}</dt>
                    <dd>
                      {selected.aliases.length > 0 ? (
                        <code>{selected.aliases.join(", ")}</code>
                      ) : (
                        copy.detail.none
                      )}
                    </dd>
                  </div>
                </dl>

                <div className="docs-icon-detail__section">
                  <span className="docs-icon-toolbar__label">{copy.detail.tags}</span>
                  <div className="docs-icon-tags">
                    {selected.tags.map((tag) => (
                      <span className="docs-icon-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="docs-icon-copy">
                  <div className="docs-icon-copy__actions">
                    <button
                      type="button"
                      className="docs-icon-copy__button"
                      onClick={() => handleCopy("react")}
                    >
                      {copyState?.kind === "react"
                        ? copyState.ok
                          ? copy.detail.copied
                          : copy.detail.copyFailed
                        : copy.detail.copyReact}
                    </button>
                    <button
                      type="button"
                      className="docs-icon-copy__button"
                      onClick={() => handleCopy("svg")}
                    >
                      {copyState?.kind === "svg"
                        ? copyState.ok
                          ? copy.detail.copied
                          : copy.detail.copyFailed
                        : copy.detail.copySvg}
                    </button>
                  </div>
                  <span className="docs-visually-hidden" role="status">
                    {copyState
                      ? copyState.ok
                        ? copy.detail.copied
                        : copy.detail.copyFailed
                      : ""}
                  </span>
                  <pre className="docs-icon-copy__code">
                    <code>{reactSnippet(selected)}</code>
                  </pre>
                </div>
              </aside>
            ) : null}
          </div>
        )}
      </Section>

      <Section title={copy.rawTitle} description={copy.rawDescription}>
        <CodeBlock code={copy.rawCode} filename="icons.ts" />
      </Section>

      <Section title={copy.rulesTitle}>
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
