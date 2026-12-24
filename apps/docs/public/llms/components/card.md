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

---

[Back to docs index](/llms.txt)
