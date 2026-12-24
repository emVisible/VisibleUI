import { ArrowRight } from "@visible-ui/icons";
import { PageHeader, Section } from "../../components/PageBlocks";
import { componentNavItems, navGroups } from "../../nav";

const groups = navGroups
  .filter((group) => group.items.some((item) => item.slug.startsWith("components/")))
  .map((group) => ({
    title: group.title.replace(/^组件 · /, ""),
    items: group.items.filter((item) => item.slug.startsWith("components/")),
  }));

export function ComponentsIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="GETTING STARTED · COMPONENT INDEX"
        title="组件索引"
        lead={`按领域分组浏览全部 ${componentNavItems.length} 个组件。`}
      />

      {groups.map((group) => (
        <Section
          key={group.title}
          title={group.title}
          description={`${group.items.length} 个组件`}
        >
          <div className="docs-card-grid docs-card-grid--two">
            {group.items.map((item) => (
              <a className="docs-link-card" href={`#/${item.slug}`} key={item.slug}>
                <span className="docs-link-card__title">
                  {item.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="docs-link-card__desc">{item.summary}</span>
              </a>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}
