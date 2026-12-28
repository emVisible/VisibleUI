# Quick start

From environment setup and installation to the first component, modes, on-demand imports, copy overrides and the React Native theme.

## Requirements

React 19 and React DOM 19 are peerDependencies supplied by your app. Node.js ≥ 22 and pnpm 11 are needed only for repository tooling.

### React 19

react and react-dom ≥ 19 are peerDependencies supplied by the app; behavior primitives come from @base-ui/react.

### Any package manager

npm, pnpm, yarn or bun work for consumers; the repository pins pnpm 11.7.0 for tooling.

### Styles

No Tailwind, PostCSS or runtime CSS-in-JS; import the two CSS files once at your app entry.

### Node.js ≥ 22

Only required for repository tooling and tests, not for installing or using the packages.

## Install

Install tokens and React components with the command below; React 19 is supplied by the app. Registry publication of 0.7.0-beta.1 is pending, so until then use the packed tarballs (pnpm pack in packages/*) with npm overrides. The separate @visible-ui/native package is a Preview for the React Native theme and components.

**Terminal**

```
pnpm add @visible-ui/tokens @visible-ui/react
```

Version 0.7.0-beta.1 (MIT). Until npm serves this version, pnpm pack produces installable tarballs; contributor commands live in CONTRIBUTING.md.

## Import styles

Explicitly import token CSS and component CSS at the app entry; component styles live in @layer vis-tokens, vis-base, vis-components, vis-utils, and overrides should prefer component-level --vis-<component>-* variables.

**src/main.tsx**

```
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
```

## First component

Use it in any React 19 component; set data-mode on <html> or a subtree root to switch Light / Dark, defaulting to Light when unset.

**src/Settings.tsx**

```
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { Button, TextField } from "@visible-ui/react";

export function Settings() {
  return (
    <div data-mode="dark">
      <TextField label="Workspace name" placeholder="Ametrine" />
      <Button>Save changes</Button>
    </div>
  );
}
```

## Themes and modes

Light and Dark share the same semantic tokens; Portal overlays automatically inherit the nearest ancestor's data-mode. Toggle the mode switch in the top-right to update the whole site and all overlays instantly.

Lightcanvas #F7F6F4 · accent #696179

Interface heading sampleSans body text and control labels.

Primary actionaccent.soft selected state

Darkcanvas #0E0E0D · accent #A99FC0

Interface heading sampleSans body text and control labels.

Primary actionaccent.soft selected state

## On-demand imports and RSC

All components expose standalone subpath entries; modules keep a "use client" boundary and can be imported directly in Server Components; styles always need just one component CSS file.

**src/features/settings.tsx**

```
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";
import { ToastProvider, useToast } from "@visible-ui/react/toast";
```

**app/page.tsx**

```
// app/layout.tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";

// app/page.tsx (Server Component)
import { Button } from "@visible-ui/react/button";

export default function Page() {
  return <Button variant="primary">Save changes</Button>;
}
```

## Copy overrides

Built-in component copy defaults to English; override it centrally with VisibleUIProvider messages, while per-component props still take precedence. See the Contracts page for all keys.

**src/AppProviders.tsx**

```
import { VisibleUIProvider } from "@visible-ui/react/provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <VisibleUIProvider
      messages={{
        dialogClose: "Close dialog",
        comboboxToggle: "Toggle options",
        codeCopy: "Copy",
        codeCopied: "Copied",
        toastDismiss: "Dismiss notification",
      }}
    >
      {children}
    </VisibleUIProvider>
  );
}
```

## React Native theme

@visible-ui/native is a Preview package generated from the same DTCG source (theme provider + 14 subpath components); it is not at Web parity.

**theme.ts**

```
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // same semantic tokens as Web
theme.colors.bgRaised;        // raised surface (flat, use with 1px border)
theme.spacing[4];             // 16 (number)
theme.radius.md;              // 0 (number)
theme.typography.family.sans; // string[] fallback stack
theme.motion.duration.base;   // 220 (ms)
```

## Package layout

Five publishable packages (tokens, icons, react, native, charts) + one private docs site, managed by pnpm workspace with a fixed version group in Changesets.

### `@visible-ui/tokens`

DTCG token source that generates CSS variables, TS, the RN theme and a manifest.

### `@visible-ui/icons`

Lucide-based 24px icon set and the VisibleMark logo; inlined, using currentColor and decorative by default.

### `@visible-ui/react`

38 React 19 components: Base UI behavior primitives + custom square-corner styling; includes the Field foundation, Combobox, NumberField, Toast, Drawer, DataTable, NavList, ScrollArea and CodeBlock.

### `@visible-ui/native`

React Native theme generated from the same token source, with no second color table.

## Read next

[Component indexBrowse all components and their responsibility summaries by domain.](/start/components)[ContractsWhite-box slots, CSS layers and component variables, copy overrides, on-demand imports and RSC boundaries.](/foundations/contracts)[ThemingTheme Contract v1: brand overrides, compact density, soft shape and opt-in shadow on top of Visible defaults.](/foundations/theming)

## Mobile (React Native)

Install @visible-ui/native alongside the token package, wrap with an optional theme provider and import components from their subpaths.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

## Requirements

- React 19 and React Native ≥ 0.79 (New Architecture assumed for charts; static primitives use plain RN views).
- Expo SDK 58 / RN 0.88 is the verified candidate pair in this repository; Expo Go supports the static primitives only.
- Charts need react-native-skia@^3 and a Development Build; Android also needs minSdk 26 + Vulkan 1.1.

## Install

Static primitives have no animation or Skia dependency. Add Skia only when you import @visible-ui/charts/native.

**terminal**

```
pnpm add @visible-ui/tokens @visible-ui/native
# charts (Development Build)
pnpm add @visible-ui/charts react-native-skia@^3
```

## Follow the system theme

No provider is required: components follow useColorScheme(). Wrap in NativeThemeProvider to force light or dark per surface.

**App.tsx**

```
import { NativeThemeProvider } from "@visible-ui/native/theme";

export function Root() {
  return (
    <NativeThemeProvider mode="system">
      <App />
    </NativeThemeProvider>
  );
}
```

## First component

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

export function SaveBar({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <Button variant="primary" loading={saving} onPress={onSave}>
      Save changes
    </Button>
  );
}
```

## Subpath imports

**imports**

```
import { useNativeTheme } from "@visible-ui/native/theme";
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";
import { Sheet, SheetContent } from "@visible-ui/native/sheet";
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Chart, ChartPlot, LineMark } from "@visible-ui/charts/native";
```

## Charts and Skia v3

Charts share the same core Scene engine as Web but render with Skia v3 Graphite. Expo Go does not include Skia v3 — use a Development Build.

**Traffic.tsx**

```
import { LineChart } from "@visible-ui/charts/native";

const traffic = [{ month: "Jan", desktop: 120, mobile: 64 }];

<LineChart
  data={traffic}
  xKey="month"
  series={[{ key: "desktop", label: "Desktop" }]}
  height={240}
/>;
```

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
