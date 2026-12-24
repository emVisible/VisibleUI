# Typography

Three font stacks with built-in fallbacks: serif for headings, sans for interfaces, mono for code and data.

## Three font stacks

Font families are defined by font.family.* tokens; apps work with the fallback stacks without installing fonts, and improve automatically when the matching fonts are installed.

Serif · display and doc headings`font.family.serif · --vis-font-family-serif`

Make the important things clear.

Docs h1/h2, Card and Dialog headings (500 weight)Noto Serif SC, Songti SC, STSong, serif

Sans · interface and body`font.family.sans · --vis-font-family-sans`

A clearly visible sample of interface body text.

Components, forms, body copy, navigation and buttonsSource Sans 3, PingFang SC, ui-sans-serif, system-ui, sans-serif

Mono · code and data`font.family.mono · --vis-font-family-mono`

const mode = 'visible';

Tokens, code, labels, shortcuts and valuesJetBrains Mono, SF Mono, ui-monospace, Menlo, monospace

## Type scale

Eleven sizes from 11px to 48px: dense interface areas mostly use 13–15px, while headings use 20 / 24 / 32 / 40 / 48px paired with the serif 500 stack.

| Token | Size | Sample |
| --- | --- | --- |
| font.size.xs | 11px | Visible and clear |
| font.size.sm | 12px | Visible and clear |
| font.size.md | 13px | Visible and clear |
| font.size.base | 14px | Visible and clear |
| font.size.lg | 15px | Visible and clear |
| font.size.xl | 17px | Visible and clear |
| font.size.2xl | 20px | Visible and clear |
| font.size.3xl | 24px | Visible and clear |
| font.size.4xl | 32px | Visible and clear |
| font.size.5xl | 40px | Visible and clear |
| font.size.6xl | 48px | Visible and clear |

## Weight, leading and tracking

Weights keep three steps — 400 / 500 / 600 — with headings at 500 by default. Leading runs from tight headings to relaxed body text; tracking is used only to tighten headings and widen small monospace labels.

### Weight

font.weight.regularBody 400

font.weight.mediumHeadings, controls and emphasis 500

font.weight.semiboldAlert titles 600

### Tracking

font.tracking.tight · -0.02emTight tracking for headings

font.tracking.normal · 0emDefault body tracking

font.tracking.wide · 0.1emUppercase and monospace labels

### Leading

leading.tight · 1.2Tight leading for display headings and large figures

leading.snug · 1.3Leading for cards, dialogs and control labels

leading.normal · 1.45Default leading for interface body and supporting text

leading.relaxed · 1.55Relaxed leading for reading paragraphs and longer explanations

## Usage rules

### Recommended

- Use serif 500 with tight tracking for page titles and display lines.
- Body copy and controls mostly use 14px / 13px with 1.5–1.6 leading; headings use 1.1–1.3 leading.
- Always use the mono stack for code, token names, values, labels and shortcuts.

### Avoid

- Set long body paragraphs in serif; readability drops noticeably at small sizes.
- Mix four or more type sizes on one screen, breaking information hierarchy.
- Rely on bold weights above 700 or all caps as the only way to distinguish content.

---

[Back to docs index](/llms.txt)
