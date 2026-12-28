import { useEffect, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import {
  Accordion,
  AccordionHeader,
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  EmptyState,
  Pagination,
  Progress,
  RadioCard,
  RadioGroup,
  RadioGroupItem,
  Slider,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CodeBlock,
  Combobox,
  DataTable,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldControl,
  FieldDescription,
  FieldLabel,
  IconButton,
  Kbd,
  Link,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  NavList,
  NavListGroup,
  NavListLink,
  NumberField,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  ScrollArea,
  Select,
  Separator,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  ToastProvider,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextArea,
  Tooltip,
  useToast,
} from "@visible-ui/react";
import type { DataTableColumn } from "@visible-ui/react";
import { LineChart } from "@visible-ui/charts/web";
import { Copy, Pencil, Plus, Search, Trash2 } from "@visible-ui/icons";

const chartData = [
  { month: "Jan", signups: 12, active: 8 },
  { month: "Feb", signups: 18, active: 12 },
  { month: "Mar", signups: 15, active: 11 },
];
const chartSeries = [
  { key: "signups", label: "Signups" },
  { key: "active", label: "Active" },
];

interface MiniRow {
  id: string;
  name: string;
  role: string;
}
const miniRows: MiniRow[] = [
  { id: "1", name: "Ada Lovelace", role: "Admin" },
  { id: "2", name: "Grace Hopper", role: "Editor" },
];
const miniColumns: DataTableColumn<MiniRow>[] = [
  { id: "name", header: "Name", cell: (row) => row.name, value: (row) => row.name, sortable: true },
  { id: "role", header: "Role", cell: (row) => row.role, value: (row) => row.role },
];

function OverlayFrame({ children }: { children: (container: RefObject<HTMLDivElement | null>) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <div className="docs-specimen__frame docs-overlay-frame" ref={ref}>{children(ref)}</div>;
}

function ToastSeed() {
  const toast = useToast();
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    toast.add({ title: "Changes saved", description: "Workspace preferences updated.", type: "success", timeout: 0 });
  }, [toast]);
  return null;
}

/** Compact live specimens for every component route (plates + contact sheet). */
export function CatalogSpecimen({ slug, preview = false }: { slug: string; preview?: boolean }) {
  // Index cards are inert decoration: keep overlay previews closed/static so
  // their Base UI roots never register document-level key handlers or inerting.
  if (preview) {
    switch (slug) {
      case "components/dialog":
        return <div className="docs-specimen__row"><Button variant="secondary">Rename workspace</Button><Button size="sm">Save</Button></div>;
      case "components/drawer":
        return <div className="docs-specimen__row"><Button variant="secondary">Workspace details</Button></div>;
      case "components/menu":
        return <div className="docs-specimen__row"><Button variant="secondary">Actions</Button></div>;
      case "components/popover":
        return <div className="docs-specimen__row"><Button variant="secondary">Filters</Button></div>;
      case "components/tooltip":
        return <div className="docs-specimen__row"><IconButton icon={<Copy size={16} />} label="Copy link" variant="secondary" /></div>;
      case "components/select":
        return <div className="docs-recipe-form"><Select label="Role" defaultValue="editor" options={[{ value: "admin", label: "Admin" }, { value: "editor", label: "Editor" }, { value: "viewer", label: "Viewer" }]} /></div>;
      case "components/toast":
        return <div className="docs-specimen__row"><Badge tone="success" dot>Changes saved</Badge></div>;
    }
  }
  switch (slug) {
    case "components/button":
      return <div className="docs-specimen__row"><Button>Save changes</Button><Button variant="secondary">Cancel</Button><Button variant="ghost">Preview</Button><Button variant="danger">Delete</Button></div>;
    case "components/icon-button":
      return <div className="docs-specimen__row"><IconButton icon={<Search size={16} />} label="Search" /><IconButton icon={<Pencil size={16} />} label="Edit" variant="secondary" /><IconButton icon={<Trash2 size={16} />} label="Delete" variant="ghost" /></div>;
    case "components/badge":
      return <div className="docs-specimen__badges"><div className="docs-specimen__row"><Badge>Neutral</Badge><Badge tone="accent">Accent</Badge><Badge tone="success" dot>Active</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger" dot>Blocked</Badge><Badge tone="info">Info</Badge></div></div>;
    case "components/checkbox":
      return <div className="docs-recipe-form"><Checkbox label="Auto-approve invoices" defaultChecked /><Checkbox label="Indeterminate selection" indeterminate /><Checkbox label="Disabled option" disabled /></div>;
    case "components/switch":
      return <div className="docs-recipe-form"><Switch label="Weekly digest" defaultChecked /><Switch label="Two-factor authentication" /><Switch label="Disabled setting" disabled /></div>;
    case "components/text-field":
      return <div className="docs-recipe-form"><Field><FieldLabel>Workspace name</FieldLabel><FieldControl defaultValue="Ametrine" /><FieldDescription>Shown in the sidebar.</FieldDescription></Field></div>;
    case "components/text-area":
      return <div className="docs-recipe-form"><TextArea label="Release notes" description="Markdown supported." defaultValue="Adds segmented controls, pagination and a theme contract." /></div>;
    case "components/number-field":
      return <div className="docs-recipe-form"><NumberField label="Seats" defaultValue={8} min={1} max={50} /></div>;
    case "components/field":
      return <div className="docs-recipe-form"><Field><FieldLabel required>Work email</FieldLabel><FieldControl type="email" defaultValue="ada@acme.test" /><FieldDescription>Used for sign-in and notifications.</FieldDescription></Field></div>;
    case "components/chart":
      return <div className="docs-catalog-chart"><LineChart data={chartData} xKey="month" series={chartSeries} height={190} ariaLabel="Monthly signups and active workspaces" /></div>;
    case "components/code-block":
      return <div className="docs-catalog-code"><CodeBlock filename="visible.config.ts" code={'import { Button } from "@visible-ui/react/button";\n\nexport function Actions() {\n  return <Button>Save changes</Button>;\n}'} /></div>;
    case "components/data-table":
      return <div className="docs-catalog-table"><DataTable label="Members" columns={miniColumns} rows={miniRows} rowKey={(row) => row.id} pageSizeOptions={[2]} searchable={false} /></div>;
    case "components/kbd":
      return <div className="docs-specimen__row"><Kbd>⌘</Kbd><Kbd>K</Kbd><span className="docs-caption">Open command menu</span><Kbd>Esc</Kbd></div>;
    case "components/table":
      return <div className="docs-catalog-table"><Table><TableHeader><TableRow><TableHead>Member</TableHead><TableHead>Role</TableHead><TableHead>Seats</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Ada Lovelace</TableCell><TableCell>Admin</TableCell><TableCell numeric>8</TableCell></TableRow><TableRow><TableCell>Grace Hopper</TableCell><TableCell>Editor</TableCell><TableCell numeric>4</TableCell></TableRow></TableBody></Table></div>;
    case "components/scroll-area":
      return <div className="docs-catalog-scroll"><ScrollArea axis="vertical" className="docs-catalog-scroll__inner"><p>Tokens define surfaces, typography and spacing.</p><p>Components compose those tokens into primitives.</p><p>Patterns combine primitives into tasks.</p><p>Theme Contract v1 adds opt-in overrides.</p></ScrollArea></div>;
    case "components/separator":
      return <div className="docs-specimen__matrix"><p className="docs-caption">Above the rule</p><Separator /><p className="docs-caption">Below the rule</p></div>;
    case "components/skeleton":
      return <div className="docs-specimen__matrix"><Skeleton width={220} height={18} /><Skeleton lines={3} height={14} lastLineWidth="64%" /></div>;
    case "components/alert":
      return <div className="docs-specimen__matrix"><Alert tone="info">Workspace settings are synced.</Alert><Alert tone="success">Changes saved.</Alert><Alert tone="warning">Your session expires in 5 minutes.</Alert><Alert tone="danger">Could not reach the registry.</Alert></div>;
    case "components/card":
      return <Card className="docs-catalog-card"><CardHeader><CardTitle>Quarterly ledger</CardTitle><CardDescription>Updated 5 minutes ago</CardDescription></CardHeader><CardContent><p className="docs-caption">Balances, approvals and audit entries in one place.</p></CardContent><CardFooter><Button size="sm" variant="secondary">View details</Button></CardFooter></Card>;
    case "components/accordion":
      return <div className="docs-catalog-accordion"><Accordion defaultValue={["a"]}><AccordionItem value="a"><AccordionHeader><AccordionTrigger>What is VisibleUI?</AccordionTrigger></AccordionHeader><AccordionPanel>One sharp editorial theme with Light and Dark.</AccordionPanel></AccordionItem><AccordionItem value="b"><AccordionHeader><AccordionTrigger>Does it support RSC?</AccordionTrigger></AccordionHeader><AccordionPanel>Yes, component subpaths keep a client boundary.</AccordionPanel></AccordionItem></Accordion></div>;
    case "components/link":
      return <div className="docs-specimen__row"><Link href="/zh/start/components">Component index</Link><Link href="https://github.com/emVisible/VisibleUI" external>Source on GitHub</Link></div>;
    case "components/nav-list":
      return <div className="docs-catalog-nav"><NavList><NavListGroup title="Workspace"><NavListLink href="/zh" aria-current="page">Overview</NavListLink><NavListLink href="/zh/start/components">Components</NavListLink><NavListLink href="/zh/foundations/theming">Theming</NavListLink></NavListGroup></NavList></div>;
    case "components/tabs":
      return <Tabs defaultValue="overview"><TabsList aria-label="Specimen tabs"><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="activity">Activity</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger></TabsList><TabsContent value="overview"><p className="docs-caption">Balances and approvals.</p></TabsContent><TabsContent value="activity"><p className="docs-caption">Recent changes.</p></TabsContent><TabsContent value="settings"><p className="docs-caption">Workspace preferences.</p></TabsContent></Tabs>;
    case "components/dialog":
      return (
        <OverlayFrame>
          {(container) => (
            <Dialog open modal={false} onOpenChange={() => {}}>
              <DialogContent size="sm" showClose={false} aria-modal="false" portalContainer={container}>
                <DialogHeader><DialogTitle>Rename workspace</DialogTitle><DialogDescription>All members see the new name.</DialogDescription></DialogHeader>
                <DialogFooter><Button size="sm" variant="ghost">Cancel</Button><Button size="sm">Save</Button></DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </OverlayFrame>
      );
    case "components/drawer":
      return (
        <OverlayFrame>
          {(container) => (
            <Drawer open modal={false} onOpenChange={() => {}}>
              <DrawerContent showClose={false} placement="right" portalContainer={container} aria-modal="false">
                <DrawerHeader><DrawerTitle>Workspace details</DrawerTitle><DrawerDescription>Edge panel for secondary tasks.</DrawerDescription></DrawerHeader>
                <Button size="sm" variant="secondary">Invite member</Button>
              </DrawerContent>
            </Drawer>
          )}
        </OverlayFrame>
      );
    case "components/menu":
      return (
        <OverlayFrame>
          {(container) => (
            <Menu open modal={false} onOpenChange={() => {}}>
              <MenuTrigger render={<Button variant="secondary" />}>Actions</MenuTrigger>
              <MenuContent portalContainer={container}>
                <MenuItem>Duplicate</MenuItem><MenuItem>Rename</MenuItem><MenuItem tone="danger">Delete</MenuItem>
              </MenuContent>
            </Menu>
          )}
        </OverlayFrame>
      );
    case "components/popover":
      return (
        <OverlayFrame>
          {(container) => (
            <Popover open modal={false} onOpenChange={() => {}}>
              <PopoverTrigger render={<Button variant="secondary" />}>Filters</PopoverTrigger>
              <PopoverContent portalContainer={container}>
                <PopoverTitle>Filters</PopoverTitle>
                <PopoverDescription>Narrow the member list by role and status.</PopoverDescription>
              </PopoverContent>
            </Popover>
          )}
        </OverlayFrame>
      );
    case "components/tooltip":
      return (
        <OverlayFrame>
          {(container) => (
            <Tooltip content="Copy link" delay={0} open onOpenChange={() => {}} portalContainer={container}>
              <IconButton icon={<Copy size={16} />} label="Copy link" variant="secondary" />
            </Tooltip>
          )}
        </OverlayFrame>
      );
    case "components/select":
      return (
        <OverlayFrame>
          {(container) => (
            <Select label="Role" defaultValue="editor" open onOpenChange={() => {}} portalContainer={container} options={[{ value: "admin", label: "Admin" }, { value: "editor", label: "Editor" }, { value: "viewer", label: "Viewer" }]} />
          )}
        </OverlayFrame>
      );
    case "components/combobox":
      return <div className="docs-recipe-form"><Combobox label="Fruit" defaultValue="apple" options={[{ value: "apple", label: "Apple" }, { value: "pear", label: "Pear" }, { value: "plum", label: "Plum" }]} /></div>;
    case "components/toast":
      return (
        <OverlayFrame>
          {(container) => (
            <ToastProvider portalContainer={container} timeout={0} limit={1}>
              <ToastSeed />
            </ToastProvider>
          )}
        </OverlayFrame>
      );
    case "components/radio-group":
      return <div className="docs-specimen__matrix"><RadioGroup aria-label="Plan" defaultValue="team" orientation="horizontal"><RadioGroupItem value="free" label="Free" /><RadioGroupItem value="team" label="Team" /><RadioGroupItem value="enterprise" label="Enterprise" /></RadioGroup><div className="docs-specimen__row"><RadioCard value="monthly" label="Monthly" description="Flexible, cancel anytime" /><RadioCard value="yearly" label="Yearly" description="Save 20%" /></div></div>;
    case "components/slider":
      return <div className="docs-slider-demo"><Slider aria-label="Opacity" defaultValue={40} showValue /><Slider aria-label="Budget" range defaultValue={[20, 80]} showValue /></div>;
    case "components/progress":
      return <div className="docs-progress-demo"><Progress value={45} label="Uploading assets" /><Progress value={82} label="Import complete" tone="success" /></div>;
    case "components/avatar":
      return <div className="docs-avatar-demo"><Avatar name="Ada Lovelace" size="lg" /><Avatar name="Grace Hopper" size="lg" /><Avatar name="Alan Turing" /><Avatar name="Katherine Johnson" size="sm" /></div>;
    case "components/empty-state":
      return <div className="docs-empty-demo"><EmptyState headingLevel={3} icon={<Search size={18} />} title="No invoices yet" description="Create your first invoice to get started." action={<Button size="sm">New invoice</Button>} /></div>;
    case "components/breadcrumb":
      return <Breadcrumb><BreadcrumbItem><BreadcrumbLink href="/zh">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink href="/zh/start/components">Workspace</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink current>Invoice settings</BreadcrumbLink></BreadcrumbItem></Breadcrumb>;
    case "components/pagination":
      return <div className="docs-pagination-demo"><Pagination totalPages={12} page={5} /></div>;
    default:
      return null;
  }
}
