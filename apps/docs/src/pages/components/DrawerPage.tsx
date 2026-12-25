import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldControl,
  FieldError,
  FieldLabel,
  Select,
  useToast,
} from "@visible-ui/react";
import type { DrawerPlacement, DrawerSize } from "@visible-ui/react";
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
import { chromeCopy } from "../../content/chrome";
import { drawerCopy } from "../../content/components/drawer";

function InviteDrawer({
  placement,
  size,
  triggerLabel,
  open: controlledOpen,
  onOpenChange,
}: {
  placement: DrawerPlacement;
  size: DrawerSize;
  triggerLabel?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const copy = pickCopy(useDocsLocale(), drawerCopy);
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [sent, setSent] = useState(0);

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <Drawer open={controlledOpen} onOpenChange={onOpenChange}>
      <DrawerTrigger render={<Button variant="secondary" />}>
        {triggerLabel ?? copy.inviteMembers}
      </DrawerTrigger>
      <DrawerContent placement={placement} size={size}>
        <DrawerHeader>
          <DrawerTitle>
            {placement === "bottom" ? copy.inviteMembersSheetTitle : copy.inviteMembers}
          </DrawerTitle>
          <DrawerDescription>
            {copy.inviteDescBefore}
            {placement === "bottom" ? copy.inviteDescBottom : copy.inviteDescSide}
            {copy.inviteDescAfter}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <form
            id="invite-form"
            className="docs-form-stack"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              if (!valid) {
                setError(copy.invalidEmail);
                return;
              }
              setError(undefined);
              setSent((count) => count + 1);
              setEmail("");
              toast.add({
                title: copy.toastTitle,
                description: `${copy.toastDescriptionPrefix}${email.trim()}${copy.toastDescriptionSuffix}`,
                type: "success",
              });
              onOpenChange?.(false);
            }}
          >
            <Field name="email" invalid={Boolean(error)}>
              <FieldLabel required>{copy.emailLabel}</FieldLabel>
              <FieldControl
                type="email"
                value={email}
                placeholder={copy.emailPlaceholder}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(undefined);
                }}
                required
              />
              <FieldError match={Boolean(error)}>{error}</FieldError>
            </Field>
            <Select
              label={copy.roleLabel}
              description={copy.roleDescription}
              options={[
                { value: "admin", label: copy.roleAdmin },
                { value: "editor", label: copy.roleEditor },
                { value: "viewer", label: copy.roleViewer },
              ]}
              defaultValue="editor"
            />
            <p className="docs-live" role="status" aria-live="polite">
              {copy.sentPrefix}
              {sent}
            </p>
          </form>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" />}>{copy.cancel}</DrawerClose>
          <Button type="submit" form="invite-form">
            {copy.sendInvite}
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function DrawerPage() {
  const copy = pickCopy(useDocsLocale(), drawerCopy);
  const chrome = chromeCopy[useDocsLocale()];
  const [placement, setPlacement] = useState<DrawerPlacement>("right");
  const [size, setSize] = useState<DrawerSize>("md");
  const [open, setOpen] = useState(false);

  return (
    <>
      <SpecimenHeader slug="components/drawer" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label={copy.placementLabel}>
                <Select
                  size="sm"
                  aria-label={copy.placementAriaLabel}
                  options={[
                    { value: "right", label: copy.placementRight },
                    { value: "left", label: copy.placementLeft },
                    { value: "top", label: copy.placementTop },
                    { value: "bottom", label: copy.placementBottom },
                  ]}
                  value={placement}
                  onValueChange={(value) => {
                    if (value) setPlacement(value as DrawerPlacement);
                  }}
                />
              </Control>
              <Control label={copy.sizeLabel}>
                <Select
                  size="sm"
                  aria-label={copy.sizeAriaLabel}
                  options={[
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                  value={size}
                  onValueChange={(value) => {
                    if (value) setSize(value as DrawerSize);
                  }}
                />
              </Control>
            </>
          }
        >
          <div className="docs-button-row">
            <InviteDrawer
              placement={placement}
              size={size}
              open={open}
              onOpenChange={setOpen}
            />
            <span className="docs-note-inline">
              {copy.currentSpecPrefix}placement={placement} · size={size}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <StateGrid
          items={[
            {
              label: copy.stateRightLabel,
              children: (
                <InviteDrawer
                  placement="right"
                  size="sm"
                  triggerLabel={copy.stateRightTrigger}
                />
              ),
            },
            {
              label: copy.stateLeftLabel,
              children: (
                <InviteDrawer
                  placement="left"
                  size="sm"
                  triggerLabel={copy.stateLeftTrigger}
                />
              ),
            },
            {
              label: copy.stateBottomLabel,
              children: (
                <InviteDrawer
                  placement="bottom"
                  size="md"
                  triggerLabel={copy.stateBottomTrigger}
                />
              ),
            },
            {
              label: copy.stateTopLabel,
              children: (
                <InviteDrawer
                  placement="top"
                  size="md"
                  triggerLabel={copy.stateTopTrigger}
                />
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
              name: "DrawerContent · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "Drawer · open / defaultOpen / onOpenChange",
              type: "boolean / boolean / (open) => void",
              description: copy.propsOpenDesc,
            },
            {
              name: "DrawerTrigger",
              type: "button props + render",
              description: copy.propsTriggerDesc,
            },
            {
              name: "DrawerContent · placement",
              type: '"right" | "left" | "top" | "bottom"',
              default: '"right"',
              description: copy.propsPlacementDesc,
            },
            {
              name: "DrawerContent · size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: copy.propsSizeDesc,
            },
            {
              name: "DrawerContent · showClose / closeLabel",
              type: "boolean / string",
              default: "true / messages.dialogClose",
              description: copy.propsShowCloseDesc,
            },
            {
              name: copy.propsHeaderKey,
              type: copy.propsHeaderType,
              description: copy.propsHeaderDesc,
            },
            {
              name: copy.propsBodyKey,
              type: copy.propsBodyType,
              description: copy.propsBodyDesc,
            },
            {
              name: "DrawerClose",
              type: "button props + render",
              description: copy.propsCloseDesc,
            },
            {
              name: "className / ref / render",
              type: "string / Ref / Base UI render",
              description: copy.propsRestDesc,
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
