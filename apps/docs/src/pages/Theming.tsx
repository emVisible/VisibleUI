import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextField,
} from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { themingBrandCss, themingCopy } from "../content/foundations/theming";

type ThemingCopy = (typeof themingCopy)["en"];

function LedgerDemo({ copy }: { copy: ThemingCopy }) {
  const [autoApprove, setAutoApprove] = useState(true);
  const [digest, setDigest] = useState(true);
  return (
    <div
      className="docs-theme-demo docs-theme-demo--ledger"
      data-density="compact"
      data-shape="soft"
      data-testid="theming-ledger-demo"
    >
      <div className="docs-theme-demo__row">
        <Button>{copy.demoPrimary}</Button>
        <Button variant="secondary">{copy.demoSecondary}</Button>
        <Button variant="ghost">{copy.demoGhost}</Button>
        <Badge tone="accent" dot>
          {copy.demoBadge}
        </Badge>
      </div>
      <div className="docs-theme-demo__grid">
        <TextField label={copy.demoFieldLabel} defaultValue={copy.demoFieldValue} size="sm" />
        <Card>
          <CardHeader>
            <CardTitle>{copy.demoCardTitle}</CardTitle>
            <CardDescription>{copy.demoCardBody}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="docs-theme-demo__stack">
              <Checkbox
                label={copy.demoCheckboxLabel}
                checked={autoApprove}
                onCheckedChange={(checked) => setAutoApprove(checked === true)}
              />
              <Switch
                label={copy.demoSwitchLabel}
                checked={digest}
                onCheckedChange={setDigest}
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <Tabs defaultValue="overview">
        <TabsList aria-label={copy.demoCardTitle}>
          <TabsTrigger value="overview">{copy.demoPrimary}</TabsTrigger>
          <TabsTrigger value="details">{copy.demoSecondary}</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="docs-caption">{copy.demoCardBody}</p>
        </TabsContent>
        <TabsContent value="details">
          <p className="docs-caption">{copy.demoDescription}</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DensityCompare({ copy }: { copy: ThemingCopy }) {
  return (
    <div className="docs-theme-compare">
      {(["comfortable", "compact"] as const).map((density) => (
        <div
          className="docs-theme-sample docs-theme-demo--ledger"
          data-density={density}
          data-shape="soft"
          data-testid={`density-${density}`}
          key={density}
        >
          <p className="docs-theme-sample__label">
            {density === "comfortable" ? copy.demoComfortableLabel : copy.demoCompactLabel}
          </p>
          <div className="docs-theme-demo__row">
            <Button>{copy.demoPrimary}</Button>
            <Button variant="secondary">{copy.demoSecondary}</Button>
          </div>
          <TextField label={copy.demoFieldLabel} defaultValue={copy.demoFieldValue} size="sm" />
        </div>
      ))}
    </div>
  );
}

function ShapeCompare({ copy }: { copy: ThemingCopy }) {
  return (
    <div className="docs-theme-compare">
      {(["sharp", "soft"] as const).map((shape) => (
        <div
          className="docs-theme-sample docs-theme-demo--ledger"
          data-shape={shape}
          data-testid={`shape-${shape}`}
          key={shape}
        >
          <p className="docs-theme-sample__label">
            {shape === "sharp" ? copy.demoSharpLabel : copy.demoSoftLabel}
          </p>
          <Card>
            <CardHeader>
              <CardTitle>{copy.demoCardTitle}</CardTitle>
              <CardDescription>{copy.demoCardBody}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="docs-theme-demo__row">
                <Button>{copy.demoPrimary}</Button>
                <Badge tone="accent">{copy.demoBadge}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}

export function ThemingPage() {
  const copy = pickCopy(useDocsLocale(), themingCopy);
  return (
    <>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.contractTitle} description={copy.contractBody}>
        <div className="docs-theme-layers">
          {copy.layers.map((layer) => (
            <article className="docs-theme-layer" key={layer.name}>
              <h3>{layer.name}</h3>
              <p>{layer.detail}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <LedgerDemo copy={copy} />
      </Section>

      <Section title={copy.brandTitle} description={copy.brandDescription}>
        <CodeBlock code={themingBrandCss} filename={copy.brandCodeFilename} />
      </Section>

      <Section title={copy.densityTitle} description={copy.densityDescription}>
        <DensityCompare copy={copy} />
        <ul className="docs-theme-list">
          {copy.densityList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={copy.shapeTitle} description={copy.shapeDescription}>
        <ShapeCompare copy={copy} />
        <ul className="docs-theme-list">
          {copy.shapeList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="docs-caption">{copy.contractDocNote}</p>
      </Section>
    </>
  );
}
