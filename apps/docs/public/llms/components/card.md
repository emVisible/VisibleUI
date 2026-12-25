# Card

Combines title, description, body and actions into a scannable content card.

## Live demo

Switch padding levels; card titles use 17px serif and the action area is right-aligned.

```
<Card>
  <CardHeader>
    <CardTitle as="h2">Token pipeline</CardTitle>
    <CardDescription>One JSON file, four outputs.</CardDescription>
  </CardHeader>
  <CardContent>
    Edit visible.tokens.json and run pnpm build:tokens.
  </CardContent>
  <CardFooter>
    <Button variant="ghost">View diff</Button>
    <Button variant="secondary" iconEnd={<ArrowRight size={14} />}>
      Open docs
    </Button>
  </CardFooter>
</Card>
```

## States and specs

- **md · Default padding**
- **sm · Compact**
- **Content only**
- **Embedded fields and actions**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Card · padding | "none" \| "sm" \| "md" \| "lg" | "md" | Padding: 0 / 12 / 20 / 32px. |
| CardTitle · as | "h2" \| "h3" \| "h4" \| "div" | "h3" | Heading element or component; choose the right level for the page outline. |
| CardHeader / CardContent / CardFooter | HTMLAttributes<HTMLDivElement> | — | Structural spacing containers; Header stacks title and description vertically, Footer right-aligns actions. |
| CardDescription | HTMLAttributes<HTMLParagraphElement> | — | Supporting text under the title using fg.secondary. |
| …rest | HTMLAttributes<HTMLDivElement> | — | Remaining attributes are forwarded to the Card root div. |

## Accessibility

### Accessibility

- Titles render a real heading element through CardTitle's as prop (default h3); docs pages should choose a level matching their outline.
- The card itself is not a click target and sets no tabIndex or role; keep interaction on inner buttons or links to avoid nested interaction.
- Titles use a serif stack at weight 500 with tightened tracking to set clear hierarchy while maintaining ≥ 4.5:1 text contrast.
- The border.subtle border and bg.surface surface create a quiet yet legible boundary on the canvas.
- Code inside cards uses a monospace font on bg.subtle and never relies on color alone to convey meaning.

## Do / Don't

### Recommended

- Use CardTitle to summarize the card topic and CardDescription to answer "what is this / why it matters".
- Limit the action area to two actions: secondary on the left, primary on the right.
- Keep padding consistent across cards on the same page.

### Avoid

- Don't make the whole card clickable and place buttons inside — that creates nested interaction and focus confusion.
- Don't nest cards too deeply; prefer separators or spacing when grouping content.
- Don't use a card to hold an entire page; express page structure with layouts and Section.

## Mobile (React Native)

Flat surface with a hairline border and zero radius. Compose header, title, description, body and footer.

## Usage

**Brief.tsx**

```
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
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
</Card>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| padding | "none" \| "sm" \| "md" \| "lg" | "md" | Maps to spacing tokens 0 / 12 / 16 / 24. |
| CardTitle heading / level | boolean / 2 \| 3 \| 4 | true / 3 | Sets accessibilityRole="header" by default. |

## Touch and accessibility

- Cards are non-interactive containers; don't attach onPress to the card itself — use a Button or Link inside for a ≥44pt target.
- Elevation uses surface step + hairline border; no shadows, no radius.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
