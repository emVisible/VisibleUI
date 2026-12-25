import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { NavList, NavListGroup, NavListLink, Select } from "@visible-ui/react";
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
import { navListCopy } from "../../content/components/nav-list";
import { routePath } from "../../routes";

const DEMO_FORMS = [
  { label: "Checkbox", slug: "components/checkbox" },
  { label: "Combobox", slug: "components/combobox" },
  { label: "Field", slug: "components/field" },
  { label: "NumberField", slug: "components/number-field" },
  { label: "Select", slug: "components/select" },
  { label: "Switch", slug: "components/switch" },
  { label: "TextArea", slug: "components/text-area" },
  { label: "TextField", slug: "components/text-field" },
];

const DEMO_DATA = [
  { label: "Badge", slug: "components/badge" },
  { label: "DataTable", slug: "components/data-table" },
  { label: "Kbd", slug: "components/kbd" },
  { label: "Table", slug: "components/table" },
];

export function NavListPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, navListCopy);
  const [columns, setColumns] = useState<1 | 2>(2);

  return (
    <>
      <SpecimenHeader slug="components/nav-list" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="start"
          code={copy.code}
          controls={
            <Control label="columns">
              <Select
                aria-label="columns"
                size="sm"
                options={[
                  { value: "1", label: "1" },
                  { value: "2", label: "2" },
                ]}
                value={String(columns)}
                onValueChange={(value) => setColumns((value === "1" ? 1 : 2) as 1 | 2)}
              />
            </Control>
          }
        >
          <NavList
            aria-label={copy.demoNavLabel}
            className="docs-nav-demo docs-nav-demo--compact"
          >
            <NavListGroup index="01" label={copy.demoGroupStart}>
              <NavListLink
                href={routePath(locale, "overview")}
                current
                onClick={(event) => event.preventDefault()}
              >
                {copy.demoOverview}
              </NavListLink>
            </NavListGroup>
            <NavListGroup index="02" label={copy.demoGroupActions} columns={columns}>
              <NavListLink
                href={routePath(locale, "components/button")}
                onClick={(event) => event.preventDefault()}
              >
                Button
              </NavListLink>
              <NavListLink
                href={routePath(locale, "components/icon-button")}
                onClick={(event) => event.preventDefault()}
              >
                IconButton
              </NavListLink>
            </NavListGroup>
            <NavListGroup index="03" label={copy.demoGroupForms} columns={columns}>
              {DEMO_FORMS.map((item) => (
                <NavListLink
                  key={item.label}
                  href={routePath(locale, item.slug)}
                  onClick={(event) => event.preventDefault()}
                >
                  {item.label}
                </NavListLink>
              ))}
            </NavListGroup>
          </NavList>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateCurrentLabel,
              children: (
                <NavList aria-label={copy.stateCurrentNavLabel} className="docs-nav-demo">
                  <NavListGroup index="01" label={copy.stateCurrentStartGroup}>
                    <NavListLink
                      href={routePath(locale, "overview")}
                      current
                      onClick={(event) => event.preventDefault()}
                    >
                      {copy.stateCurrentLink}
                    </NavListLink>
                    <NavListLink
                      href={routePath(locale, "start/quick-start")}
                      onClick={(event) => event.preventDefault()}
                    >
                      {copy.stateInstallLink}
                    </NavListLink>
                  </NavListGroup>
                </NavList>
              ),
            },
            {
              label: copy.stateTwoColumnLabel,
              children: (
                <NavList
                  aria-label={copy.stateTwoColumnNavLabel}
                  className="docs-nav-demo docs-nav-demo--compact"
                >
                  <NavListGroup
                    index="04"
                    label={copy.stateTwoColumnGroup}
                    columns={2}
                  >
                    {DEMO_DATA.map((item) => (
                      <NavListLink
                        key={item.label}
                        href={routePath(locale, item.slug)}
                        onClick={(event) => event.preventDefault()}
                      >
                        {item.label}
                      </NavListLink>
                    ))}
                  </NavListGroup>
                </NavList>
              ),
            },
            {
              label: copy.stateMetaLabel,
              children: (
                <NavList aria-label={copy.stateMetaNavLabel} className="docs-nav-demo">
                  <NavListGroup index="05" label={copy.stateMetaGroup}>
                    <NavListLink
                      href={routePath(locale, "foundations/tokens")}
                      meta="197"
                      onClick={(event) => event.preventDefault()}
                    >
                      {copy.tokensLabel}
                    </NavListLink>
                    <NavListLink
                      href={routePath(locale, "start/components")}
                      meta="30"
                      onClick={(event) => event.preventDefault()}
                    >
                      {copy.componentsLabel}
                    </NavListLink>
                  </NavListGroup>
                </NavList>
              ),
            },
            {
              label: copy.stateLongLabel,
              children: (
                <NavList
                  aria-label={copy.stateLongNavLabel}
                  className="docs-nav-demo docs-nav-demo--compact"
                >
                  <NavListGroup index="06" label={copy.stateLongGroup}>
                    <NavListLink
                      href={routePath(locale, "patterns")}
                      onClick={(event) => event.preventDefault()}
                    >
                      {copy.stateLongLink}
                    </NavListLink>
                  </NavListGroup>
                </NavList>
              ),
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsNavCaption}
          rows={[
            {
              name: "aria-label / aria-labelledby",
              type: "string",
              description: copy.propsNavAriaDesc,
            },
            {
              name: "className / …rest",
              type: "HTMLAttributes<HTMLElement>",
              description: copy.propsNavRestDesc,
            },
          ]}
        />
        <PropsTable
          caption={copy.propsGroupCaption}
          rows={[
            {
              name: "label",
              type: "ReactNode",
              description: copy.propsGroupLabelDesc,
            },
            {
              name: "index",
              type: "string",
              description: copy.propsGroupIndexDesc,
            },
            {
              name: "columns",
              type: "1 | 2",
              default: "1",
              description: copy.propsGroupColumnsDesc,
            },
          ]}
        />
        <PropsTable
          caption={copy.propsLinkCaption}
          rows={[
            {
              name: "current",
              type: "boolean",
              default: "false",
              description: copy.propsLinkCurrentDesc,
            },
            {
              name: "meta",
              type: "ReactNode",
              description: copy.propsLinkMetaDesc,
            },
            {
              name: "href / onClick / …rest",
              type: "AnchorHTMLAttributes<HTMLAnchorElement>",
              description: copy.propsLinkRestDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.a11yKeys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
