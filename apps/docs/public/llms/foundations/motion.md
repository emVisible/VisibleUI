# Motion

140–320ms durations and three easing curves, with respect for reduced-motion preferences.

## Durations

motion.duration.* tokens control transition and animation durations uniformly.

`motion.duration.instant`0ms

Use when state changes need no transition

`motion.duration.fast`140ms

Hover, press, focus ring and color transitions

`motion.duration.base`220ms

Dropdowns, popovers and dialog enter/exit

`motion.duration.slow`320ms

Larger layout expansion or page-level transitions

## Easing

Three cubic-bezier curves cover entry, micro-interactions and round trips. Each curve card plots live from the token value.

`motion.ease.out`cubic-bezier(0.16, 1, 0.3, 1)

Enter, exit and movement; preferred default

`motion.ease.standard`cubic-bezier(0.2, 0.7, 0.2, 1)

Micro-interactions such as color, border and background

`motion.ease.inOut`cubic-bezier(0.65, 0, 0.35, 1)

On-screen back-and-forth, expand and collapse

## Transition demo

Hover or keyboard-focus the cards to feel the three durations. VisibleUI components use the same rhythm across all styles: 140ms for color changes, 220ms for overlays, 320ms for large layout.

motion.duration.fast140msmotion.duration.base220msmotion.duration.slow320ms

Under `prefers-reduced-motion: reduce`, the library shortens transitions to 0.01ms and disables loading spinner animations.

## Usage rules

### Recommended

- Transition only opacity, transform and color to avoid layout jank.
- Overlays use fade-in plus movement of 4px or less, within 220ms; no scaling or bounce.
- Provide fallbacks for reduced-motion preferences and keep loading states readable with aria-busy.

### Avoid

- Don't use bounce, scaling or entrance animations longer than 320ms.
- Don't block actions with motion or make users wait for animations to finish.
- Don't make motion the only carrier of critical information.

---

[Back to docs index](/llms.txt)
