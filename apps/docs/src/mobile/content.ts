import type { DocsLocale } from "../routes";

export interface MobilePropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface MobileSection {
  title: string;
  description?: string;
  code?: string;
  filename?: string;
  props?: MobilePropRow[];
  propsCaption?: string;
  items?: string[];
  paragraphs?: string[];
}

export interface MobileDocCopy {
  eyebrow: string;
  title: string;
  lead: string;
  sections: MobileSection[];
}

const buttonUsage = `import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  Save changes
</Button>`;

const en: Record<string, MobileDocCopy> = {
  "start/quick-start": {
    eyebrow: "MOBILE · QUICK START",
    title: "React Native quick start",
    lead: "Install @visible-ui/native alongside the token package, wrap with an optional theme provider and import components from their subpaths.",
    sections: [
      {
        title: "Requirements",
        items: [
          "React 19 and React Native ≥ 0.79 (New Architecture assumed for charts; static primitives use plain RN views).",
          "Expo SDK 58 / RN 0.88 is the verified candidate pair in this repository; Expo Go supports the static primitives only.",
          "Charts need react-native-skia@^3 and a Development Build; Android also needs minSdk 26 + Vulkan 1.1.",
        ],
      },
      {
        title: "Install",
        description: "Static primitives have no animation or Skia dependency. Add Skia only when you import @visible-ui/charts/native.",
        code: `pnpm add @visible-ui/tokens @visible-ui/native\n# charts (Development Build)\npnpm add @visible-ui/charts react-native-skia@^3`,
        filename: "terminal",
      },
      {
        title: "Follow the system theme",
        description: "No provider is required: components follow useColorScheme(). Wrap in NativeThemeProvider to force light or dark per surface.",
        code: `import { NativeThemeProvider } from "@visible-ui/native/theme";

export function Root() {
  return (
    <NativeThemeProvider mode="system">
      <App />
    </NativeThemeProvider>
  );
}`,
        filename: "App.tsx",
      },
      {
        title: "First component",
        code: `import { Button } from "@visible-ui/native/button";

export function SaveBar({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <Button variant="primary" loading={saving} onPress={onSave}>
      Save changes
    </Button>
  );
}`,
        filename: "SaveBar.tsx",
      },
      {
        title: "Subpath imports",
        code: `import { useNativeTheme } from "@visible-ui/native/theme";
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";
import { Sheet, SheetContent } from "@visible-ui/native/sheet";
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Chart, ChartPlot, LineMark } from "@visible-ui/charts/native";`,
        filename: "imports",
      },
      {
        title: "Charts and Skia v3",
        description: "Charts share the same core Scene engine as Web but render with Skia v3 Graphite. Expo Go does not include Skia v3 — use a Development Build.",
        code: `import { LineChart } from "@visible-ui/charts/native";

const traffic = [{ month: "Jan", desktop: 120, mobile: 64 }];

<LineChart
  data={traffic}
  xKey="month"
  series={[{ key: "desktop", label: "Desktop" }]}
  height={240}
/>;`,
        filename: "Traffic.tsx",
      },
    ],
  },
  "components/chart": {
    eyebrow: "MOBILE · DATA",
    title: "Chart",
    lead: "The same two-tier chart API as Web, rendered by @visible-ui/charts/native on one Skia v3 Canvas. Basic presets cover routine reporting; advanced primitives compose custom charts from shared Scene builders.",
    sections: [
      {
        title: "Requirements and install",
        code: `pnpm add @visible-ui/charts react-native-skia@^3`,
        filename: "terminal",
        items: [
          "react-native-skia@^3 (Graphite; package renamed from @shopify/react-native-skia v2).",
          "React Native ≥ 0.79 with the New Architecture, React ≥ 19; iOS 15.1+; Android minSdk 26 + Vulkan 1.1.",
          "Development Build required (Expo Go does not ship Skia v3); Jest uses react-native-skia/jestEnv.js + jestSetup.js.",
        ],
      },
      {
        title: "Basic chart",
        description: "Import a preset from @visible-ui/charts/native. The chart fills its container width via onLayout and follows useColorScheme unless mode is passed.",
        code: `import { LineChart } from "@visible-ui/charts/native";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
];

<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={240}
  yFormat={(value) => \`\${value}k\`}
  onPointClick={({ datum }) => console.log(datum)}
/>`,
        filename: "Traffic.tsx",
      },
      {
        title: "Advanced composition",
        description: "Chart and ChartPlot evaluate mark declarations outside the Skia Canvas and translate one shared Scene into Skia elements; CustomMark can return Scene primitives for both platforms.",
        code: `import {
  Chart, ChartPlot, CartesianGrid, XAxis, YAxis,
  LineMark, AreaMark, Legend, ChartTooltip,
} from "@visible-ui/charts/native";

<Chart data={traffic} xKey="month" series={series} includeZero height={240}>
  <ChartPlot>
    <CartesianGrid />
    <XAxis />
    <YAxis />
    <AreaMark seriesKey="desktop" />
    <LineMark seriesKey="mobile" />
  </ChartPlot>
  <Legend />
  <ChartTooltip />
</Chart>`,
        filename: "Composed.tsx",
      },
      {
        title: "Props",
        propsCaption: "Native chart props",
        props: [
          { name: "data / xKey / series", type: "readonly Datum[] / string / SeriesSpec[]", description: "Same model as Web: rows, category or continuous x key and declared series." },
          { name: "width / height", type: "number", default: "measured / 260", description: "Width is measured with onLayout unless passed explicitly; height defaults to 260 (240 for radial)." },
          { name: "stacked / layout / includeZero", type: "boolean / \"vertical\" | \"horizontal\" / boolean", description: "Bar and area stacking, bar orientation and optional zero baseline." },
          { name: "mode", type: "\"light\" | \"dark\"", default: "useColorScheme()", description: "Overrides the system appearance; palette comes from the generated native theme." },
          { name: "xFormat / yFormat / locale", type: "TickFormatter / ValueFormatter / string", description: "Formats axes, tooltips and accessibility announcements together." },
          { name: "legend / tooltip / grid / axes", type: "boolean", default: "true", description: "Toggle individual chrome without replacing components (Chart primitives replace these with marks/components)." },
          { name: "loading / error / empty", type: "boolean / ReactNode / ReactNode", description: "Native state views; error carries accessibilityRole=\"alert\"." },
          { name: "onPointClick", type: "(info: ChartPointInfo) => void", description: "Invoked on tap release or accessibility activate action." },
        ],
      },
      {
        title: "Touch, keyboard alternatives and accessibility",
        items: [
          "The plot is an adjustable accessibility element; VoiceOver / TalkBack increment and decrement actions move between data points, activate calls onPointClick, and accessibilityValue announces the active point.",
          "Drag or tap on the plot selects the nearest datum; static marks stay memoized while the overlay (crosshair / active dots / arc outline) updates.",
          "Charts never rely on color alone: legends, tooltip rows and generated summaries include series labels; native has no hidden DOM table, so the summary lives in accessibilityLabel / accessibilityHint / accessibilityValue.",
          "No chart animation runs by default, so reduce-motion needs no special branch; overlays switch instantly.",
        ],
      },
      {
        title: "Performance notes",
        paragraphs: [
          "Core builds the same deterministic Scene as Web; native renders it with Skia v3 Graphite on one Canvas. Long line/area series are LTTB-downsampled before translation.",
          "Benchmarks in packages/charts/bench cover core scaling / Scene build / downsampling and Web renderer choices. Native first-paint and device frame timings require a Development Build on a simulator or device and are recorded separately — see the verification status below.",
        ],
      },
    ],
  },
  "components/button": {
    eyebrow: "MOBILE · ACTIONS",
    title: "Button",
    lead: "Native action button with four variants, platform touch targets, loading state and hairline borders.",
    sections: [
      {
        title: "Usage",
        code: `${buttonUsage}`,
        filename: "SaveBar.tsx",
      },
      {
        title: "Props",
        propsCaption: "Button props",
        props: [
          { name: "variant", type: "\"primary\" | \"secondary\" | \"ghost\" | \"danger\"", default: "\"primary\"", description: "Color weight from the shared token palette." },
          { name: "size", type: "\"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "sm/md use the platform touch target (44pt iOS / 48dp Android); lg adds 8." },
          { name: "loading", type: "boolean", default: "false", description: "Shows ActivityIndicator, disables press and sets accessibilityState.busy." },
          { name: "iconStart / iconEnd", type: "ReactNode", description: "Decorative nodes hidden from assistive technology; iconEnd hides while loading." },
          { name: "fullWidth", type: "boolean", default: "false", description: "Stretch to the container width." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables interaction and sets accessibilityState.disabled." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Renders a Pressable with role=\"button\"; the label defaults to the text child, or pass accessibilityLabel for icon-rich content.",
          "Minimum hit area is 44×44pt on iOS and 48×48dp on Android; 0 radius; hairline border from the theme.",
          "Loading exposes busy and disabled states; pressed colors come from the Pressable pressed state.",
        ],
      },
    ],
  },
  "components/icon-button": {
    eyebrow: "MOBILE · ACTIONS",
    title: "IconButton",
    lead: "Square icon-only action for toolbars and headers. An explicit accessible label is required.",
    sections: [
      {
        title: "Usage",
        code: `import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="Close panel" icon={<CloseGlyph />} onPress={close} variant="ghost" />;`,
        filename: "Header.tsx",
      },
      {
        title: "Props",
        propsCaption: "IconButton props",
        props: [
          { name: "label", type: "string", description: "Required accessible name; icon-only buttons have no visible text." },
          { name: "icon", type: "ReactNode", description: "Glyph or icon node, hidden from assistive technology." },
          { name: "variant", type: "\"primary\" | \"secondary\" | \"ghost\" | \"danger\"", default: "\"secondary\"", description: "Same palette map as Button." },
          { name: "size", type: "\"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "sm/md are the platform touch target; lg adds 8." },
          { name: "loading / disabled", type: "boolean", default: "false", description: "Shows a spinner or disables the Pressable." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Always announce the label via accessibilityLabel; the icon subtree is removed from the accessibility tree.",
          "Visual square and hit area stay at least 44×44pt / 48×48dp.",
        ],
      },
    ],
  },
  "components/badge": {
    eyebrow: "MOBILE · DATA",
    title: "Badge",
    lead: "Square mono metadata tag with six semantic tones, optional dot and icon slot.",
    sections: [
      {
        title: "Usage",
        code: `import { Badge } from "@visible-ui/native/badge";

<Badge tone="success" dot>Active</Badge>
<Badge tone="warning" size="md">Past due</Badge>`,
        filename: "Status.tsx",
      },
      {
        title: "Props",
        propsCaption: "Badge props",
        props: [
          { name: "tone", type: "\"neutral\" | \"accent\" | \"success\" | \"warning\" | \"danger\" | \"info\"", default: "\"neutral\"", description: "Maps one-to-one to Web Badge tones using soft/border/fg tokens." },
          { name: "size", type: "\"sm\" | \"md\"", default: "\"sm\"", description: "20 / 24 minimum height with token padding and mono size." },
          { name: "dot", type: "boolean", default: "false", description: "Leading 6px square in the current text color; hidden from assistive technology." },
          { name: "icon", type: "ReactNode", description: "Decorative leading node." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Badge is not interactive; its accessible label defaults to the text child.",
          "Status is always written in text as well as tone — color is never the only signal.",
        ],
      },
    ],
  },
  "components/card": {
    eyebrow: "MOBILE · FEEDBACK & LAYOUT",
    title: "Card",
    lead: "Flat surface with a hairline border and zero radius. Compose header, title, description, body and footer.",
    sections: [
      {
        title: "Usage",
        code: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
import { Button } from "@visible-ui/native/button";

<Card padding="md">
  <CardHeader>
    <CardTitle>Project brief</CardTitle>
    <CardDescription>Editorial by default</CardDescription>
  </CardHeader>
  <CardContent>Body copy</CardContent>
  <CardFooter>
    <Button>Open</Button>
  </CardFooter>
</Card>`,
        filename: "Brief.tsx",
      },
      {
        title: "Props",
        propsCaption: "Card props",
        props: [
          { name: "padding", type: "\"none\" | \"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "Maps to spacing tokens 0 / 12 / 16 / 24." },
          { name: "CardTitle heading / level", type: "boolean / 2 | 3 | 4", default: "true / 3", description: "Sets accessibilityRole=\"header\" by default." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Cards are non-interactive containers; don't attach onPress to the card itself — use a Button or Link inside for a ≥44pt target.",
          "Elevation uses surface step + hairline border; no shadows, no radius.",
        ],
      },
    ],
  },
  "components/separator": {
    eyebrow: "MOBILE · FEEDBACK & LAYOUT",
    title: "Separator",
    lead: "Physical device hairline for dividing content or toolbar groups, horizontal or vertical.",
    sections: [
      {
        title: "Usage",
        code: `import { Separator } from "@visible-ui/native/separator";

<Separator />
<Separator orientation="vertical" />`,
        filename: "Divider.tsx",
      },
      {
        title: "Props",
        propsCaption: "Separator props",
        props: [
          { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "Stretches across or along the flex container." },
          { name: "decorative", type: "boolean", default: "false", description: "Removes the rule from the accessibility tree." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Uses StyleSheet.hairlineWidth (one device pixel) and borderSubtle, matching the Web 1px rule.",
          "Decorative separators are hidden from assistive technology; structural rules expose a separator label.",
        ],
      },
    ],
  },
  "components/field": {
    eyebrow: "MOBILE · FORMS",
    title: "Field",
    lead: "Form field shell: renders label, control, description or error and shares state with a nested TextField / TextArea.",
    sections: [
      {
        title: "Usage",
        code: `import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";

<Field label="Email" description="Work address" error={error} required>
  <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
</Field>`,
        filename: "EmailField.tsx",
      },
      {
        title: "Props",
        propsCaption: "Field props",
        props: [
          { name: "label", type: "ReactNode", description: "Visible label and accessible name for a nested control." },
          { name: "description", type: "ReactNode", description: "Helper text shown when there is no error." },
          { name: "error / invalid", type: "ReactNode / boolean", description: "Error replaces the description, marks the control invalid and renders role=\"alert\"." },
          { name: "required / disabled", type: "boolean", default: "false", description: "Shows the required marker and dims + disables the nested control." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "FieldContext forwards label, hint, disabled and invalid state into TextField / TextArea, so the input announces the error via accessibilityHint and aria-invalid.",
          "Error text uses accessibilityRole=\"alert\" + accessibilityLiveRegion=\"polite\".",
        ],
      },
    ],
  },
  "components/text-field": {
    eyebrow: "MOBILE · FORMS",
    title: "TextField",
    lead: "Single-line input with token border, focus color, label/description/error shell and optional affixes. Use standalone or inside Field.",
    sections: [
      {
        title: "Usage",
        code: `import { TextField } from "@visible-ui/native/text-field";

<TextField
  label="Workspace"
  description="Lowercase letters only"
  value={name}
  onChangeText={setName}
  required
  autoCapitalize="none"
/>;`,
        filename: "Workspace.tsx",
      },
      {
        title: "Props",
        propsCaption: "TextField props",
        props: [
          { name: "label / description / error", type: "ReactNode", description: "Shell copy; when nested in Field, Field's values are used instead." },
          { name: "size", type: "\"sm\" | \"md\"", default: "\"md\"", description: "Height 44/48 minimum + 4 for md? sm = touch target, md = touch target + 4." },
          { name: "leading / trailing", type: "ReactNode", description: "Decorative affixes inside the control, hidden from assistive technology." },
          { name: "disabled", type: "boolean", default: "false", description: "Sets editable=false, accessibilityState.disabled and dims the shell." },
          { name: "onChangeText / value / placeholder", type: "TextInputProps", description: "All remaining native TextInput props are forwarded (keyboardType, autoCapitalize, onSubmitEditing…)." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Accessible name comes from label; error / description are passed as accessibilityHint; invalid sets aria-invalid.",
          "Focus switches the hairline border to accent.default; error uses status.dangerFg.",
          "Height is derived from the platform touch target and font sizes come from token typography.",
        ],
      },
    ],
  },
  "components/text-area": {
    eyebrow: "MOBILE · FORMS",
    title: "TextArea",
    lead: "Multiline input sharing TextField's label/description/error shell and validation semantics.",
    sections: [
      {
        title: "Usage",
        code: `import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="Notes"
  description="Visible to your team"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;`,
        filename: "Notes.tsx",
      },
      {
        title: "Props",
        propsCaption: "TextArea props",
        props: [
          { name: "label / description / error", type: "ReactNode", description: "Standalone shell copy or inherited from a parent Field." },
          { name: "numberOfLines", type: "number", default: "4", description: "Initial visible rows; the control has a token-derived 96px minimum height." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables editing and announces the state." },
          { name: "multiline props", type: "TextInputProps", description: "Other multiline TextInput properties are forwarded." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "textAlignVertical=\"top\" keeps Android text aligned to the top; label / hint / invalid wiring matches TextField.",
          "Errors render with role=\"alert\" and are announced politely.",
        ],
      },
    ],
  },
  "components/checkbox": {
    eyebrow: "MOBILE · FORMS",
    title: "Checkbox",
    lead: "Square checkbox with checked, unchecked and indeterminate states. The whole row is the touch target.",
    sections: [
      {
        title: "Usage",
        code: `import { Checkbox } from "@visible-ui/native/checkbox";

<Checkbox
  label="Email digest"
  description="Sent every Monday"
  defaultChecked
  onCheckedChange={setDigest}
/>;`,
        filename: "Digest.tsx",
      },
      {
        title: "Props",
        propsCaption: "Checkbox props",
        props: [
          { name: "checked / defaultChecked / onCheckedChange", type: "boolean / boolean / (checked: boolean) => void", description: "Controlled or uncontrolled state." },
          { name: "indeterminate", type: "boolean", default: "false", description: "Visual dash and accessibilityState.checked=\"mixed\"; pressing selects." },
          { name: "label / description", type: "ReactNode", description: "Text rows; label becomes the accessible name." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables toggling and announces the state." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Pressable role=\"checkbox\" with aria-checked true / false / mixed and aria-disabled when disabled.",
          "The row is at least 44pt (iOS) / 48dp (Android); the 20px square box is visual only and hidden from assistive technology.",
        ],
      },
    ],
  },
  "components/switch": {
    eyebrow: "MOBILE · FORMS",
    title: "Switch",
    lead: "Binary setting switch. The full row is the switch, so small native switches still meet the touch target.",
    sections: [
      {
        title: "Usage",
        code: `import { Switch } from "@visible-ui/native/switch";

<Switch
  label="Auto-save"
  description="Write to the local draft immediately."
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;`,
        filename: "AutoSave.tsx",
      },
      {
        title: "Props",
        propsCaption: "Switch props",
        props: [
          { name: "checked / defaultChecked / onCheckedChange", type: "boolean / boolean / (checked: boolean) => void", description: "Controlled or uncontrolled state." },
          { name: "label / description", type: "ReactNode", description: "Label is the accessible name; description becomes accessibilityHint." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables toggling and dims the row." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "The row is a Pressable with role=\"switch\"; the native Switch is visual-only (accessible=false) to avoid duplicate announcements.",
          "Track colors: border.control / accent.default; thumb: bg.raised / accent.on.",
        ],
      },
    ],
  },
  "components/tabs": {
    eyebrow: "MOBILE · NAVIGATION",
    title: "Tabs",
    lead: "Underline tabs with a scrollable tab list, controlled or uncontrolled state and accessible tab semantics.",
    sections: [
      {
        title: "Usage",
        code: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@visible-ui/native/tabs";

<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList accessibilityLabel="Sections">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>;`,
        filename: "Sections.tsx",
      },
      {
        title: "Props",
        propsCaption: "Tabs props",
        props: [
          { name: "value / defaultValue / onValueChange", type: "string / string / (value: string) => void", description: "Controlled or uncontrolled selected tab." },
          { name: "TabsList accessibilityLabel", type: "string", description: "Names the tab list region." },
          { name: "TabsTrigger value / disabled", type: "string / boolean", description: "Tab identity and disabled state; minimum height is the platform touch target." },
          { name: "TabsContent value", type: "string", description: "Renders only when it matches the active tab." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "TabsList is role=\"tablist\" inside a horizontal ScrollView; triggers are role=\"tab\" with aria-selected and aria-disabled.",
          "Active underline is 2px accent.default; inactive underline is transparent so layout does not shift.",
        ],
      },
    ],
  },
  "components/dialog": {
    eyebrow: "MOBILE · OVERLAYS",
    title: "Dialog",
    lead: "Modal dialog on React Native Modal with a hairline panel, backdrop dismissal, close affordance and reduced-motion aware transitions.",
    sections: [
      {
        title: "Usage",
        code: `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, DialogClose } from "@visible-ui/native/dialog";
import { Button } from "@visible-ui/native/button";

<Dialog>
  <DialogTrigger>Open dialog</DialogTrigger>
  <DialogContent closeLabel="Close dialog">
    <DialogHeader>
      <DialogTitle>Rename workspace</DialogTitle>
      <DialogDescription>Changes the URL immediately.</DialogDescription>
    </DialogHeader>
    <DialogBody>…</DialogBody>
    <DialogFooter>
      <DialogClose>Cancel</DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;`,
        filename: "RenameDialog.tsx",
      },
      {
        title: "Props",
        propsCaption: "Dialog props",
        props: [
          { name: "Dialog open / defaultOpen / onOpenChange", type: "boolean / boolean / (open: boolean) => void", description: "Controlled or uncontrolled visibility." },
          { name: "DialogContent closeLabel / showClose", type: "string / boolean", default: "\"Close\" / true", description: "Localizable label for the close button; hide it when a footer action is enough." },
          { name: "DialogContent animationType", type: "\"none\" | \"fade\" | \"slide\"", default: "\"fade\"", description: "Passed to Modal; automatically \"none\" when reduce motion is enabled." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Panel exposes role=\"dialog\", aria-modal and accessibilityViewIsModal; close button is at least 44pt / 48dp.",
          "Modal onRequestClose handles the Android back button; backdrop press closes.",
          "The panel uses bgRaised + borderDefault, 0 radius, no shadow; DialogHeader reserves space for the close button.",
        ],
      },
    ],
  },
  "components/drawer": {
    eyebrow: "MOBILE · OVERLAYS",
    title: "Sheet",
    lead: "Native Sheet is the mobile counterpart of Web Drawer: bottom sheet, top sheet or left/right edge drawer, built on React Native Modal, Animated and PanResponder.",
    sections: [
      {
        title: "Usage",
        code: `import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter, SheetClose } from "@visible-ui/native/sheet";

<Sheet>
  <SheetTrigger>Open filters</SheetTrigger>
  <SheetContent placement="bottom" insets={{ bottom: 16 }} closeLabel="Close sheet">
    <SheetHeader>
      <SheetTitle>Filters</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <SheetClose>Done</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;`,
        filename: "FiltersSheet.tsx",
      },
      {
        title: "Props",
        propsCaption: "SheetContent props",
        props: [
          { name: "placement", type: "\"bottom\" | \"top\" | \"left\" | \"right\"", default: "\"bottom\"", description: "Bottom sheet, top sheet or edge drawer with placement-specific hairline border." },
          { name: "insets", type: "{ top?: number; bottom?: number }", default: "0", description: "Safe-area insets supplied by the host; added to token padding." },
          { name: "keyboardAvoiding", type: "boolean", default: "true", description: "Wraps the modal in KeyboardAvoidingView (padding on iOS, height on Android)." },
          { name: "closeLabel / showClose", type: "string / boolean", default: "\"Close\" / true", description: "Close button label and visibility." },
          { name: "animationType", type: "\"none\" | \"fade\" | \"slide\"", default: "\"fade\"", description: "Respects reduce motion; bottom sheets also support drag-to-dismiss via the handle." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Bottom sheets include a 44px wide drag handle; pulling down more than 72px or a fast swipe closes the sheet, otherwise it springs back (skipped under reduce motion).",
          "Panel is role=\"dialog\" + aria-modal + accessibilityViewIsModal; backdrop press and Android back close.",
          "Safe-area and keyboard avoidance are opt-in via insets / keyboardAvoiding; the sheet never adds shadows or rounded corners.",
        ],
      },
    ],
  },
  "components/toast": {
    eyebrow: "MOBILE · FEEDBACK",
    title: "Toast",
    lead: "Global toast queue for React Native with tones, auto-dismiss, action buttons, safe-area insets and live-region announcements.",
    sections: [
      {
        title: "Usage",
        code: `import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "Draft saved",
          tone: "success",
          duration: 3000,
          action: { label: "Undo", onPress: undo },
        })
      }
    >
      Save
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;`,
        filename: "SaveToast.tsx",
      },
      {
        title: "Props",
        propsCaption: "ToastProvider / ToastOptions",
        props: [
          { name: "ToastProvider position", type: "\"top\" | \"bottom\"", default: "\"bottom\"", description: "Which edge the queue sits against." },
          { name: "ToastProvider insets", type: "{ top?: number; bottom?: number }", description: "Safe-area insets added to the region padding." },
          { name: "ToastProvider maxToasts", type: "number", default: "3", description: "Oldest visible toasts are hidden beyond this count." },
          { name: "ToastProvider labels", type: "{ dismiss?: string; region?: string }", description: "Localizable dismiss button and region labels." },
          { name: "show({ title, description?, tone?, action?, duration? })", type: "ToastOptions | string", description: "Enqueue a toast; returns its id. duration 0 keeps it until dismissed (default 4000ms)." },
          { name: "dismiss(id)", type: "string", description: "Remove a toast immediately and clear its timer." },
        ],
      },
      {
        title: "Touch and accessibility",
        items: [
          "Region uses accessibilityLiveRegion=\"polite\"; danger toasts switch to accessibilityRole=\"alert\".",
          "Action and dismiss controls are at least 44pt / 48dp; each toast label combines title and description.",
          "Timers are cleared on dismiss and unmount; action presses run the callback then dismiss the toast.",
        ],
      },
    ],
  },
};

const zh: Record<string, MobileDocCopy> = {
  "start/quick-start": {
    eyebrow: "移动端 · 快速开始",
    title: "React Native 快速开始",
    lead: "安装 @visible-ui/native 与令牌包，可选地套上主题 Provider，再从子路径按需导入组件。",
    sections: [
      {
        title: "环境要求",
        items: [
          "React 19 与 React Native ≥ 0.79（图表按新架构设计；静态原语只使用 RN 原生视图）。",
          "本仓库验证的候选环境是 Expo SDK 58 / RN 0.88；Expo Go 只支持静态原语。",
          "图表需要 react-native-skia@^3 与 Development Build；Android 还需要 minSdk 26 + Vulkan 1.1。",
        ],
      },
      {
        title: "安装",
        description: "静态原语不依赖动画库或 Skia；只有导入 @visible-ui/charts/native 时才需要 Skia。",
        code: `pnpm add @visible-ui/tokens @visible-ui/native\n# 图表（需要 Development Build）\npnpm add @visible-ui/charts react-native-skia@^3`,
        filename: "终端",
      },
      {
        title: "跟随系统主题",
        description: "不包 Provider 也可以：组件跟随 useColorScheme()。需要局部锁定 Light / Dark 时再用 NativeThemeProvider。",
        code: `import { NativeThemeProvider } from "@visible-ui/native/theme";

export function Root() {
  return (
    <NativeThemeProvider mode="system">
      <App />
    </NativeThemeProvider>
  );
}`,
        filename: "App.tsx",
      },
      {
        title: "第一个组件",
        code: `import { Button } from "@visible-ui/native/button";

export function SaveBar({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <Button variant="primary" loading={saving} onPress={onSave}>
      保存更改
    </Button>
  );
}`,
        filename: "SaveBar.tsx",
      },
      {
        title: "子路径导入",
        code: `import { useNativeTheme } from "@visible-ui/native/theme";
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";
import { Sheet, SheetContent } from "@visible-ui/native/sheet";
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Chart, ChartPlot, LineMark } from "@visible-ui/charts/native";`,
        filename: "imports",
      },
      {
        title: "图表与 Skia v3",
        description: "图表与 Web 共用同一套 Scene 引擎，但移动端用 Skia v3 Graphite 渲染；Expo Go 不包含 Skia v3，需要 Development Build。",
        code: `import { LineChart } from "@visible-ui/charts/native";

const traffic = [{ month: "Jan", desktop: 120, mobile: 64 }];

<LineChart
  data={traffic}
  xKey="month"
  series={[{ key: "desktop", label: "Desktop" }]}
  height={240}
/>;`,
        filename: "Traffic.tsx",
      },
    ],
  },
  "components/chart": {
    eyebrow: "移动端 · 数据展示",
    title: "Chart 图表",
    lead: "与 Web 相同的两级图表 API，由 @visible-ui/charts/native 画在单张 Skia v3 画布上：基础预设覆盖常规报表，高级原语用共享 Scene 构建器组合自定义图表。",
    sections: [
      {
        title: "要求与安装",
        code: `pnpm add @visible-ui/charts react-native-skia@^3`,
        filename: "终端",
        items: [
          "react-native-skia@^3（Graphite；包名已从 @shopify/react-native-skia v2 迁移）。",
          "React Native ≥ 0.79 且启用新架构、React ≥ 19；iOS 15.1+；Android minSdk 26 + Vulkan 1.1。",
          "需要 Development Build（Expo Go 不包含 Skia v3）；Jest 需配置 react-native-skia/jestEnv.js 与 jestSetup.js。",
        ],
      },
      {
        title: "基础图表",
        description: "从 @visible-ui/charts/native 导入预设；组件通过 onLayout 撑满容器宽度，默认跟随 useColorScheme，也可显式传 mode。",
        code: `import { LineChart } from "@visible-ui/charts/native";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
];

<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={240}
  yFormat={(value) => \`\${value}k\`}
  onPointClick={({ datum }) => console.log(datum)}
/>`,
        filename: "Traffic.tsx",
      },
      {
        title: "高级组合",
        description: "Chart / ChartPlot 在 Skia Canvas 之外求值标记声明，把同一份 Scene 翻译成 Skia 图元；CustomMark 返回 Scene 原语即可两端复用。",
        code: `import {
  Chart, ChartPlot, CartesianGrid, XAxis, YAxis,
  LineMark, AreaMark, Legend, ChartTooltip,
} from "@visible-ui/charts/native";

<Chart data={traffic} xKey="month" series={series} includeZero height={240}>
  <ChartPlot>
    <CartesianGrid />
    <XAxis />
    <YAxis />
    <AreaMark seriesKey="desktop" />
    <LineMark seriesKey="mobile" />
  </ChartPlot>
  <Legend />
  <ChartTooltip />
</Chart>`,
        filename: "Composed.tsx",
      },
      {
        title: "Props",
        propsCaption: "原生图表参数",
        props: [
          { name: "data / xKey / series", type: "readonly Datum[] / string / SeriesSpec[]", description: "模型与 Web 相同：数据行、分类或连续 x 字段以及声明的序列。" },
          { name: "width / height", type: "number", default: "实测 / 260", description: "不传 width 时用 onLayout 实测；高度默认 260（径向 240）。" },
          { name: "stacked / layout / includeZero", type: "boolean / \"vertical\" | \"horizontal\" / boolean", description: "柱状与面积堆叠、柱状方向以及是否包含零基线。" },
          { name: "mode", type: "\"light\" | \"dark\"", default: "useColorScheme()", description: "覆盖系统外观；色板来自同源生成的 native 主题。" },
          { name: "xFormat / yFormat / locale", type: "TickFormatter / ValueFormatter / string", description: "同时格式化坐标轴、提示与无障碍播报。" },
          { name: "legend / tooltip / grid / axes", type: "boolean", default: "true", description: "预设可单独开关；高级组合改用对应的 Legend / ChartTooltip / 网格与坐标轴组件。" },
          { name: "loading / error / empty", type: "boolean / ReactNode / ReactNode", description: "原生状态视图；错误态带 accessibilityRole=\"alert\"。" },
          { name: "onPointClick", type: "(info: ChartPointInfo) => void", description: "松手点按或无障碍激活动作时调用。" },
        ],
      },
      {
        title: "触控、替代键盘与无障碍",
        items: [
          "绘图区是 adjustable 无障碍元素；VoiceOver / TalkBack 的增高 / 降低动作移动数据点，activate 触发 onPointClick，accessibilityValue 朗读当前点。",
          "在绘图区点按或拖动会选中最近的数据点；交互时静态图形保持缓存，只更新覆盖层（十字线 / 当前点 / 当前扇区描边）。",
          "图表不只靠颜色传达信息：图例、提示与摘要都包含序列名；原生端没有隐藏 DOM 表格，摘要放在 accessibilityLabel / accessibilityHint / accessibilityValue 中。",
          "图表默认不播放动画，因此减弱动效无需额外分支，覆盖层即时切换。",
        ],
      },
      {
        title: "性能说明",
        paragraphs: [
          "Core 与 Web 构建同一份确定性 Scene，原生端用 Skia v3 Graphite 在单张 Canvas 上渲染；长折线 / 面积序列在翻译前先做 LTTB 降采样。",
          "packages/charts/bench 覆盖 Core 的比例尺 / Scene 构建 / 降采样与 Web 渲染器选择；原生首绘与真机帧耗时需要 Development Build 在模拟器或真机上实测并单独记录——见下方验证状态。",
        ],
      },
    ],
  },
  "components/button": {
    eyebrow: "移动端 · 操作",
    title: "Button",
    lead: "原生操作按钮：四种变体、平台触控目标、加载态与发丝边框。",
    sections: [
      {
        title: "用法",
        code: `import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  保存更改
</Button>`,
        filename: "SaveBar.tsx",
      },
      {
        title: "Props",
        propsCaption: "Button 参数",
        props: [
          { name: "variant", type: "\"primary\" | \"secondary\" | \"ghost\" | \"danger\"", default: "\"primary\"", description: "取自共享令牌色板的视觉权重。" },
          { name: "size", type: "\"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "sm / md 使用平台触控目标（iOS 44pt / Android 48dp）；lg 再加 8。" },
          { name: "loading", type: "boolean", default: "false", description: "显示 ActivityIndicator、禁用点击并设置 accessibilityState.busy。" },
          { name: "iconStart / iconEnd", type: "ReactNode", description: "装饰节点，读屏会忽略；加载时 iconEnd 隐藏。" },
          { name: "fullWidth", type: "boolean", default: "false", description: "撑满容器宽度。" },
          { name: "disabled", type: "boolean", default: "false", description: "禁用交互并设置 accessibilityState.disabled。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "渲染为 role=\"button\" 的 Pressable；标签默认取文本子节点，内容较复杂时传 accessibilityLabel。",
          "最小命中区 iOS 44×44pt / Android 48×48dp；0 圆角；边框使用主题发丝线。",
          "加载态同时暴露 busy 与 disabled；按压使用 Pressable 的 pressed 状态取令牌颜色。",
        ],
      },
    ],
  },
  "components/icon-button": {
    eyebrow: "移动端 · 操作",
    title: "IconButton",
    lead: "用于工具条与标题栏的方形图标按钮，必须提供可访问名称。",
    sections: [
      {
        title: "用法",
        code: `import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="关闭面板" icon={<CloseGlyph />} onPress={close} variant="ghost" />;`,
        filename: "Header.tsx",
      },
      {
        title: "Props",
        propsCaption: "IconButton 参数",
        props: [
          { name: "label", type: "string", description: "必填的可访问名称；纯图标按钮没有可见文字。" },
          { name: "icon", type: "ReactNode", description: "图标节点，读屏会忽略。" },
          { name: "variant", type: "\"primary\" | \"secondary\" | \"ghost\" | \"danger\"", default: "\"secondary\"", description: "与 Button 相同的色板映射。" },
          { name: "size", type: "\"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "sm / md 为平台触控目标；lg 再加 8。" },
          { name: "loading / disabled", type: "boolean", default: "false", description: "显示加载指示或禁用 Pressable。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "始终通过 accessibilityLabel 播报名称；图标子树会从无障碍树移除。",
          "视觉方块与命中区都不小于 44×44pt / 48×48dp。",
        ],
      },
    ],
  },
  "components/badge": {
    eyebrow: "移动端 · 数据展示",
    title: "Badge",
    lead: "等宽方形元信息标签：六种语义色调、可选方点与图标位。",
    sections: [
      {
        title: "用法",
        code: `import { Badge } from "@visible-ui/native/badge";

<Badge tone="success" dot>启用</Badge>
<Badge tone="warning" size="md">已逾期</Badge>`,
        filename: "Status.tsx",
      },
      {
        title: "Props",
        propsCaption: "Badge 参数",
        props: [
          { name: "tone", type: "\"neutral\" | \"accent\" | \"success\" | \"warning\" | \"danger\" | \"info\"", default: "\"neutral\"", description: "与 Web Badge 一一对应，使用软背景 / 边框 / 文字令牌。" },
          { name: "size", type: "\"sm\" | \"md\"", default: "\"sm\"", description: "最小高度 20 / 24，内边距与等宽字号来自令牌。" },
          { name: "dot", type: "boolean", default: "false", description: "当前文字颜色的 6px 方点；读屏忽略。" },
          { name: "icon", type: "ReactNode", description: "装饰性前置节点。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "Badge 不是交互控件；可访问名称默认取文本子节点。",
          "状态永远同时有文字与色调，颜色不是唯一信号。",
        ],
      },
    ],
  },
  "components/card": {
    eyebrow: "移动端 · 反馈与布局",
    title: "Card",
    lead: "带发丝边框的平面容器，0 圆角；可组合标题、说明、正文与页脚。",
    sections: [
      {
        title: "用法",
        code: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
import { Button } from "@visible-ui/native/button";

<Card padding="md">
  <CardHeader>
    <CardTitle>项目概要</CardTitle>
    <CardDescription>默认编辑式风格</CardDescription>
  </CardHeader>
  <CardContent>正文内容</CardContent>
  <CardFooter>
    <Button>打开</Button>
  </CardFooter>
</Card>`,
        filename: "Brief.tsx",
      },
      {
        title: "Props",
        propsCaption: "Card 参数",
        props: [
          { name: "padding", type: "\"none\" | \"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "对应间距令牌 0 / 12 / 16 / 24。" },
          { name: "CardTitle heading / level", type: "boolean / 2 | 3 | 4", default: "true / 3", description: "默认设置 accessibilityRole=\"header\"。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "Card 本身不是交互控件；需要点击时请在内放置 ≥44pt 的 Button 或 Link，不要给整张卡片加 onPress。",
          "层级只用表面色阶 + 发丝边框表达，无阴影、无圆角。",
        ],
      },
    ],
  },
  "components/separator": {
    eyebrow: "移动端 · 反馈与布局",
    title: "Separator",
    lead: "物理设备发丝线，用于分隔内容或工具组，支持水平与垂直方向。",
    sections: [
      {
        title: "用法",
        code: `import { Separator } from "@visible-ui/native/separator";

<Separator />
<Separator orientation="vertical" />`,
        filename: "Divider.tsx",
      },
      {
        title: "Props",
        propsCaption: "Separator 参数",
        props: [
          { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "横向撑满或沿纵向拉伸。" },
          { name: "decorative", type: "boolean", default: "false", description: "从无障碍树移除这条线。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "使用 StyleSheet.hairlineWidth（一个物理像素）与 borderSubtle，对应 Web 的 1px 规则。",
          "装饰性分隔线对读屏隐藏；结构性分隔提供 separator 标签。",
        ],
      },
    ],
  },
  "components/field": {
    eyebrow: "移动端 · 表单",
    title: "Field",
    lead: "表单字段外壳：渲染标签、控件、说明或错误，并把状态传给嵌套的 TextField / TextArea。",
    sections: [
      {
        title: "用法",
        code: `import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";

<Field label="邮箱" description="工作邮箱" error={error} required>
  <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
</Field>`,
        filename: "EmailField.tsx",
      },
      {
        title: "Props",
        propsCaption: "Field 参数",
        props: [
          { name: "label", type: "ReactNode", description: "可见标签，同时作为嵌套控件的可访问名称。" },
          { name: "description", type: "ReactNode", description: "没有错误时显示的辅助说明。" },
          { name: "error / invalid", type: "ReactNode / boolean", description: "错误会替换说明、标记控件无效，并以 role=\"alert\" 渲染。" },
          { name: "required / disabled", type: "boolean", default: "false", description: "显示必填星号，并让嵌套控件变暗、禁用。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "FieldContext 会把标签、提示、禁用与无效状态传给 TextField / TextArea，输入框通过 accessibilityHint 与 aria-invalid 播报错误。",
          "错误文字使用 accessibilityRole=\"alert\" 与 accessibilityLiveRegion=\"polite\"。",
        ],
      },
    ],
  },
  "components/text-field": {
    eyebrow: "移动端 · 表单",
    title: "TextField",
    lead: "单行输入框：令牌边框、聚焦色、标签 / 说明 / 错误外壳与可选前后缀；可独立使用或放进 Field。",
    sections: [
      {
        title: "用法",
        code: `import { TextField } from "@visible-ui/native/text-field";

<TextField
  label="工作区"
  description="仅限小写字母"
  value={name}
  onChangeText={setName}
  required
  autoCapitalize="none"
/>;`,
        filename: "Workspace.tsx",
      },
      {
        title: "Props",
        propsCaption: "TextField 参数",
        props: [
          { name: "label / description / error", type: "ReactNode", description: "外壳文案；嵌套在 Field 中时改用 Field 的值。" },
          { name: "size", type: "\"sm\" | \"md\"", default: "\"md\"", description: "sm 为平台触控目标，md 再加 4；字号来自令牌。" },
          { name: "leading / trailing", type: "ReactNode", description: "输入框内部装饰性前后缀，读屏忽略。" },
          { name: "disabled", type: "boolean", default: "false", description: "设置 editable=false 与 accessibilityState.disabled，并淡化外壳。" },
          { name: "onChangeText / value / placeholder", type: "TextInputProps", description: "其余原生 TextInput 属性原样透传（keyboardType、autoCapitalize、onSubmitEditing 等）。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "可访问名称取自 label；错误或说明作为 accessibilityHint；无效状态设置 aria-invalid。",
          "聚焦时发丝边框切换为 accent.default；错误使用 status.dangerFg。",
          "高度基于平台触控目标，字号来自令牌排印体系。",
        ],
      },
    ],
  },
  "components/text-area": {
    eyebrow: "移动端 · 表单",
    title: "TextArea",
    lead: "多行输入，沿用 TextField 的标签 / 说明 / 错误外壳与校验语义。",
    sections: [
      {
        title: "用法",
        code: `import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="备注"
  description="团队成员可见"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;`,
        filename: "Notes.tsx",
      },
      {
        title: "Props",
        propsCaption: "TextArea 参数",
        props: [
          { name: "label / description / error", type: "ReactNode", description: "独立使用时渲染外壳；位于 Field 中时继承 Field 的配置。" },
          { name: "numberOfLines", type: "number", default: "4", description: "初始可见行数；控件有基于令牌的 96px 最小高度。" },
          { name: "disabled", type: "boolean", default: "false", description: "禁用编辑并播报禁用状态。" },
          { name: "multiline props", type: "TextInputProps", description: "其余多行 TextInput 属性透传。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "textAlignVertical=\"top\" 让 Android 文本顶对齐；label / hint / invalid 接线与 TextField 一致。",
          "错误以 role=\"alert\" 渲染并礼貌播报。",
        ],
      },
    ],
  },
  "components/checkbox": {
    eyebrow: "移动端 · 表单",
    title: "Checkbox",
    lead: "方形复选框，支持未选、选中与不确定态；整行都是可点击区域。",
    sections: [
      {
        title: "用法",
        code: `import { Checkbox } from "@visible-ui/native/checkbox";

<Checkbox
  label="邮件摘要"
  description="每周一发送"
  defaultChecked
  onCheckedChange={setDigest}
/>;`,
        filename: "Digest.tsx",
      },
      {
        title: "Props",
        propsCaption: "Checkbox 参数",
        props: [
          { name: "checked / defaultChecked / onCheckedChange", type: "boolean / boolean / (checked: boolean) => void", description: "受控或非受控状态。" },
          { name: "indeterminate", type: "boolean", default: "false", description: "显示横杠并设置 accessibilityState.checked=\"mixed\"；点击后选中。" },
          { name: "label / description", type: "ReactNode", description: "文本行；label 作为可访问名称。" },
          { name: "disabled", type: "boolean", default: "false", description: "禁止切换并播报禁用状态。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "Pressable 角色为 checkbox，aria-checked 为 true / false / mixed，禁用时带 aria-disabled。",
          "整行最小 44pt（iOS）/ 48dp（Android）；20px 方框仅作视觉，读屏忽略。",
        ],
      },
    ],
  },
  "components/switch": {
    eyebrow: "移动端 · 表单",
    title: "Switch",
    lead: "二元设置开关；整行都是 switch，因此小尺寸原生开关也能满足触控目标。",
    sections: [
      {
        title: "用法",
        code: `import { Switch } from "@visible-ui/native/switch";

<Switch
  label="自动保存"
  description="编辑令牌后立即写入本地草稿。"
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;`,
        filename: "AutoSave.tsx",
      },
      {
        title: "Props",
        propsCaption: "Switch 参数",
        props: [
          { name: "checked / defaultChecked / onCheckedChange", type: "boolean / boolean / (checked: boolean) => void", description: "受控或非受控状态。" },
          { name: "label / description", type: "ReactNode", description: "label 是可访问名称；description 作为 accessibilityHint。" },
          { name: "disabled", type: "boolean", default: "false", description: "禁止切换并淡化整行。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "整行是 role=\"switch\" 的 Pressable；原生 Switch 仅作视觉（accessible=false），避免重复播报。",
          "轨道颜色：border.control / accent.default；滑块：bg.raised / accent.on。",
        ],
      },
    ],
  },
  "components/tabs": {
    eyebrow: "移动端 · 导航与披露",
    title: "Tabs",
    lead: "下划线页签：可横向滚动的页签列表，支持受控 / 非受控状态与页签无障碍语义。",
    sections: [
      {
        title: "用法",
        code: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@visible-ui/native/tabs";

<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList accessibilityLabel="页面分区">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="activity">活动</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>;`,
        filename: "Sections.tsx",
      },
      {
        title: "Props",
        propsCaption: "Tabs 参数",
        props: [
          { name: "value / defaultValue / onValueChange", type: "string / string / (value: string) => void", description: "受控或非受控的当前页签。" },
          { name: "TabsList accessibilityLabel", type: "string", description: "为页签列表命名。" },
          { name: "TabsTrigger value / disabled", type: "string / boolean", description: "页签标识与禁用状态；最小高度为平台触控目标。" },
          { name: "TabsContent value", type: "string", description: "只在与当前页签匹配时渲染。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "TabsList 位于横向 ScrollView 内、角色为 tablist；触发器角色为 tab，带 aria-selected 与 aria-disabled。",
          "选中下划线为 2px accent.default；未选中透明占位，切换时不跳动。",
        ],
      },
    ],
  },
  "components/dialog": {
    eyebrow: "移动端 · 浮层",
    title: "Dialog",
    lead: "基于 React Native Modal 的模态对话框：发丝面板、遮罩关闭、关闭按钮，以及遵循减弱动效的过渡。",
    sections: [
      {
        title: "用法",
        code: `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, DialogClose } from "@visible-ui/native/dialog";
import { Button } from "@visible-ui/native/button";

<Dialog>
  <DialogTrigger>打开对话框</DialogTrigger>
  <DialogContent closeLabel="关闭对话框">
    <DialogHeader>
      <DialogTitle>重命名工作区</DialogTitle>
      <DialogDescription>会立即修改访问地址。</DialogDescription>
    </DialogHeader>
    <DialogBody>…</DialogBody>
    <DialogFooter>
      <DialogClose>取消</DialogClose>
      <Button>保存</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;`,
        filename: "RenameDialog.tsx",
      },
      {
        title: "Props",
        propsCaption: "Dialog 参数",
        props: [
          { name: "Dialog open / defaultOpen / onOpenChange", type: "boolean / boolean / (open: boolean) => void", description: "受控或非受控的显示状态。" },
          { name: "DialogContent closeLabel / showClose", type: "string / boolean", default: "\"Close\" / true", description: "关闭按钮的可本地化名称；页脚操作足够时可隐藏。" },
          { name: "DialogContent animationType", type: "\"none\" | \"fade\" | \"slide\"", default: "\"fade\"", description: "传给 Modal；开启减弱动效时自动改为 \"none\"。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "面板暴露 role=\"dialog\"、aria-modal 与 accessibilityViewIsModal；关闭按钮至少 44pt / 48dp。",
          "Modal 的 onRequestClose 处理 Android 返回键；点击遮罩可关闭。",
          "面板使用 bgRaised + borderDefault，0 圆角、无阴影；DialogHeader 会为关闭按钮留出空间。",
        ],
      },
    ],
  },
  "components/drawer": {
    eyebrow: "移动端 · 浮层",
    title: "Sheet",
    lead: "原生 Sheet 是 Web Drawer 的移动端对应：底部 / 顶部 Sheet 或左右抽屉，基于 React Native Modal、Animated 与 PanResponder。",
    sections: [
      {
        title: "用法",
        code: `import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter, SheetClose } from "@visible-ui/native/sheet";

<Sheet>
  <SheetTrigger>打开筛选</SheetTrigger>
  <SheetContent placement="bottom" insets={{ bottom: 16 }} closeLabel="关闭面板">
    <SheetHeader>
      <SheetTitle>筛选</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <SheetClose>完成</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;`,
        filename: "FiltersSheet.tsx",
      },
      {
        title: "Props",
        propsCaption: "SheetContent 参数",
        props: [
          { name: "placement", type: "\"bottom\" | \"top\" | \"left\" | \"right\"", default: "\"bottom\"", description: "底部 / 顶部 Sheet 或左右抽屉，按方向添加发丝边框。" },
          { name: "insets", type: "{ top?: number; bottom?: number }", default: "0", description: "由宿主传入的安全区，叠加在令牌内边距上。" },
          { name: "keyboardAvoiding", type: "boolean", default: "true", description: "用 KeyboardAvoidingView 包裹（iOS padding，Android height）。" },
          { name: "closeLabel / showClose", type: "string / boolean", default: "\"Close\" / true", description: "关闭按钮名称与可见性。" },
          { name: "animationType", type: "\"none\" | \"fade\" | \"slide\"", default: "\"fade\"", description: "遵循减弱动效；底部 Sheet 还可通过把手下拉关闭。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "底部 Sheet 带 44px 宽拖拽把手；下拉超过 72px 或快速滑动会关闭，否则回弹（减弱动效时不做回弹动画）。",
          "面板带 role=\"dialog\" + aria-modal + accessibilityViewIsModal；点击遮罩与 Android 返回键可关闭。",
          "安全区与键盘避让分别通过 insets / keyboardAvoiding 开启；Sheet 不加阴影、不加圆角。",
        ],
      },
    ],
  },
  "components/toast": {
    eyebrow: "移动端 · 反馈",
    title: "Toast",
    lead: "React Native 全局 Toast 队列：语义色调、自动消失、操作按钮、安全区内边距与 live region 播报。",
    sections: [
      {
        title: "用法",
        code: `import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "草稿已保存",
          tone: "success",
          duration: 3000,
          action: { label: "撤销", onPress: undo },
        })
      }
    >
      保存
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;`,
        filename: "SaveToast.tsx",
      },
      {
        title: "Props",
        propsCaption: "ToastProvider / ToastOptions 参数",
        props: [
          { name: "ToastProvider position", type: "\"top\" | \"bottom\"", default: "\"bottom\"", description: "Toast 队列靠哪一侧边缘。" },
          { name: "ToastProvider insets", type: "{ top?: number; bottom?: number }", description: "安全区，叠加在区域 padding 上。" },
          { name: "ToastProvider maxToasts", type: "number", default: "3", description: "超出数量时隐藏较早的 Toast。" },
          { name: "ToastProvider labels", type: "{ dismiss?: string; region?: string }", description: "可本地化的关闭按钮与区域名称。" },
          { name: "show({ title, description?, tone?, action?, duration? })", type: "ToastOptions | string", description: "加入队列并返回 id；duration 为 0 时保持到手动关闭（默认 4000ms）。" },
          { name: "dismiss(id)", type: "string", description: "立即移除并清理计时器。" },
        ],
      },
      {
        title: "触控与无障碍",
        items: [
          "区域使用 accessibilityLiveRegion=\"polite\"；danger 色调的 Toast 切为 accessibilityRole=\"alert\"。",
          "操作与关闭控件至少 44pt / 48dp；每条 Toast 的可访问名称合并标题与描述。",
          "关闭或卸载时会清理计时器；点击操作会先执行回调再关闭 Toast。",
        ],
      },
    ],
  },
};

export const mobileDocCopy: Record<DocsLocale, Record<string, MobileDocCopy>> = {
  en,
  "zh-CN": zh,
};

export const mobileStatusText: Record<DocsLocale, { title: string; body: string }> = {
  en: {
    title: "Verification status",
    body: "Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.",
  },
  "zh-CN": {
    title: "验证状态",
    body: "令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。",
  },
};
