import type { ReactNode } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  FieldControl,
  FieldDescription,
  FieldLabel,
  IconButton,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextArea,
  TextField,
} from "@visible-ui/react";
import { LineChart } from "@visible-ui/charts/web";
import { Pencil, Search } from "@visible-ui/icons";

const chartData = [
  { month: "Jan", signups: 12 },
  { month: "Feb", signups: 18 },
  { month: "Mar", signups: 15 },
];

function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="docs-mobile-device">
      <div className="docs-mobile-device__screen">
        <div className="docs-mobile-device__status" aria-hidden="true">
          <span>9:41</span>
          <span>5G · 100%</span>
        </div>
        <div className="docs-mobile-device__content">{children}</div>
        <div className="docs-mobile-device__home" aria-hidden="true" />
      </div>
    </div>
  );
}

/**
 * Mobile (React Native Preview) specimen: a compact handset mockup instead of
 * the Web specimen plate, so the two platforms are visually distinct.
 */
export function MobileSpecimen({ slug }: { slug: string }) {
  switch (slug) {
    case "components/button":
      return (
        <DeviceFrame>
          <div className="docs-mobile-stack">
            <Button>Save changes</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="ghost">Preview</Button>
          </div>
        </DeviceFrame>
      );
    case "components/icon-button":
      return (
        <DeviceFrame>
          <div className="docs-mobile-appbar">
            <IconButton icon={<Search size={15} />} label="Search" variant="ghost" size="sm" />
            <span>Inbox</span>
            <IconButton icon={<Pencil size={15} />} label="Compose" variant="ghost" size="sm" />
          </div>
          <div className="docs-mobile-row">
            <IconButton icon={<Search size={15} />} label="Search" size="sm" />
            <IconButton icon={<Pencil size={15} />} label="Edit" variant="secondary" size="sm" />
            <IconButton icon={<Pencil size={15} />} label="Delete" variant="ghost" size="sm" />
          </div>
        </DeviceFrame>
      );
    case "components/badge":
      return (
        <DeviceFrame>
          <div className="docs-mobile-list">
            <div className="docs-mobile-row"><span>Reconciled</span><Badge tone="success" dot>Active</Badge></div>
            <div className="docs-mobile-row"><span>Pending review</span><Badge tone="warning">Pending</Badge></div>
            <div className="docs-mobile-row"><span>Blocked</span><Badge tone="danger" dot>Blocked</Badge></div>
          </div>
        </DeviceFrame>
      );
    case "components/card":
      return (
        <DeviceFrame>
          <Card className="docs-mobile-card">
            <CardHeader>
              <CardTitle>Quarterly ledger</CardTitle>
              <CardDescription>Updated 5 minutes ago</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="docs-caption">Balances, approvals and audit entries.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm" variant="secondary">View details</Button>
            </CardFooter>
          </Card>
        </DeviceFrame>
      );
    case "components/separator":
      return (
        <DeviceFrame>
          <div className="docs-mobile-list">
            <div className="docs-mobile-listrow">Workspace settings</div>
            <Separator />
            <div className="docs-mobile-listrow">Notifications</div>
            <Separator />
            <div className="docs-mobile-listrow">Security</div>
          </div>
        </DeviceFrame>
      );
    case "components/field":
      return (
        <DeviceFrame>
          <div className="docs-mobile-stack">
            <Field>
              <FieldLabel required>Work email</FieldLabel>
              <FieldControl type="email" defaultValue="ada@acme.test" />
              <FieldDescription>Used for sign-in.</FieldDescription>
            </Field>
          </div>
        </DeviceFrame>
      );
    case "components/text-field":
      return (
        <DeviceFrame>
          <div className="docs-mobile-stack">
            <TextField label="Workspace name" defaultValue="Ametrine" />
            <TextField label="Slug" defaultValue="acme-docs" size="sm" />
          </div>
        </DeviceFrame>
      );
    case "components/text-area":
      return (
        <DeviceFrame>
          <div className="docs-mobile-stack">
            <TextArea label="Release notes" defaultValue="Adds mobile previews and touch targets." />
          </div>
        </DeviceFrame>
      );
    case "components/checkbox":
      return (
        <DeviceFrame>
          <div className="docs-mobile-stack">
            <Checkbox label="Auto-approve invoices" defaultChecked />
            <Checkbox label="Weekly summary" />
            <Checkbox label="Disabled option" disabled />
          </div>
        </DeviceFrame>
      );
    case "components/switch":
      return (
        <DeviceFrame>
          <div className="docs-mobile-stack">
            <Switch label="Weekly digest" defaultChecked />
            <Switch label="Two-factor auth" />
            <Switch label="Disabled setting" disabled />
          </div>
        </DeviceFrame>
      );
    case "components/tabs":
      return (
        <DeviceFrame>
          <Tabs defaultValue="overview">
            <TabsList aria-label="Mobile specimen tabs">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="docs-caption">Balances and approvals.</p>
            </TabsContent>
            <TabsContent value="activity">
              <p className="docs-caption">Recent changes.</p>
            </TabsContent>
          </Tabs>
        </DeviceFrame>
      );
    case "components/dialog":
      return (
        <DeviceFrame>
          <div className="docs-mobile-backdrop">
            <div className="docs-mobile-dialog">
              <div className="docs-mobile-dialog__title">Rename workspace</div>
              <p className="docs-mobile-dialog__desc">All members see the new name.</p>
              <div className="docs-mobile-dialog__actions">
                <Button size="sm" variant="ghost">Cancel</Button>
                <Button size="sm">Save</Button>
              </div>
            </div>
          </div>
        </DeviceFrame>
      );
    case "components/drawer":
      return (
        <DeviceFrame>
          <div className="docs-mobile-backdrop docs-mobile-backdrop--sheet">
            <div className="docs-mobile-sheet">
              <span className="docs-mobile-sheet__handle" aria-hidden="true" />
              <div className="docs-mobile-dialog__title">Workspace details</div>
              <p className="docs-mobile-dialog__desc">Bottom sheet for secondary tasks.</p>
              <Button size="sm" variant="secondary">Invite member</Button>
            </div>
          </div>
        </DeviceFrame>
      );
    case "components/toast":
      return (
        <DeviceFrame>
          <div className="docs-mobile-backdrop docs-mobile-backdrop--toast">
            <div className="docs-mobile-toast">
              <span className="docs-mobile-toast__rule" aria-hidden="true" />
              <div>
                <div className="docs-mobile-dialog__title">Changes saved</div>
                <p className="docs-mobile-dialog__desc">Workspace preferences updated.</p>
              </div>
            </div>
          </div>
        </DeviceFrame>
      );
    case "components/chart":
      return (
        <DeviceFrame>
          <div className="docs-mobile-chart">
            <LineChart
              data={chartData}
              xKey="month"
              series={[{ key: "signups", label: "Signups" }]}
              height={136}
              ariaLabel="Monthly signups"
            />
          </div>
        </DeviceFrame>
      );
    default:
      return (
        <DeviceFrame>
          <Badge tone="accent">React Native Preview</Badge>
        </DeviceFrame>
      );
  }
}
