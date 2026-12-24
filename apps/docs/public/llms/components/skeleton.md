# Skeleton

Loading placeholders with single-block and multi-line text pulses.

## Live demo

Toggle "Loading" to see skeletons swap with real content, along with aria-busy and screen-reader status.

```
<div role="status" aria-busy={loading} aria-live="polite">
  {loading ? (
    <>
      <span className="vis-visually-hidden">Loading token pipeline description</span>
      <Skeleton width={40} height={40} />
      <Skeleton lines={3} />
    </>
  ) : (
    <RealContent />
  )}
</div>
```

## States

- **Single line · 60%**
- **Media block · 160 × 96**
- **Square · 40 × 40**
- **Text · 3 lines**
- **Text · 2 lines (last 40%)**
- **Text · Custom line height 16px**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| width | number \| string | "100%" | CSS width; numbers are treated as px. In lines mode each line defaults to 100%. |
| height | number \| string | block 16px · line 12px | CSS height; numbers are treated as px. Overrides the default line height in lines mode. |
| lines | number | 0 | When greater than 0, renders stacked text lines instead of a single block. |
| lastLineWidth | number \| string | "62%" | Width of the last line when lines > 1, mimicking a natural paragraph ending. |
| className / style / …rest | HTMLAttributes<HTMLSpanElement> | — | Root span styles and remaining attributes are forwarded; the component always outputs aria-hidden="true". |

## Accessibility

### Accessibility

- Skeleton always outputs aria-hidden="true" so screen readers skip purely decorative placeholders.
- The loading area uses role="status" + aria-busy="true" + aria-live="polite", with visually hidden copy inside the skeleton (such as "Loading token pipeline description").
- After loading, remove aria-busy and the skeletons and swap in real content; failed requests should show an error and retry rather than an endless skeleton.
- The pulse animation uses an opacity keyframe (1.6s) without gradients; under prefers-reduced-motion the animation stops and the static block remains legible.
- Match skeleton dimensions closely to the final content layout to reduce jump on load; never fill with fake text or stale data.

## Do / Don't

### Recommended

- Placehold with block sizes and line counts close to the final content (40×40 square, 2–3 lines of text, shorter last line).
- Declare role="status", aria-busy and visually hidden loading copy on the container.
- When loading takes more than a few seconds, add a progress note or cancel entry to avoid endless waiting.

### Avoid

- Don't use gradient sweeps, bouncing or high-contrast flashing; keep a low-contrast, gentle pulse.
- Don't put real or invented data inside skeletons — replace them directly with real content when loaded.
- Don't use large skeletons inside buttons or inputs; Button already has a loading state.

---

[Back to docs index](/llms.txt)
