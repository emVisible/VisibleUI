import { useState } from "react";
import { Check, Search, Sparkles } from "@visible-ui/icons";
import {
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  Button,
  EmptyState,
  Pagination,
  Progress,
  RadioCard,
  RadioGroup,
  RadioGroupItem,
  Slider,
} from "@visible-ui/react";
import { A11y, Demo, DoDont, PageHeader, PropsTable, Section, StateGrid } from "./PageBlocks";
import { SpecimenPlate } from "./SpecimenPlate";
import { useDocsLocale } from "../i18n/DocsI18n";
import { routePath } from "../routes";
import type { P0Copy } from "../content/components/p0-types";

const AVATAR_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23696179'/%3E%3Crect x='14' y='8' width='12' height='12' fill='%23F7F6F4'/%3E%3Crect x='9' y='23' width='22' height='11' fill='%23F7F6F4'/%3E%3C/svg%3E";

function Specimen({ slug, copy, children }: { slug: string; copy: P0Copy; children: React.ReactNode }) {
  return (
    <div className="docs-plate-block">
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <SpecimenPlate slug={slug} caption={copy.specimenCaption}>
        {children}
      </SpecimenPlate>
    </div>
  );
}

function RadioGroupDemo({ copy }: { copy: P0Copy }) {
  const [plan, setPlan] = useState("team");
  const labels: Record<string, string> = { free: copy.demo.free, team: copy.demo.team, enterprise: copy.demo.enterprise };
  return (
    <div className="docs-row docs-row--stretch">
      <RadioGroup label={copy.demo.plan} description={copy.demo.planHelp} value={plan} onValueChange={(next) => setPlan(String(next))}>
        <RadioGroupItem value="free" label={copy.demo.free} description={copy.demo.freeHelp} />
        <RadioGroupItem value="team" label={copy.demo.team} description={copy.demo.teamHelp} />
        <RadioGroupItem value="enterprise" label={copy.demo.enterprise} description={copy.demo.enterpriseHelp} />
      </RadioGroup>
      <span className="docs-live" role="status" aria-live="polite">
        {copy.demo.selectedPrefix}
        {labels[plan]}
      </span>
    </div>
  );
}

function SliderDemo({ copy }: { copy: P0Copy }) {
  const [value, setValue] = useState(40);
  return (
    <div className="docs-slider-demo">
      <Slider label={copy.demo.opacity} value={value} showValue onValueChange={(next) => setValue(Array.isArray(next) ? next[0] : (next as number))} />
      <Slider label={copy.demo.budget} range defaultValue={[20, 80]} showValue />
    </div>
  );
}

function ProgressDemo({ copy }: { copy: P0Copy }) {
  const [value, setValue] = useState(25);
  return (
    <div className="docs-progress-demo">
      <Progress value={value} label={copy.demo.label} tone={value >= 100 ? "success" : "accent"} />
      <div className="docs-row">
        <Button size="sm" iconStart={<Check size={14} />} onClick={() => setValue((v) => Math.min(100, v + 25))}>
          {copy.demo.advance}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setValue(25)}>
          {copy.demo.reset}
        </Button>
      </div>
    </div>
  );
}

function AvatarDemo({ copy }: { copy: P0Copy }) {
  return (
    <div className="docs-avatar-demo">
      <Avatar src={AVATAR_IMAGE} alt={copy.demo.imageAlt} size="lg" />
      <Avatar name={copy.demo.name} />
      <Avatar name={copy.demo.name2} size="sm" />
      <Avatar src="/missing-avatar.png" name={copy.demo.broken} />
      <Avatar name={copy.demo.fallbackName} fallback={<Sparkles size={16} />} />
    </div>
  );
}

function EmptyStateDemo({ copy }: { copy: P0Copy }) {
  const [created, setCreated] = useState(false);
  return (
    <div className="docs-empty-demo">
      <EmptyState
        icon={<Search size={22} />}
        title={created ? copy.demo.createdTitle : copy.demo.title}
        description={created ? copy.demo.createdDescription : copy.demo.description}
        action={
          created ? (
            <Button variant="secondary" onClick={() => setCreated(false)}>
              {copy.demo.reset}
            </Button>
          ) : (
            <Button onClick={() => setCreated(true)}>{copy.demo.action}</Button>
          )
        }
      />
    </div>
  );
}

function BreadcrumbDemo({ copy }: { copy: P0Copy }) {
  const locale = useDocsLocale();
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href={routePath(locale, "overview")}>{copy.demo.home}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href={routePath(locale, "components/button")}>{copy.demo.library}</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink current>{copy.demo.current}</BreadcrumbLink>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}

function PaginationDemo({ copy }: { copy: P0Copy }) {
  const [page, setPage] = useState(4);
  return (
    <div className="docs-pagination-demo">
      <Pagination totalPages={12} page={page} onPageChange={setPage} />
      <span className="docs-live" role="status" aria-live="polite">
        {copy.demo.statusPrefix}
        {page}
      </span>
    </div>
  );
}

function DemoFor({ slug, copy }: { slug: string; copy: P0Copy }) {
  switch (slug) {
    case "components/radio-group":
      return <RadioGroupDemo copy={copy} />;
    case "components/slider":
      return <SliderDemo copy={copy} />;
    case "components/progress":
      return <ProgressDemo copy={copy} />;
    case "components/avatar":
      return <AvatarDemo copy={copy} />;
    case "components/empty-state":
      return <EmptyStateDemo copy={copy} />;
    case "components/breadcrumb":
      return <BreadcrumbDemo copy={copy} />;
    case "components/pagination":
      return <PaginationDemo copy={copy} />;
    default:
      return null;
  }
}

function StatesFor({ slug, copy }: { slug: string; copy: P0Copy }) {
  const locale = useDocsLocale();
  const homeHref = routePath(locale, "overview");
  const libraryHref = routePath(locale, "components/button");
  const labels = copy.stateLabels;
  let samples: React.ReactNode[] = [];
  if (slug === "components/radio-group") {
    samples = [
      <RadioGroup aria-label={labels[0]} defaultValue="a" key="a">
        <RadioGroupItem value="a" label={copy.demo.team} />
        <RadioGroupItem value="b" label={copy.demo.enterprise} />
      </RadioGroup>,
      <RadioGroup aria-label={labels[1]} defaultValue="a" key="b">
        <RadioCard value="a" label={copy.demo.monthly} description={copy.demo.monthlyHelp} />
        <RadioCard value="b" label={copy.demo.yearly} description={copy.demo.yearlyHelp} />
      </RadioGroup>,
      <RadioGroup aria-label={labels[2]} defaultValue="a" disabled key="c">
        <RadioGroupItem value="a" label={copy.demo.free} />
        <RadioGroupItem value="b" label={copy.demo.team} />
      </RadioGroup>,
      <RadioGroup aria-label={labels[3]} error={copy.demo.error} key="d">
        <RadioGroupItem value="a" label={copy.demo.free} />
        <RadioGroupItem value="b" label={copy.demo.team} />
      </RadioGroup>,
    ];
  } else if (slug === "components/slider") {
    samples = [
      <Slider aria-label={labels[0]} defaultValue={40} showValue key="a" />,
      <Slider aria-label={labels[1]} range defaultValue={[20, 80]} showValue key="b" />,
      <Slider aria-label={labels[2]} defaultValue={30} disabled key="c" />,
      <Slider aria-label={labels[3]} defaultValue={60} error={copy.demo.error} description={copy.demo.description} key="d" />,
    ];
  } else if (slug === "components/progress") {
    samples = [
      <Progress value={35} label={labels[0]} key="a" />,
      <Progress value={100} label={labels[1]} tone="success" key="b" />,
      <Progress value={null} label={labels[2]} key="c" />,
      <Progress value={72} label={labels[3]} tone="warning" key="d" />,
    ];
  } else if (slug === "components/avatar") {
    samples = [
      <Avatar src={AVATAR_IMAGE} alt={copy.demo.imageAlt} size="sm" key="a" />,
      <Avatar name={copy.demo.name} size="md" key="b" />,
      <Avatar name={copy.demo.name2} size="lg" key="c" />,
      <Avatar name={copy.demo.broken} src="/missing.png" key="d" />,
    ];
  } else if (slug === "components/empty-state") {
    samples = [
      <EmptyState title={copy.demo.title} description={copy.demo.description} icon={<Search size={20} />} key="a" />,
      <EmptyState title={copy.demo.title} description={copy.demo.description} action={<Button size="sm">{copy.demo.action}</Button>} key="b" />,
      <EmptyState title={copy.demo.title} key="c" headingLevel={3} />,
      <EmptyState title={copy.demo.createdTitle} description={copy.demo.createdDescription} icon={<Check size={20} />} key="d" />,
    ];
  } else if (slug === "components/breadcrumb") {
    samples = [
      <Breadcrumb key="a">
        <BreadcrumbItem><BreadcrumbLink href={homeHref}>{copy.demo.home}</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink current>{copy.demo.current}</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>,
      <Breadcrumb key="b" label={labels[1]}>
        <BreadcrumbItem><BreadcrumbLink href={homeHref}>{copy.demo.home}</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator>·</BreadcrumbSeparator>
        <BreadcrumbItem><BreadcrumbLink href={libraryHref}>{copy.demo.library}</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator>·</BreadcrumbSeparator>
        <BreadcrumbItem><BreadcrumbLink current>{copy.demo.current}</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>,
      <Breadcrumb key="c">
        <BreadcrumbItem>
          <BreadcrumbLink render={<button type="button" className="vis-breadcrumb__link" />}>
            {copy.demo.home}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink current>{copy.demo.current}</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>,
      <Breadcrumb key="d">
        <BreadcrumbItem><BreadcrumbLink current>{copy.demo.current}</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>,
    ];
  } else if (slug === "components/pagination") {
    samples = [
      <Pagination totalPages={8} page={1} key="a" />,
      <Pagination totalPages={12} page={5} key="b" />,
      <Pagination totalPages={12} page={12} key="c" />,
      <Pagination totalPages={4} page={2} siblingCount={2} key="d" />,
    ];
  }
  return (
    <StateGrid
      items={samples.map((sample, index) => ({ label: labels[index] ?? String(index + 1), children: sample }))}
    />
  );
}

function SpecimenFor({ slug, copy }: { slug: string; copy: P0Copy }) {
  const locale = useDocsLocale();
  const homeHref = routePath(locale, "overview");
  const libraryHref = routePath(locale, "components/button");
  const buttonHref = routePath(locale, "components/button");
  if (slug === "components/radio-group") {
    return (
      <div className="docs-specimen__matrix">
        <RadioGroup aria-label={copy.demo.plan} defaultValue="team" orientation="horizontal">
          <RadioGroupItem value="free" label={copy.demo.free} />
          <RadioGroupItem value="team" label={copy.demo.team} />
          <RadioGroupItem value="enterprise" label={copy.demo.enterprise} />
        </RadioGroup>
        <div className="docs-specimen__row">
          <RadioCard value="monthly" label={copy.demo.monthly} description={copy.demo.monthlyHelp} />
          <RadioCard value="yearly" label={copy.demo.yearly} description={copy.demo.yearlyHelp} />
        </div>
      </div>
    );
  }
  if (slug === "components/slider") {
    return (
      <div className="docs-slider-demo">
        <Slider aria-label={copy.demo.opacity} defaultValue={40} showValue />
        <Slider aria-label={copy.demo.budget} range defaultValue={[20, 80]} showValue />
      </div>
    );
  }
  if (slug === "components/progress") {
    return (
      <div className="docs-progress-demo">
        <Progress value={45} label={copy.demo.label} />
        <Progress value={82} label={copy.demo.label2} tone="success" />
        <Progress value={null} label={copy.demo.label3} />
      </div>
    );
  }
  if (slug === "components/avatar") {
    return (
      <div className="docs-avatar-demo">
        <Avatar src={AVATAR_IMAGE} alt={copy.demo.imageAlt} size="lg" />
        <Avatar name={copy.demo.name} size="lg" />
        <Avatar name={copy.demo.name2} />
        <Avatar name={copy.demo.name2} size="sm" />
        <Avatar name={copy.demo.fallbackName} fallback={<Sparkles size={16} />} size="lg" />
      </div>
    );
  }
  if (slug === "components/empty-state") {
    return (
      <div className="docs-empty-demo">
        <EmptyState
          icon={<Search size={22} />}
          title={copy.demo.title}
          description={copy.demo.description}
          action={<Button>{copy.demo.action}</Button>}
        />
      </div>
    );
  }
  if (slug === "components/breadcrumb") {
    return (
      <Breadcrumb>
        <BreadcrumbItem><BreadcrumbLink href={homeHref}>{copy.demo.home}</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href={libraryHref}>{copy.demo.library}</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href={buttonHref}>{copy.demo.component}</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink current>{copy.demo.current}</BreadcrumbLink></BreadcrumbItem>
      </Breadcrumb>
    );
  }
  return (
    <div className="docs-pagination-demo">
      <Pagination totalPages={12} page={5} />
    </div>
  );
}

export function P0DocsPage({ slug, copy }: { slug: string; copy: P0Copy }) {
  return (
    <>
      <Specimen slug={slug} copy={copy}>
        <SpecimenFor slug={slug} copy={copy} />
      </Specimen>

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel} collapsibleCode>
          <DemoFor slug={slug} copy={copy} />
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <StatesFor slug={slug} copy={copy} />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable caption={copy.propsCaption} rows={copy.props} />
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
