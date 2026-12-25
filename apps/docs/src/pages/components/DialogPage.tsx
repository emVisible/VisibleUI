import { useRef, useState } from "react";
import {
  Badge,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  TextField,
} from "@visible-ui/react";
import { SpecimenPlate } from "../../components/SpecimenPlate";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { chromeCopy } from "../../content/chrome";
import { dialogCopy } from "../../content/components/dialog";

function RenameDialog() {
  const copy = pickCopy(useDocsLocale(), dialogCopy);
  const [name, setName] = useState("Ametrine Docs");
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <>
      <Dialog>
        <DialogTrigger render={<Button variant="primary" />}>
          {copy.triggerLabel}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{copy.dialogTitle}</DialogTitle>
            <DialogDescription>{copy.dialogDescription}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <TextField
              label={copy.workspaceNameLabel}
              description={copy.workspaceNameDescription}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>{copy.cancel}</DialogClose>
            <DialogClose render={<Button />} onClick={() => setSaved(name)}>
              {copy.saveChanges}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <span className="docs-live" role="status" aria-live="polite">
        {saved ? `${copy.savedPrefix}${saved}` : copy.triggerPrompt}
      </span>
    </>
  );
}

function SizeDialog({ size, label }: { size: "sm" | "md" | "lg"; label: string }) {
  const copy = pickCopy(useDocsLocale(), dialogCopy);
  const maxWidth = size === "sm" ? "400px" : size === "md" ? "480px" : "640px";

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" size="sm" />}>{label}</DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>
            {copy.sizeTitlePrefix}
            {size}
          </DialogTitle>
          <DialogDescription>
            {copy.sizeDescriptionBefore}
            {maxWidth}
            {copy.sizeDescriptionAfter}
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p>{copy.sizeBody}</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>{copy.close}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DialogSpecimen() {
  const copy = pickCopy(useDocsLocale(), dialogCopy);
  const portalRef = useRef<HTMLDivElement>(null);

  return (
    <div className="docs-specimen__frame" ref={portalRef}>
      <Dialog open modal={false} onOpenChange={() => {}}>
        <DialogContent
          size="sm"
          showClose={false}
          portalContainer={portalRef}
          aria-modal="false"
        >
          <DialogHeader>
            <DialogTitle>{copy.dialogTitle}</DialogTitle>
            <DialogDescription>{copy.dialogDescription}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p className="docs-caption">{copy.workspaceNameDescription}</p>
          </DialogBody>
          <DialogFooter>
            <Button variant="ghost" size="sm">
              {copy.cancel}
            </Button>
            <Button size="sm">{copy.saveChanges}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function DialogPage() {
  const copy = pickCopy(useDocsLocale(), dialogCopy);
  const chrome = chromeCopy[useDocsLocale()];

  return (
    <>
      <div className="docs-plate-block">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
        <SpecimenPlate slug="components/dialog" caption={copy.specimenCaption}>
          <DialogSpecimen />
        </SpecimenPlate>
      </div>

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel} collapsibleCode>
          <RenameDialog />
        </Demo>
      </Section>

      <Section title={copy.sizesTitle} description={copy.sizesDescription}>
        <Demo layout="column" code={copy.sizeCode} label={copy.sizesDemoLabel}>
          <div className="docs-row">
            <SizeDialog size="sm" label="size sm" />
            <SizeDialog size="md" label="size md" />
            <SizeDialog size="lg" label="size lg" />
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateClosedLabel,
              children: <span className="docs-state__text">{copy.stateClosedText}</span>,
            },
            {
              label: copy.stateOpenLabel,
              children: (
                <span className="docs-state__text">
                  {copy.stateOpenBefore}
                  <Badge tone="accent" size="sm">
                    aria-modal
                  </Badge>{" "}
                  {copy.stateOpenAfter}
                </span>
              ),
            },
            {
              label: copy.stateTransitionLabel,
              children: <span className="docs-state__text">{copy.stateTransitionText}</span>,
            },
            {
              label: copy.stateAfterCloseLabel,
              children: <span className="docs-state__text">{copy.stateAfterCloseText}</span>,
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "DialogContent · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "Dialog · open / defaultOpen",
              type: "boolean",
              description: copy.propsOpenDesc,
            },
            {
              name: "Dialog · onOpenChange",
              type: "(open, details) => void",
              description: copy.propsOnOpenChangeDesc,
            },
            {
              name: "Dialog · modal",
              type: "boolean | 'trap-focus'",
              default: "true",
              description: copy.propsModalDesc,
            },
            {
              name: "DialogContent · size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: copy.propsSizeDesc,
            },
            {
              name: "DialogContent · showClose",
              type: "boolean",
              default: "true",
              description: copy.propsShowCloseDesc,
            },
            {
              name: "DialogContent · closeLabel",
              type: "string",
              default: '"Close"',
              description: copy.propsCloseLabelDesc,
            },
            {
              name: "DialogContent · aria-modal",
              type: '"true" | "false" | boolean',
              default: '"true"',
              description: copy.propsAriaModalDesc,
            },
            {
              name: "DialogTrigger / DialogClose",
              type: copy.propsPrimitiveType,
              description: copy.propsTriggerCloseDesc,
            },
            {
              name: "DialogTitle / DialogDescription",
              type: copy.propsPrimitiveType,
              description: copy.propsTitleDesc,
            },
            {
              name: "DialogHeader / DialogBody / DialogFooter",
              type: "HTMLAttributes<HTMLDivElement>",
              description: copy.propsLayoutDesc,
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
