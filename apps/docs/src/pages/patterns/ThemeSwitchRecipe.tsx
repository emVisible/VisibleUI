import { useState } from "react";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Checkbox, Switch, TextField } from "@visible-ui/react";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { recipesCopy } from "../../content/recipes";

export function ThemeSwitchRecipe() {
  const copy = pickCopy(useDocsLocale(), recipesCopy);
  const [brand, setBrand] = useState<"visible" | "ledger">("ledger");
  const [compact, setCompact] = useState(true);
  const [soft, setSoft] = useState(true);
  const [shadow, setShadow] = useState(true);
  const [checked, setChecked] = useState(true);
  const [digest, setDigest] = useState(true);

  return (
    <div className="docs-recipe-stack">
      <div className="docs-recipe-controls">
        <div className="docs-recipe-control">
          <span className="docs-control__label">{copy.brandLabel}</span>
          <div className="docs-row">
            {(["visible", "ledger"] as const).map((value) => (
              <Button
                key={value}
                size="sm"
                variant={brand === value ? "primary" : "secondary"}
                aria-pressed={brand === value}
                onClick={() => setBrand(value)}
              >
                {value === "visible" ? copy.brandVisible : copy.brandLedger}
              </Button>
            ))}
          </div>
        </div>
        <div className="docs-recipe-control">
          <span className="docs-control__label">{copy.densityLabel}</span>
          <div className="docs-row">
            {([false, true] as const).map((value) => (
              <Button key={String(value)} size="sm" variant={compact === value ? "primary" : "secondary"} aria-pressed={compact === value} onClick={() => setCompact(value)}>
                {value ? copy.densityCompact : copy.densityComfortable}
              </Button>
            ))}
          </div>
        </div>
        <div className="docs-recipe-control">
          <span className="docs-control__label">{copy.shapeLabel}</span>
          <div className="docs-row">
            {([false, true] as const).map((value) => (
              <Button key={String(value)} size="sm" variant={soft === value ? "primary" : "secondary"} aria-pressed={soft === value} onClick={() => setSoft(value)}>
                {value ? copy.shapeSoft : copy.shapeSharp}
              </Button>
            ))}
          </div>
        </div>
        <Switch label={copy.shadowOn} checked={shadow} onCheckedChange={setShadow} />
      </div>

      <div
        className={brand === "ledger" ? "docs-theme-demo docs-theme-demo--ledger" : "docs-theme-demo"}
        data-brand={brand}
        data-density={compact ? "compact" : "comfortable"}
        data-shape={soft ? "soft" : "sharp"}
        data-shadow={shadow ? "on" : "off"}
        data-testid="theme-recipe-preview"
      >
        <Card>
          <CardHeader>
            <CardTitle>{copy.themePreviewTitle}</CardTitle>
            <CardDescription>{copy.themePreviewBody}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="docs-recipe-form">
              <TextField label={copy.nameLabel} description={copy.nameHelp} defaultValue="Ametrine Workspace" />
              <div className="docs-row">
                <Checkbox label={copy.digestLabel} checked={checked} onCheckedChange={(value) => setChecked(value === true)} />
                <Switch label={copy.twoFactorLabel} checked={digest} onCheckedChange={setDigest} />
              </div>
              <div className="docs-row">
                <Button>{copy.themePreviewButton}</Button>
                <Button variant="secondary">{copy.themePreviewSecondary}</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <p className="docs-caption">{copy.themeNote}</p>
    </div>
  );
}
