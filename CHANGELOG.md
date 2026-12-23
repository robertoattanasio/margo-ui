# margo-ui

## 11.0.1

### Patch Changes

- 8e5b5f2: `ButtonSquare`: a square button for an icon alone, with a ripple, `1.75rem` by default and as large as its `size`.

  `Ripple` starts from `--margo-ripple-opacity`, `0.5` unless set: ButtonSquare sets it to `0.8`.

## 11.0.0

### Major Changes

- 03c266c: The components are built on [Base UI](https://base-ui.com) (`@base-ui/react`) instead of rib-ui: the behavior, the keyboard and the accessibility come from there. The markup, the state attributes and some props change: see [Migration from 10.x](./docs/migration.md).

  - `clickable` is gone. `busy` is new, on every interactive component: the same look, the same place in the tab order, no press and no change.
  - Every component that holds state takes the props of its Base UI root, controlled or not: `open`, `defaultOpen` and `onOpenChange` on Layer, Popover, Menu, Tooltip, Select and Collapsible; `value`, `defaultValue` and `onValueChange` on Select, Slider, Radio and Accordion; `checked`, `defaultChecked` and `onCheckedChange` on Checkbox and Toggle; `pressed`, `defaultPressed` and `onPressedChange` on the items of ButtonGroup.
  - New components: Accordion, Collapsible, Menu and Radio.
  - Layer, Popover, Menu and Tooltip expose `createHandle`, for a trigger written outside the component.
  - Hover, keyboard focus, active and disabled look the same on every interactive component.
  - Every stylesheet opens with `@layer base, components.core, components.margo;`: the order of the imports never changes the result.
  - Every component and every part can be written in a Server Component.

- 2af704c: Every component built on Base UI now has Base UI's anatomy, one part for one, and each part takes every prop of its Base UI part: `render`, `className` and `style` as a function of the state, and the rest. margo-ui dresses the parts and takes nothing away.

  - The combined `Content` parts are gone. Popover, Menu, Tooltip and Select are written with `Portal`, `Positioner` and `Popup`; Layer with `Portal`, `Backdrop` and `Viewport`. `placement` is Base UI's `side`, on the positioner, and the portal takes `container`.
  - `Select.Control` is `Select.Trigger`, and an option is a `Select.Item` with a `Select.ItemText`, in a `Select.List`. Select takes `multiple`, and `onValueChange` gets `null` when the value is cleared.
  - `Collapsible.Content` and `Accordion.Content` are `Collapsible.Panel` and `Accordion.Panel`. `Accordion.Header` goes around each `Accordion.Trigger`.
  - Triggers take `render` again: `Popover.Trigger render={<ButtonMicro />}`, with `nativeButton={false}` for an element that is not a `<button>`.
  - Checkbox, Radio and Toggle: the root is the box itself, and the mark is a part, `Checkbox.Indicator`, `Radio.Indicator`, `Toggle.Thumb`. The classes `margo-checkbox-mark`, `margo-radio-mark` and `margo-toggle-track` are gone.
  - Slider and ProgressBar have their parts (`Slider.Control`, `Slider.Track`, `Slider.Indicator`, `Slider.Thumb`, `ProgressBar.Indicator`), drawn for you unless you write them: a Slider can be a range.
  - ButtonGroup takes `orientation`, and `ButtonGroup.Item` every prop of Base UI's `Toggle`.
  - Classes renamed: `margo-tooltip-positioner` and `margo-tooltip` for the tooltip, `margo-select-list` and `margo-select-item-text` for the select, `margo-collapsible-panel` and `margo-accordion-panel` for the panels.
  - `ButtonMenu` is new: the row of a menu, with `ButtonMenu.Icon` and `ButtonMenu.Label`. The items of Menu and Select have its look, and the chosen option of a Select has `primary` text. Stylesheet: `margo-ui/button-menu.css`. The items of a Menu, but `Menu.LinkItem`, and `Select.Item` take `busy`.
  - `Accordion.Trigger` has no ripple.
  - A tooltip opens after Base UI's own delay, 600ms, where it was 400ms: `Tooltip.Provider` and `delay` on the trigger change it.
  - `Popover.Title` and `Layer.Title` render a `div`, not a heading: `render` changes it.
  - The list of a Select is as wide as its trigger, and a long option ends with an ellipsis.
  - A read-only Radio keeps the pointer, like Checkbox and Toggle.

### Patch Changes

- 32c9a5e: Fixes and refinements before 11 leaves the prerelease.

  - A disabled or busy component no longer shows its hover or its pressed look. It happened through a `<label>`, which hands its hover and its press to the control it points at: the label of a disabled Checkbox lit its border.
  - A spaced `Label` keeps its space as padding, where it was a margin: the pointer goes from the label to its field without leaving them, and the border of an Input or a TextArea stays lit on the way.
  - The box of an Input and of a TextArea shows its hover while the pointer is on their label.
  - The docs are checked against the code again, and name Base UI where it matters: the `Built on` column of the parts is gone.

## 11.0.0-next.1

### Major Changes

- 2af704c: Every component built on Base UI now has Base UI's anatomy, one part for one, and each part takes every prop of its Base UI part: `render`, `className` and `style` as a function of the state, and the rest. margo-ui dresses the parts and takes nothing away.

  - The combined `Content` parts are gone. Popover, Menu, Tooltip and Select are written with `Portal`, `Positioner` and `Popup`; Layer with `Portal`, `Backdrop` and `Viewport`. `placement` is Base UI's `side`, on the positioner, and the portal takes `container`.
  - `Select.Control` is `Select.Trigger`, and an option is a `Select.Item` with a `Select.ItemText`, in a `Select.List`. Select takes `multiple`, and `onValueChange` gets `null` when the value is cleared.
  - `Collapsible.Content` and `Accordion.Content` are `Collapsible.Panel` and `Accordion.Panel`. `Accordion.Header` goes around each `Accordion.Trigger`.
  - Triggers take `render` again: `Popover.Trigger render={<ButtonMicro />}`, with `nativeButton={false}` for an element that is not a `<button>`.
  - Checkbox, Radio and Toggle: the root is the box itself, and the mark is a part, `Checkbox.Indicator`, `Radio.Indicator`, `Toggle.Thumb`. The classes `margo-checkbox-mark`, `margo-radio-mark` and `margo-toggle-track` are gone.
  - Slider and ProgressBar have their parts (`Slider.Control`, `Slider.Track`, `Slider.Indicator`, `Slider.Thumb`, `ProgressBar.Indicator`), drawn for you unless you write them: a Slider can be a range.
  - ButtonGroup takes `orientation`, and `ButtonGroup.Item` every prop of Base UI's `Toggle`.
  - Classes renamed: `margo-tooltip-positioner` and `margo-tooltip` for the tooltip, `margo-select-list` and `margo-select-item-text` for the select, `margo-collapsible-panel` and `margo-accordion-panel` for the panels.
  - `ButtonMenu` is new: the row of a menu, with `ButtonMenu.Icon` and `ButtonMenu.Label`. The items of Menu and Select have its look, and the chosen option of a Select has `primary` text. Stylesheet: `margo-ui/button-menu.css`. The items of a Menu, but `Menu.LinkItem`, and `Select.Item` take `busy`.
  - `Accordion.Trigger` has no ripple.
  - A tooltip opens after Base UI's own delay, 600ms, where it was 400ms: `Tooltip.Provider` and `delay` on the trigger change it.
  - `Popover.Title` and `Layer.Title` render a `div`, not a heading: `render` changes it.
  - The list of a Select is as wide as its trigger, and a long option ends with an ellipsis.
  - A read-only Radio keeps the pointer, like Checkbox and Toggle.

## 11.0.0-next.0

### Major Changes

- 03c266c: The components are built on [Base UI](https://base-ui.com) (`@base-ui/react`) instead of rib-ui: the behavior, the keyboard and the accessibility come from there. The markup, the state attributes and some props change: see [Migration from 10.x](./docs/migration.md).

  - `clickable` is gone. `busy` is new, on every interactive component: the same look, the same place in the tab order, no press and no change.
  - Every component that holds state takes the props of its Base UI root, controlled or not: `open`, `defaultOpen` and `onOpenChange` on Layer, Popover, Menu, Tooltip, Select and Collapsible; `value`, `defaultValue` and `onValueChange` on Select, Slider, Radio and Accordion; `checked`, `defaultChecked` and `onCheckedChange` on Checkbox and Toggle; `pressed`, `defaultPressed` and `onPressedChange` on the items of ButtonGroup.
  - New components: Accordion, Collapsible, Menu and Radio.
  - Layer, Popover, Menu and Tooltip expose `createHandle`, for a trigger written outside the component.
  - Hover, keyboard focus, active and disabled look the same on every interactive component.
  - Every stylesheet opens with `@layer base, components.core, components.margo;`: the order of the imports never changes the result.
  - Every component and every part can be written in a Server Component.

## 10.0.2

### Patch Changes

- 752a02b: Docs: the rules for agents move to `AGENTS.md`, and the README links the contributing guide.
- 85f31b6: Parts take the props of their rib-ui part and spread them on the element, as the roots do: `Button.Icon`, `Button.Label`, `Item.Icon`, `Input.Icon` and `Select.Icon` take `render`, `clickable` and every prop of their span; `Item.Label`, `ButtonIndex.Marker` and `ButtonIndex.Label` take `render` and every prop of their span. An `aria-label`, a `style`, a `title` or a `data-*` attribute written on a part now reaches the element.

  The Parts section of every doc has the same shape: the table of the parts with a `Built on` column, then a table of props for each part or group of parts.

- b1783c0: Select: the text starts at the same place as in Input. `base.css` no longer gives `select` a `text-indent` of 1px, left over from an old reset.
- 78c7a02: The text-box trim is applied: `Button.Label`, `Item.Label`, the items of `ButtonGroup`, `Chip`, `ButtonIndex.Label` and `Tooltip.Content` are block boxes with `text-box: trim-both cap alphabetic`, so their text sits in the vertical center, lowercase or uppercase. A flex box ignored the trim.

  Button and Chip never grow wider than their container: the label ends with an ellipsis. `Button.Label`, `Item.Label` and `Chip` clip with `overflow-x: clip`, so ascenders and descenders are no longer cut.

  Chip has a `0.25rem` vertical padding, Tooltip a `0.25rem 0.5rem` padding. The items of ButtonGroup no longer scale down when pressed.

  `base.css` removes the margin of `blockquote` and `p`, lets form controls inherit font, letter spacing and color, and resets the margin, padding, border and background of `button`.

## 10.0.1

### Patch Changes

- df0b401: Shared tooling: the scripts, the Prettier and ESLint configs and the release workflow now come from `@robertoattanasio/tools`.

## 10.0.0

### Major Changes

- 5a3276d: Built on rib-ui 0.4.0. Breaking: rib-ui's data attributes are renamed, and a `Layer` closes after waiting only for what is marked.

  - If your CSS reads rib-ui's attributes on a Margo UI component, rename them: `data-open` is `data-layer-open` on a Layer and `data-popover-open` on a Popover, `data-placement` is `data-popover-placement` or `data-tooltip-placement`, `data-align` is `data-popover-align`, `data-control` is `data-input-control`, `data-select-control`, `data-text-area-control`, `data-checkbox-control` or `data-toggle-control`, `data-indeterminate` is `data-progress-indeterminate`, `data-label` and `data-icon` carry the name of their component (`data-button-label`, `data-input-icon`), `data-item` is `data-button-group-item`. `data-clickable` and every `data-margo-*` keep their names.
  - `Layer` no longer waits for every animation inside it before closing, so a ripple or an endless animation no longer holds it open. It waits for its own animations, its backdrop, and the elements marked `data-layer-exit`. `Dialog` and `Sheet` carry the mark, so they fade and slide out as before; write `data-layer-exit` on an element of yours to hold the close for its animation.
  - `Layer`, `Sheet`: the way in is a plain transition from the closed look. The `@starting-style` rules are gone: remove yours if you wrote any on top.
  - `Layer`: closed, the dialog is no longer drawn (`display: none`), and a `ref`, an `onClick` or an `onCancel` you pass no longer replaces the layer's own. `Popover`: the same for `ref`.
  - `Select`: the select fills the whole box and the icon sits inside it, as in rib-ui, so a click on the arrow or on the edge of the box opens the list. The look is the same. If you styled `.margo-select` as a flex row, or relied on its `padding-inline`, the padding is now on `.margo-select-control`.
  - `Popover.Trigger` takes `render`: the element you pass becomes the trigger. It was accepted and dropped.
  - `Item`: disabled and rendered as a link, it is dimmed like the button.
  - `Button`, `Item`, `ButtonIndex`: rendered as a link, they have no underline (`text-decoration-line: none`), so a link looks the same as the button without a reset in the project.
  - `ButtonIndex`, `ButtonMicro`: the browser's own button background, border and padding are removed, so they are plain text without a reset in the project.
  - `Sheet`: outside a `Layer` it is drawn in place. It was moved off screen whatever its parent.
  - `ButtonMicro`: disabled, it is dimmed to 40% like the other buttons. It had no disabled look.
  - `Popover.Trigger` passes `type` and `disabled` on to the button: `type="submit"` submits, and `disabled` is the native attribute.
  - `Checkbox`, `Toggle`: focused from the keyboard and hovered, the border stays primary, as in `Button` and `Item`.
  - `clickable`, from rib-ui, acts on the element it is written on: on a field write it on the control (`Input.Control`, `Select.Control`), not on the box.
  - The source files are reorganised: `index.ts` at the package root, `src` flat, one file per role (`button.tsx`, `button.client.tsx`, `button.type.ts`, `button.css`). `margo-ui`, `margo-ui/css` and `margo-ui/<name>.css` are imported as before.

## 9.1.2

### Patch Changes

- 61f2530: The docs ship in the package and can be imported: `margo-ui/README.md`, `margo-ui/docs/*`, `margo-ui/package.json`. The pages of the components and decorators moved out of `docs/components/` and `docs/decorators/` into `docs/`, one file each: `docs/button.md`. Every table of props says whether the prop is required and what it defaults to, and every page was checked against the code: the look of each state, the data attributes, the custom properties and the stylesheets each one imports. The docs moved to [dev.robertoattanasio.com/en/margo-ui](https://dev.robertoattanasio.com/en/margo-ui).

## 9.1.1

### Patch Changes

- c87ffce: `ButtonIndex` follows the colors of `ButtonMicro`: the text turns `on-main` on hover and focus, not `primary`, and changes color without a transition. Only the line still animates.

## 9.1.0

### Minor Changes

- 377d589: New `ButtonIndex`: a text link for lists, with a short line that stretches on hover and focus. Its parts, `ButtonIndex.Marker` and `ButtonIndex.Label`, set the side of the line by their order. Stylesheet `margo-ui/button-index.css`.

  `Ripple` renders its ripple with `r.show` from react-renderable 2: the dependency moves from `^1.0.4` to `^2.0.0`, so a consumer on react-renderable 2 no longer gets a second copy.

## 9.0.0

### Major Changes

- b316744: - One stylesheet per component and per decorator, as rib-ui: `margo-ui/<name>.css`. `margo-ui/css` now holds only the tokens and the base styles: import it, then the stylesheet of every component you use.
  - Rules move to `@layer components.margo`, after rib-ui's `components.rib`: the order of the imports never matters. Your rules still win, unlayered, in `components` or in `utilities`.
  - Built on rib-ui 0.3.0. Toggle and Checkbox use all their rib-ui parts: the root is now a `<label>`, so don't wrap them in another one. `--margo-toggle-travel` is gone: rib-ui computes the travel. `Popover.Trigger` is rib-ui's, dressed as a Button; `Item.Label` is rib-ui's `Button.Label`.
  - Tokens renamed: `--margo-color-low` is `--margo-color-surface`, `--margo-color-low-alpha` is `--margo-color-surface-alpha`, `--margo-color-medium` is `--margo-color-muted`.
  - Removed: `BackgroundGlow`, `MaskGradientX`, `MaskGradientY`. A `mask-image` on the element does what the two masks did.

## 8.0.0

### Major Changes

- b8dbc28: margo-ui 8 is built on [rib-ui](https://www.npmjs.com/package/rib-ui): the behaviour, the accessibility and the `render` prop come from there, margo-ui adds the look. The UI is the same; the API follows rib-ui's.

  ### Changed
  - `render` replaces `as` on every component: `render={<a href="/docs" />}` instead of `as="a" href="/docs"`. Props, `className`, `style`, handlers and refs are merged on the element you give. Types lose their generics: `ButtonProps`, not `ButtonProps<"a">`.
  - `disabled` is native everywhere: the attribute on a native element, `aria-disabled` and `tabindex="-1"` on a `div` or a link rendered as a button. Style it with `:disabled` and `[aria-disabled="true"]`; `data-margo-disabled` is gone.
  - `clickable={false}` no longer sets `inert`: rib-ui makes the element non-interactive and takes it out of the tab order, with no visual change. It goes on the interactive part: `Input.Control`, `Select.Control`, `TextArea.Control`, not on the box.
  - `Checkbox`, `Toggle` and `Slider` are rib-ui's controls with margo-ui's classes. `Slider` reads `--rib-slider-value` instead of `--margo-slider-value`, and its track is thinner (`0.25rem`).
  - `Input` and `TextArea`: the native control is `Input.Control` and `TextArea.Control` (were `Input.Text`, `TextArea.Text`), classes `margo-input-control` and `margo-text-area-control`. `TextArea.Control` keeps a fixed height from `rows`.
  - `Select` is a compound: `Select` is the box, `Select.Control` the native `<select>` with your `<option>`s as children, `Select.Icon` the arrow. `options`, `itemExtractor`, `valueExtractor`, `placeholder` and `canBeEmpty` are gone: a placeholder is a first `<option value="" disabled hidden>`.
  - `ButtonGroup.Item` takes `pressed` instead of `active`, read from `[aria-pressed="true"]`. Its content is `Button.Icon` and `Button.Label`.
  - `Tooltip` is a compound: `Tooltip` wraps the trigger, `Tooltip.Content` is the bubble, with `placement` (`"top"` by default) and the `id` for the trigger's `aria-describedby`. `content`, `label` and `id` on the root are gone. It shows on hover after 400ms and on keyboard focus at once, not on a click.
  - `Popover.Body` is `Popover.Content`, and `Popover.Trigger` is a `Button` with `expanded`, which sets `aria-expanded`. The open state is `data-open`, the placement `data-placement` and `data-align`, from rib-ui. `visibility` and dismissal are rib-ui's.
  - `Layer` keys its styles on `data-open`: rib-ui removes it first, animates the layer out while it is still modal, then closes the dialog. The backdrop fades out in every browser, and `showModal()` moves the focus inside. Children of a Layer, and the Sheet, must key their open state on `.margo-layer[data-open]`, not on `[open]`.
  - `ProgressBar` is rib-ui's `Progress`: `mode` is gone, leave `value` out for an indeterminate bar; `max` is new; the fill is `Progress.Indicator`, class `margo-progress-bar-indicator`, reading `--rib-progress-value`.
  - Icons and labels sit in the JSX order, with the root's `gap` between them and the root's padding around them: `Input`, `Select` and `Item` lose their slot rules (`data-margo-input-slot`, `data-margo-item-slot`) and the padding on the icon. An icon that needs an optical nudge gets a `translate` of its own.
  - `Item` and `ButtonMicro` are rib-ui `Button`s with margo-ui's classes; `Item.Icon` is `Button.Icon`.
  - Every component's CSS imports the rib-ui CSS it builds on, so `margo-ui/css` stays the one stylesheet to import.
  - `react-icons` is no longer a dependency: the arrows of `Select.Icon` and `Item.Icon` are rib-ui's `Chevron`, and `Input.Icon` has no default icon any more, give it its `children`.

  ### Removed
  - `Button.IconLabel` and `open` on `Button`: compose `Button.Icon` and `Button.Label`.
  - `PointerHolder`.
  - `as` on every component, `Input.Text`, `TextArea.Text`, `Popover.Body`, the `Select` data props, `ProgressBar`'s `mode`, `ButtonGroup.Item`'s `active`, `Tooltip`'s `content`, `label` and `id`, `data-margo-disabled`, `data-margo-open`, `data-margo-placement`, `data-margo-align`, `data-margo-filled`, `data-margo-mode`.
  - `react-renderable`'s `Tag` is no longer used; the package stays a dependency only for `Guard` in `Ripple`.

## 7.2.0

### Minor Changes

- Add `ButtonGroup`, a row of joined buttons with one of them the current one, for tabs, segmented controls and toolbars. Each `ButtonGroup.Item` takes the props of `Button` that make sense in a group (`as`, `active`, `disabled`, `clickable`, `onClick`) and its content as `children`:

  ```tsx
  <ButtonGroup aria-label="View">
    <ButtonGroup.Item active={view === "preview"} onClick={() => setView("preview")}>
      preview
    </ButtonGroup.Item>
    <ButtonGroup.Item active={view === "code"} onClick={() => setView("code")}>
      code
    </ButtonGroup.Item>
  </ButtonGroup>
  ```

  - The root has `role="group"`; an active item on a `<button>` also sets `aria-pressed`.
  - Every item is as wide as the widest one, and the group never grows wider than its container: items shrink and their content ends with an ellipsis.
  - Borders overlap and follow `Button`: primary when active or focused, `on-main` on hover.
  - States are exposed as `data-margo-active` and `data-margo-disabled`. Classes: `margo-button-group`, `margo-button-group-item`.
  - Types: `ButtonGroupProps`, `ButtonGroupItemProps`, `ButtonGroupItemOwnProps`.

- The light theme has more contrast. `--margo-color-main` is `#e6e6e6` (was `#eceaea`), `--margo-color-medium` is `#707070` (was `#787878`), `--margo-color-border` is `#c9c9c9` (was `#cecece`), and `--margo-color-low` and `--margo-color-low-alpha` mix 5.5% of `on-main` instead of 3.5%. The dark theme is unchanged. Redeclare them on `:root` to keep the old values.

### Patch Changes

- `Button.IconLabel` remounts when `reverse` changes: the icon and the label swap at once, without a transition.
- A disabled `Checkbox` or `Toggle` no longer scales down when pressed.
- A checked `Toggle` paints its knob `--margo-color-primary`, like its border.

## 7.1.0

### Minor Changes

- Margo border changed, main color refactor, shadows refactor and cleanup

## 7.0.0

### Major Changes

- 584ab3f: The kit is now styled in plain CSS and no longer needs Tailwind. Every component has its own stylesheet, imported by `margo-ui/css`, with each rule wrapped in `:where()` inside the `components` cascade layer. Any class you pass wins over it, without merging.

  - **Your classes win in every state.** A class without a variant now also applies on hover, focus and active: `bg-primary` on an active `Chip` stays primary on hover. Use a variant, like `hover:bg-primary`, to change a single state.
  - **Component classes and state attributes.** Components render `margo-<name>` classes (`margo-chip`, `margo-button-label`) and their states as `data-margo-*` attributes (`data-margo-active`, `data-margo-disabled`, `data-margo-open`). Target them from your stylesheet to restyle a component everywhere.
  - **Tokens are colours, border and radius only.** `--margo-color-*`, `--margo-border`, `--margo-radius` and the derived `--margo-radius-sm`, `--margo-radius-xs`, `--margo-radius-mc`. The font, size, weight, line-height, shadow, motion and z-index tokens are gone: those values live in each component's CSS.
  - **No Tailwind integration.** The `@theme` mapping, the breakpoints, the `dark:` variant and the `margo-text-box-trim` utility are removed. Declare what your project needs in its own Tailwind theme.
  - **`cn` is removed.** Components no longer merge classes. Use your own `clsx` + `tailwind-merge` helper in your code.
  - **Theme switching is removed.** `useMargoTheme`, `margoTheme` and `MetaColorScheme` are gone. Put the `dark` class on an ancestor yourself; the colour tokens still follow it.
  - **Fonts are removed.** `margo-ui/fonts/*` is gone: components inherit the font of the page.
  - **The light theme has its own primary.** `--margo-color-primary` is `#9c0ea3` and `--margo-color-primary-darken` is `#7d0b82` in light; the dark theme keeps the greens. Redeclare them on `:root` to keep the old colour.
  - **`Ripple`'s `rippleClassName` has no default.** The circle is primary darken through CSS; pass a class to change it.

- 87d8e6e: The grid is no longer part of the kit. `margo-ui/css` no longer brings in the `margo-grid` utilities (`margo-grid`, `margo-grid-sub`, `margo-grid-sub-rows-*`, `margo-grid-flat`, `margo-container`, `margo-col-*`, `margo-row-*`, `margo-gutter-*`, `margo-padding-*`, `margo-pl-bleed` / `pr` / `px`), the `--margo-grid-*` tokens are gone, and `cn` no longer knows the grid classes.

  The grid now lives in its own package, [outgrid](https://www.npmjs.com/package/outgrid), in plain CSS with an optional Tailwind entry. Placement uses Tailwind's own classes, so `margo-col-span-6` becomes `col-span-6` and `margo-grid-sub` becomes `grid grid-cols-subgrid`. Note that `col-end-*` is the line after the column: `margo-col-end-5` becomes `col-end-6`.

## 6.2.0

### Minor Changes

- Callout has a base shadow, `--margo-shadow-callout`, exposed to Tailwind as `shadow-callout`. It starts from the values of `--margo-shadow-item`.
- 37a4593: Components no longer import their own CSS: every stylesheet is reached from `margo-ui/css`, and the JavaScript ships compiled to `dist`. `@source` now scans the package's own build instead of the folder above it, so Tailwind no longer reads the whole of `node_modules`. Projects that import `margo-ui/css` need no change.

### Patch Changes

- Item presses down less when clicked: `active:scale-[0.99]` instead of `active:scale-[0.98]`.
- 37a4593: Mark the components that use hooks or handle events as client components with `"use client"`: Button, Checkbox, Item, Layer, Popover, Slider, Tooltip, BackgroundGlow, BorderGlow, PointerHolder and Ripple. Every component, compound parts such as `Button.Label` included, can now be rendered from a Server Component.

## 6.1.1

### Patch Changes

- Item height className refactor, now change from min-h to h-10

## 6.1.0

### Minor Changes

- c258c34: Add `Slider`, a range input with the kit's track, fill and thumb. It extends the native `<input type="range">` props; the filled part follows `value` (or `defaultValue`) and the input while dragging. Track, fill, thumb and sizes are overridable through `--margo-slider-track`, `--margo-slider-fill`, `--margo-slider-thumb`, `--margo-slider-thumb-border`, `--margo-slider-track-size` and `--margo-slider-thumb-size`.
- c258c34: `Label` no longer has an indent and a bottom margin by default. Pass `spaced` to get them back where the label sits above an `Input`, a `Select` or a `TextArea`:

  ```tsx
  <Label spaced htmlFor="email">
    email
  </Label>
  ```

  Labels next to a `Checkbox` or a `Toggle`, or used as plain captions, no longer need `className="mb-0 pl-0"`: remove it.

## 6.0.0

### Major Changes

- Breaking changes for 6.0.0. `MIGRATION.md` lists what to search for and what to replace it with.

  - Parts take their content as `children`: `Button.Label`, `Button.Icon`, `Header.Title`, `Item.Label`, `Item.Icon`, `Input.Icon`. `Button.IconLabel` keeps its `icon` and `label` props.
  - `onClickBlur` is removed from `Button`, `Item` and `ButtonMicro`. Use `onClick`.
  - `disabled` on `Button` and `Item` is native: the `disabled` attribute on a `<button>`, `aria-disabled` otherwise, no longer `inert`. `clickable={false}` still uses `inert`.
  - Placement props are renamed to `placement`, with physical values: `Popover`, `Tooltip` and `BorderGlow` (`position`, `up`/`down` → `top`/`bottom`), `Sheet` (`side`, `start`/`end` → `left`/`right`). `Button.IconLabel` `side` becomes `direction="left" | "right"`. The related types are renamed (`PopoverPlacement`, `TooltipPlacement`, `BorderGlowPlacement`, `SheetPlacement`, `ButtonIconLabelDirection`).
  - `Sheet` exposes `data-margo-placement` instead of `data-margo-side`; `Button` exposes `data-margo-active` instead of `data-active`.
  - A non-dismissible `Layer` ignores Escape as well as backdrop clicks.
  - `base.css` no longer hides scrollbars and no longer forces `canvas` to full width.

### Minor Changes

- Add `TextArea`, a multi-line field with the look and states of `Input`: `<TextArea><TextArea.Text /></TextArea>`.
- Add `Callout`, a box for notes and warnings, with an optional `Callout.Title` part.
- `cn` knows the kit's line heights (`leading-mc` … `leading-2xl`) and shadows (`shadow-card`, `shadow-button`, `shadow-item`, `shadow-chip`), and no longer drops a `leading-*` class written before a `text-*` class: in the kit, `text-*` only sets the font size.

### Patch Changes

- `Blockquote` stacks its children vertically instead of side by side.
- `Chip` merges `className` last, so it wins over the active colours.
- `Tooltip` uses a named group (`group/tooltip`), so it no longer reacts to the hover of an outer `group`.
- `Card` shows its primary border on keyboard focus only (`focus-visible`).
- `BackgroundGlow` uses the same default opacity (0.2) in CSS as in the prop.
- Remove the `--duration-layer` theme variable, which generated no utility.

## 5.2.0

### Minor Changes

- e8888ba: Make `useMargoTheme` the single theme API: it returns `{ theme, set, toggle }` and is driven by the class on `<html>`.

  ```tsx
  const { theme, set, toggle } = useMargoTheme();
  ```

  The hook is built on `useSyncExternalStore`, so it re-renders on every class change and is hydration-safe. The default theme is the class you write on the `<html>` element in the server render (`className={margoTheme.DARK}`), not an argument.

  **Breaking**

  - `useMargoTheme()` returns an object instead of a tuple. `const [theme, setTheme] = useMargoTheme()` becomes `const { theme, set } = useMargoTheme()`.
  - `set` takes a theme only: the updater form `setTheme((current) => ...)` is gone. Use `toggle()` to switch to the other theme.
  - `theme` is now `MargoTheme | undefined`: it is `undefined` during server render and hydration, then the value found on `<html>`. Handle the `undefined` case, or drive theme-dependent UI with the `dark:` variant instead.
  - Removed the `margoThemeClient` export and the `MargoThemeClient` type. Use `useMargoTheme` to read and change the theme: `margoThemeClient.get()` → `theme`, `margoThemeClient.set(next)` → `set(next)`, `margoThemeClient.toggle()` → `toggle()`.
  - `set` and `toggle` write to the document, so call them from event handlers or effects, never during render.

  **Fixed**

  - A missing `dark` class is now always read as `light`, matching what the CSS renders, instead of depending on a default.
  - Changing the theme now writes exactly one of the `light` / `dark` classes on `<html>` instead of only toggling `dark`.

  `margoTheme` and the `MargoTheme` type are unchanged.

### Patch Changes

- 4c8a68d: Fix Chip losing its `leading-none` class: it sat before the `text-mc` size class in the same string, and `tailwind-merge` silently drops an earlier `leading-*` class when a `font-size` class follows it. Reordered so `leading-none` comes after `text-mc`.

## 5.1.0

### Minor Changes

- Remove the built-in Tailwind line-height pairing from every `text-*` size and expose `--margo-line-height` as the single overridable baseline. Add a `leading-mc`/`leading-xs`/`leading-sm`/`leading-md`/`leading-lg`/`leading-base`/`leading-xl`/`leading-2xl` scale defined as multiples of that baseline.
- Rename the radius scale from fractions to named steps: `rounded-margo-1` → `rounded-margo-base`, `rounded-margo-3/4` → `rounded-margo-sm`, `rounded-margo-1/2` → `rounded-margo-xs`. Add `rounded-margo-mc` (a quarter of `--margo-radius`) as a new, smaller step. `--margo-radius` remains the ceiling the scale divides.

## 5.0.1

### Patch Changes

- af39b71: ProgressBar CSS improvements

## 5.0.0

### Major Changes

- ca7ec21: Remove `Splash` and `NavigationBar`.

  The splash curtain and the top loading bar are out of margo-ui's scope and have no replacement in this package.

  **Removed**

  - the `Splash` component and `Splash.Serve`
  - the `SplashProps` and `SplashServeProps` types
  - the `margo-splash-idle` custom variant
  - the `NavigationBar` component
  - the `NavigationBarProps` type

## 4.0.2

### Patch Changes

- cd386b7: Minor UI fixes in Blockquote and variables

## 4.0.1

### Patch Changes

- 8f62977: Minor fix in sheet styling

## 4.0.0

### Major Changes

- 18c02df: Replace the ad-hoc radius and border values with proportional token scales, and stop overriding
  Tailwind's `border-2`.

  Radii were never tokenised: components reached for `rounded-lg`, `rounded-md` and `rounded-sm`
  straight from Tailwind's default scale, so the kit's corner rhythm belonged to Tailwind rather than
  to margo, and a consumer had no single place to retune it. The kit now defines `--margo-radius` as
  the largest radius and derives the rest from it by division, exposed as `rounded-margo-1` (the
  whole), `rounded-margo-3/4` and `rounded-margo-1/2`. The name states the proportion, so the scale
  can gain a step later without renaming the existing ones. The three steps reproduce the previous
  values exactly, so nothing shifts visually. Set `--margo-radius` and every corner in
  the kit moves together, keeping its ratios.

  Borders follow the same shape: `--margo-border` replaces `--margo-border-width-2`, and the
  `border-margo` utility replaces `border-2` throughout the components. `rounded-full` stays outside
  both scales, since Toggle and Ripple need a circle rather than a step on a ramp.

  **Breaking:** the `--border-width-2` theme entry is gone, so `border-2` in your own code goes back
  to Tailwind's 2px instead of silently rendering the kit's 1.5px. Use `border-margo` where you meant
  the kit's border. `--margo-border-width-2` is gone with it; rename any override to `--margo-border`.
  Tailwind's own `rounded-*` utilities are untouched and still available.

  `cn` learns both scales. Custom utility names are invisible to tailwind-merge, and the failure is
  not a no-op: `border-margo` parses as a border _colour_, so `cn("border-margo", "border-border")`
  used to drop the width entirely and render a borderless surface. The radius steps were merely
  unknown, which is quieter but worse to debug — two radii survived the merge and the cascade picked
  the winner. `border-margo` is now registered in every `border-w-*` group and `rounded-margo-*` in
  every `rounded-*` group, so the scales deduplicate against each other and against Tailwind's own
  `rounded-*` and `border-*` utilities.

## 3.0.2

### Patch Changes

- 21243d3: Minor fix in clickable surface area for Input and Select components, Toggle and Checkbox UI refinements on click

## 3.0.1

### Patch Changes

- 57cd506: Ui variables fixes for light theme

## 3.0.0

### Major Changes

- Remove `Snippet`, `Snippet.Preview`, the `--margo-code-*` tokens and the `--margo-shadow-input`
  token with its `shadow-input` utility.

  `Snippet` was documentation infrastructure rather than a UI primitive, and its highlighter was a
  single regular expression tuned for TypeScript and TSX: `title` named the block for the reader but
  never selected a grammar, so CSS, shell and HTML blocks were coloured by the TypeScript rules.
  Build the code block in your own app and pair it with a dedicated highlighter, such as
  `@tanstack/highlight`. The `SnippetProps`, `SnippetPreviewProps`, `SnippetToken` and
  `SnippetTokenType` types are gone with it.

  `--margo-shadow-input` always carried the same value as `--margo-shadow-item`, so a second token
  bought nothing but a second thing to keep in sync. `Input` and `Select` now use `shadow-item` on
  hover, which renders identically. Replace `shadow-input` with `shadow-item` in your own markup.

  The `--margo-code-*` palette went with `Snippet`. Copy the values into your own tokens if you were
  theming a code block through them:

  ```css
  :root {
    --margo-code-surface: #fbfbfb;
    --margo-code-bar: #f1f1f1;
    --margo-code-plain: #24292f;
    --margo-code-comment: #8b949e;
    --margo-code-string: #0a7d3f;
    --margo-code-keyword: #a5309a;
    --margo-code-number: #b3510f;
    --margo-code-tag: #1f6fd6;
    --margo-code-attr: #7a5cd6;
    --margo-code-fn: #0f7c93;
    --margo-code-type: #1f6fd6;
    --margo-code-punct: #6e7781;
  }
  
  .dark {
    --margo-code-surface: #0d0d0d;
    --margo-code-bar: #161616;
    --margo-code-plain: #e6e6e6;
    --margo-code-comment: #6b6b6b;
    --margo-code-string: #7ee787;
    --margo-code-keyword: #ff7bd5;
    --margo-code-number: #ffab70;
    --margo-code-tag: #79c0ff;
    --margo-code-attr: #c3a6ff;
    --margo-code-fn: #56d4dd;
    --margo-code-type: #79c0ff;
    --margo-code-punct: #8b949e;
  }
  ```

## 2.1.0

### Minor Changes

- 36b8171: Checkbox component added: a native `input[type="checkbox"]` with `appearance: none`, painted by the kit. Being the real control, it belongs to a form under its `name`, answers the space bar, follows a `label` that points at it and announces itself without a declared `role` — the component adds a class list and nothing else. The tick and the indeterminate bar are the same pseudo-element cut to two shapes with `clip-path`, so they never disagree about size or colour. `indeterminate` is the one prop the DOM cannot take as an attribute: it is mirrored onto the node in an effect.

  Toggle component added: the same element carrying `role="switch"`, so what changes is the announcement — on and off — rather than the behaviour. The thumb is a pseudo-element moved with `translate`; its travel is the track's width minus its height, exposed as `--margo-toggle-travel` for anyone who resizes the switch.

  Both read the way `Button` does — border strengthening on hover, `primary` on `focus-visible` with the same outline, the checked state carried by the border alone — and scope hover to `enabled`, since a disabled input still matches `:hover`.

  `Chip` gains the focus ring the rest of the kit has: a chip rendered as a button or a link is now visible under keyboard focus.

- ab20daf: Popover component added: a surface that opens beside the element that opened it and stays in the flow of the page. Three parts — `Popover.Anchor`, the positioned box that holds the pair; `Popover`, the surface, controlled through `open` and `onClose`; and `Popover.Body`, which owns the padding, the gap and the scroll. `position` picks the side of the anchor and `align` the offset across it, twelve placements resolved as classes rather than measured. While it is open the component listens for a pointer press outside itself and its anchor and for escape, and asks to close through `onClose`; nothing closes on its own. The content is mounted on opening and cleared once the closing animation has finished.

  `Snippet.Preview` added: a part mounted under the code, divided by a border, for showing what the snippet renders without a second box and a second heading around it. `Snippet` accepts children for it, and drops `overflow-hidden` so that a preview can open a surface past its edge; the bar keeps its own corner radius instead.

  `isMargoLayerSupported` exported: the check `Layer` runs before calling `showModal()`, so an app can warn about a browser without the `dialog` element instead of leaving a modal that never opens. `Layer` itself no longer throws there — it stays shut, and mounts nothing.

- b228b57: Select component added: a native `select` with `appearance: none`, wrapped in the box `Input` already draws — the same background, the same border strengthening on hover, `primary` on focus, the chevron pinned on the right. Being the real control, it submits under its `name`, answers `required`, opens with the keyboard and shows the system picker on mobile without the kit declaring a `role`.

  The component owns its children: it walks `options` and renders one `option` per row, taking the caption from `itemExtractor` and the submitted value from `valueExtractor`. Both return a string, because an option holds text and nothing else survives in the open list. `placeholder` is the caption of the empty row, whose value is the empty string; it is a prompt hidden from the list unless `canBeEmpty` keeps it selectable, which is how the field is cleared. When that row is the selected one the box dims to `medium`, the way an input placeholder reads — a selector on the option rather than a line of JavaScript, so it needs neither state nor `required`.

  The open list belongs to the operating system, so the options carry the theme's own colours — `main` and `on-main`, `primary-darken` on the selected row — for the browsers that honour them, and `color-scheme` does the rest. Hover inside the list stays the system's.

## 2.0.1

### Patch Changes

- b6ea090: Button background color fix

## 2.0.0

### Major Changes

- e1dba8c: Input component added: a field shaped like an Item, with Input.Icon and Input.Text, whose focus and disabled states are read off the native input with focus-within and has rather than passed as props.

  Breakpoint 1440 added between 1280 and 1920, for a laptop docked to an external display.

  Colour token --margo-color-secondary renamed to --margo-color-low, exposed as --color-low instead of --color-secondary: the value is the lowest contrast step above the surface, not a secondary accent. Rename the custom property in every theme override, and swap bg-secondary, text-secondary and border-secondary for their low counterparts. Both --margo-color-low and the new --margo-color-low-alpha are now derived from --margo-color-main and --margo-color-on-main with color-mix, so retheming those two carries them along; the translucent one is for fills that sit over anything but the page surface. color-mix raises the browser floor to Safari 16.2 and Chrome 111.

  Label component added: the caption above a field, polymorphic with label as its default element, so the same treatment covers a section heading or the title of a group of controls through as. It accepts disabled, which dims it to follow the field it points at.

  Button and Item drop their tab stop and pointer handling in favour of the inert attribute, for clickable and disabled alike. The exported class names itemNotClickableClassName and buttonNotClickableClassName are gone, and the disabled ones no longer carry pointer-events-none. Being inert, a disabled Button or Item is now hidden from assistive technology rather than announced as disabled.

### Patch Changes

- 4c7e423: Button and Item color refactor. BackgroundGlow and BorderGlow interaction fix

## 1.5.1

### Patch Changes

- 89a5d4f: Minor fix of margo-grid on small devices

## 1.5.0

### Minor Changes

- 22e8a36: Code component added, Spinner and Tooltip accept aria-label, Table scroll without bounce, button gap custom property renamed to --margo-button-gap

## 1.4.0

### Minor Changes

- 68a5494: Button, Item behavior and color improvements, Ripple behavior improved, medium colour slightly changed

## 1.3.5

### Patch Changes

- 31fbe91: Margo Grid expanded with margo-grid-sub-rows-\*

## 1.3.4

### Patch Changes

- 984c739: PointerHolder HOC component added

## 1.3.3

### Patch Changes

- 90cd1b4: UI improvements, Layer render improvements

## 1.3.2

### Patch Changes

- cda8b33: Point `repository` and `bugs` at this package's own repository instead of the documentation site, and link the npm package from the README.

## 1.3.1

### Patch Changes

- z-index max added for splash support

## 1.3.0

### Minor Changes

- dda6c98: Add `ButtonMicro` and `MaskGradientX`.

  - `ButtonMicro` is the smallest control of the kit: underlined text with no border and no surface, polymorphic, with the same click-then-blur as `Button` and an `active` state drawn in the accent colour. For indexes, footers and secondary actions.
  - `MaskGradientX` is the horizontal counterpart of `MaskGradientY`, with `fade`, `fadeLeft`, `fadeRight`, `offsetLeft` and `offsetRight`, for rows that scroll sideways.

  `NavigationBar` now holds its completed bar while it fades out. The progress was reset to zero in the same update that hid the bar, so the fill rewound to the left during the fade instead of the bar simply disappearing at full width.

- dda6c98: Add the layering components.

  - `Layer`: the engine, a native `dialog` opened as a modal. Controlled through `open` and `onClose`, with `dismissible` for the backdrop. Entry and exit are CSS only, through `@starting-style` and `allow-discrete`, and the page behind is locked with `:has()`.
  - `Dialog`: the panel that goes inside a Layer, with `Dialog.Body` and `Dialog.Footer`.
  - `Header`: a standalone bar with `Header.Leading`, `Header.Title` and `Header.Trailing`, for dialogs, sheets and mobile screens alike.

  A closed `Layer` is not rendered: the kit sets `display: grid` on the element, and an author declaration outranks the user agent rule that hides a closed dialog, so every closed layer was taking a viewport of space in the flow.

- dda6c98: Add `Sheet`, a panel anchored to an edge of the screen, with `side` for start, end, top or bottom, plus `Sheet.Body` and `Sheet.Footer`. It slides in and out through a transform scoped to an open dialog, so it rides the layer's own duration.

  `Layer` clips its overflow, so a panel translated off screen does not turn it into a scroll area, and no longer carries padding: the space around a centred panel now belongs to `Dialog`, which lets a sheet sit flush against its edge.

### Patch Changes

- dda6c98: `Item.Icon` no longer pushes the row when it is the first thing mounted. The automatic margin that anchors a slot to the end is dropped in first position, so mounting the icon before the label leads the row instead of trailing it, with no reversed direction and no override at the call site.
- dda6c98: `Layer` no longer jumps on close in Safari. WebKit does not implement the `overlay` property, so a closing dialog leaves the top layer immediately and used to fall back into the document flow while the exit was still running. The layer now carries its own `position: fixed`, its own stacking order through `--margo-layer-z-index`, and a `visibility` transition that keeps it on screen for the length of the exit even where the discrete transitions are ignored.

## 1.2.4

### Patch Changes

- 047f68b: NavigationBar, Snippet, Table, Item components added. Light theme colors refactor
- 26b5eec: Align the newer components with the conventions of the kit.

  - `Tooltip`: `placeholder` is now `content` and `ariaLabel` is now `label`, matching `Spinner`.
  - `Snippet` and `NavigationBar` are polymorphic through `Tag`, like every other component.
  - `NavigationBar` no longer announces an `aria-valuenow` it invents; it is a `progressbar` with no value.
  - Public data attributes are prefixed: `data-active`, `data-open`, `data-mode` and `data-animate` become `data-margo-*`.
  - `className` is always an optional string, never `string | null`.

## 1.2.3

### Patch Changes

- f9c9b8f: Splash, MaskGradientY components added

## 1.2.2

### Patch Changes

- 24a02b2: Margo Grid utilities added

## 1.2.1

### Patch Changes

- f1551ef: UI and CSS improvements

## 1.2.0

### Minor Changes

- f3102bd: ProgressBar component added, with `determinate` and `indeterminate` modes and a `--margo-progress-bar-fill` custom property to override the indicator
  Spinner component added

### Patch Changes

- f3102bd: Blockquote, ProgressBar, Spinner components added, shadow colors added

## 1.1.1

### Patch Changes

- Source tree split into `components`, `hoc`, `meta`, `hooks` and `utils`, one folder per unit with its own `type.ts` and `style.ts`
- Polymorphic components now type their props as `TagProps<T, OwnProps>` and forward them through `Tag.forward`, with no type assertion left in the components
- Class name constants renamed to camelCase `<component><piece>ClassName`
- `useTheme`, `Theme`, `ThemeClient`, `THEME` and `themeClient` renamed to `useMargoTheme`, `MargoTheme`, `MargoThemeClient`, `margoTheme` and `margoThemeClient`
- `Button` own `onClick` typed as `MouseEventHandler<HTMLElement>`, so `event.currentTarget` is `HTMLElement` whatever the rendered tag is
- Own props and HOC child props are no longer exported from the package entry point

## 1.1.0

### Minor Changes

- f052b31: BackgroundGlow, Chip, Tooltip components added

## 1.0.1

### Patch Changes

- d6c03c3: Fix Button focus-visible state colour
- 4ec299e: Ripple color opacity improved
