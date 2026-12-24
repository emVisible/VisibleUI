# Accordion

Collapsible panels for FAQs and grouped explanations.

## Live demo

Only one item is open by default; click a question, or focus it and use ↑ ↓ to move and Enter / Space to toggle. The fourth item demonstrates the disabled state.

```
<Accordion defaultValue={["tokens"]}>
  <AccordionItem value="tokens">
    <AccordionHeader>
      <AccordionTrigger>Where do tokens come from?</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      The single source of truth is DTCG JSON; the build script generates CSS / TS / RN / manifest.
    </AccordionPanel>
  </AccordionItem>
</Accordion>
```

## States

- **Collapsed by default**: The trigger has aria-expanded="false" and the panel is not mounted; only the question row renders.
- **Expanded**: Panel height transitions from 0 to --accordion-panel-height (220ms ease-out), and the chevron rotates 180° and turns muted purple.
- **Single / multiple**: Single item open by default; pass multiple with defaultValue={["a", "b"]} to allow several items open at once.
- **Disabled item**: Pass disabled to AccordionItem: the trigger uses native disabled, color drops to fg.disabled, and arrow keys skip it.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Accordion · multiple | boolean | false | Whether multiple items may be open at once; false by default (opening a new item closes the old one). |
| Accordion · defaultValue / value / onValueChange | string[] | — | Uncontrolled or controlled array of open item values (Base UI 1.10 AccordionValue is always an array). |
| Accordion · orientation / disabled / loopFocus / keepMounted | Base UI Root props | vertical / false / true / false | VisibleUI's own roving arrow-key mapping (vertical ↑↓ / horizontal ←→), whole-accordion disabled state, whether focus loops at the ends, and whether collapsed panels stay in the DOM. Base UI 1.10 deprecates loopFocus / orientation under the new APG; this roving behavior is a deliberate VisibleUI enhancement. |
| AccordionItem · value / disabled | string \| number / boolean | — | Unique value of the item, and whether the item is disabled. |
| AccordionHeader · render | ReactElement | — | The header container renders h3 by default; use render={<h2 />} to adjust outline level. |
| AccordionTrigger · icon | ReactNode | — | Overrides the right-side decorative icon (default ChevronDown, 16px, auto-rotates). |
| AccordionPanel · keepMounted | boolean | false | Whether content DOM is kept when collapsed; panel height transitions with --accordion-panel-height. |

## Accessibility & keyboard

### Accessibility

- AccordionHeader renders h3 by default; choose the level based on the page outline (switch to h2 etc. via render) without skipping levels.
- The trigger is a native <button> with aria-expanded and aria-controls; the panel is associated with the trigger via aria-labelledby.
- On top of the default Tab behavior in Base UI 1.10 / the new APG, VisibleUI deliberately adds roving focus between triggers: use ↑ ↓ or ← → according to orientation to move to the adjacent enabled item, and Home / End to jump to the ends; loopFocus=false disables wrapping, and disabled items are skipped automatically.
- Enter / Space toggles the current item; disabled items use native disabled, cannot be activated, and are skipped in arrow-key navigation.
- Panel height transitions use --accordion-panel-height and 220ms ease-out; under prefers-reduced-motion, transitions are disabled and panels open instantly.

### Keyboard

- **`Tab`**: Enter or leave the accordion triggers
- **`↑` + `↓`**: Move to the previous / next enabled item
- **`Home` + `End`**: Jump to the first / last enabled item
- **`Enter` + `Space`**: Expand / collapse the current item

## Do / Don't

### Recommended

- Use for FAQs, supplementary explanations, advanced settings, and other content users can read on demand.
- Write each question as a complete, scannable short question or topic sentence.
- Open only the most relevant item by default, or leave defaultValue empty so users choose.

### Avoid

- Don't collapse critical flows or error messages users must read.
- Don't nest multiple Accordion levels on the same page; use Tabs or a separate page instead.
- Don't use Accordion as a navigation menu; it reveals content, not a list of actions.

---

[Back to docs index](/llms.txt)
