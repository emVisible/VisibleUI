# @visible-ui/native

## 0.7.0-beta.1

### Minor Changes

- 3b2d359: Add the multi-platform foundation:
  
  - `@visible-ui/tokens`: chart semantic tokens (`color.chart.*`: series, grid, axis, label, crosshair, selection, tooltip surface/border) with contrast gate coverage.
  - `@visible-ui/charts`: new package with a platform-neutral core (scales, layout, LTTB downsampling, Scene, a11y summaries), a Web renderer (SVG under budget, Canvas 2D above it) with two API tiers (presets + composable primitives), and a React Native Skia v3 renderer.
  - `@visible-ui/native`: theme provider/hook on `@visible-ui/native/theme`; subpath components for Button, IconButton, Badge, Card, Field, TextField, TextArea, Checkbox, Switch, Tabs, Dialog, Sheet and Toast with native touch targets, accessibility and reduced-motion handling.

### Patch Changes

- Updated dependencies [3b2d359]
  - @visible-ui/tokens@0.7.0-beta.1
