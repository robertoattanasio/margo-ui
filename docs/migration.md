# Migration from 10.x

Version 11 changes what the kit is built on: [Base UI](https://base-ui.com) takes the place of rib-ui. The look is the same; the behavior, the keyboard and the accessibility now come from Base UI. This page lists what changes in your code, component by component.

## What changed everywhere

- `rib-ui` is no longer a dependency. Remove any `rib-ui/*.css` import of your own: the kit's stylesheets bring everything they need.
- `clickable` is gone from every component. For a control that is waiting, use `busy`; for a button that is only a look, render it as a `div`. See [Disabled and busy](./styling.md#disabled-and-busy).
- `busy` is new, on every interactive component: it looks the same, keeps its place in the tab order and ignores every attempt to press or change it.
- The focus is now only an outline: a `1px` `on-main` line, `1px` away. The border no longer turns `primary` on focus, so it never hides the active or the hover color.
- The `data-*` attributes of rib-ui are gone (`data-clickable`, `data-layer-open`, `data-popover-open`, `data-button-icon` and the others). States are read from Base UI's: see [States](./styling.md#states).
- The CSS layer `components.rib` is now `components.core`. Every stylesheet declares `@layer base, components.core, components.margo;`.
- Layers, popovers, tooltips and the list of a select are rendered in a portal at the end of `<body>`, no longer next to their trigger.
- `isMargoLayerSupported` is removed: nothing depends on `<dialog>` any more.

## Checkbox and Toggle

- The root is a `<button>`, with `role="checkbox"` or `role="switch"`, not a `<label>` around an `<input>`. The input is still there, hidden, for forms.
- `onChange` is now `onCheckedChange`, and it receives the value, not an event.
- `render` is gone.
- `id` goes on the button, and a `Label` with `htmlFor` still toggles it.
- States are read from `[data-checked]`, `[data-unchecked]`, `[data-indeterminate]` and `[data-disabled]`, no longer from `:has(:checked)`.

```tsx
<Toggle checked={dark} onChange={(event) => setDark(event.target.checked)} />
```

becomes

```tsx
<Toggle checked={dark} onCheckedChange={setDark} />
```

## Slider

- It is no longer an `<input type="range">` you style: it is a root with a track, a fill and a thumb. The classes are `margo-slider-control`, `margo-slider-track`, `margo-slider-indicator` and `margo-slider-thumb`.
- `onChange` is now `onValueChange`, and it receives the number. `onValueCommitted` is new: it is called when the change is done.
- `min`, `max` and `step` are numbers, not strings.
- `aria-label` still names it: it is passed to the thumb.
- `--rib-slider-value` is gone. The `--margo-slider-*` properties are the same.

## Select

It is no longer a native `<select>`: the list is drawn by the kit.

- `Select` now holds the value: `value`, `defaultValue` and `onValueChange` move from `Select.Control` to the root.
- `<option>` becomes `Select.Item`, inside the new `Select.Content`.
- `Select.Value` is new: it shows the chosen option, and the placeholder that used to be a hidden first option.
- Pass the options as `items` too, so the value shows its label.
- `active` moves from the root to `Select.Control`, which is now the box itself, with the class `margo-select`. `margo-select-control` is gone.

```tsx
<Select>
  <Select.Control value={country} onChange={(event) => setCountry(event.target.value)}>
    <option value="" disabled hidden>
      Choose a country
    </option>
    <option value="it">Italy</option>
  </Select.Control>
  <Select.Icon />
</Select>
```

becomes

```tsx
<Select value={country} onValueChange={setCountry} items={[{ value: "it", label: "Italy" }]}>
  <Select.Control>
    <Select.Value placeholder="Choose a country" />
    <Select.Icon />
  </Select.Control>
  <Select.Content>
    <Select.Item value="it">Italy</Select.Item>
  </Select.Content>
</Select>
```

## Layer, Dialog and Sheet

- `Layer` no longer renders the full-screen element: `Layer.Content` does. `className` and the props of the `div` move there, and the popup goes inside it.
- `onClose` is now `onOpenChange`, which receives the next state. `defaultOpen` is new: a layer can open on its own, from the new `Layer.Trigger`.
- `dismissible` is gone. Use `disablePointerDismissal` for the backdrop, and ignore `"escape-key"` in `onOpenChange` for `Escape`: see [Layer](./layer.md#example).
- `Layer.Close` is new: a button that closes the layer from inside.
- `Layer.Popup` is new: a dialog with no look, for content that is neither a `Dialog` nor a `Sheet`. A plain child of `Layer` must now be wrapped in it.
- The backdrop is an element, `margo-layer-backdrop`, not `::backdrop`.
- `Dialog` and `Sheet` are the dialog themselves, with `role="dialog"`: `role="document"` is no longer needed.
- `data-layer-open` and `data-layer-exit` are gone. Opening and closing are read from `[data-starting-style]` and `[data-ending-style]`, and the layer waits for the closing transition of its popup on its own.

```tsx
<Layer open={open} onClose={() => setOpen(false)}>
  <Dialog>…</Dialog>
</Layer>
```

becomes

```tsx
<Layer open={open} onOpenChange={setOpen}>
  <Layer.Content>
    <Dialog>…</Dialog>
  </Layer.Content>
</Layer>
```

## Popover

- `Popover` is now the root, around the trigger and the content: `Popover.Anchor` is gone.
- `Popover.Content` is the panel itself, and takes `placement` and `align`, which leave the root.
- `onClose` is now `onOpenChange`, and `defaultOpen` is new: the trigger opens it without any state of yours.
- `expanded` on `Popover.Trigger` is gone: `aria-expanded` is written for you.
- `dismissible` is gone: ignore the `reason` you don't want in `onOpenChange`.
- `Popover.Close` is new.
- It moves to stay on screen, which it didn't before.

```tsx
<Popover.Anchor>
  <Popover.Trigger expanded={open} onClick={() => setOpen(!open)}>
    …
  </Popover.Trigger>
  <Popover open={open} onClose={() => setOpen(false)} align="start">
    <Popover.Content>…</Popover.Content>
  </Popover>
</Popover.Anchor>
```

becomes

```tsx
<Popover>
  <Popover.Trigger>…</Popover.Trigger>
  <Popover.Content align="start">…</Popover.Content>
</Popover>
```

## Tooltip

- The trigger is now a part, `Tooltip.Trigger`: pass it your element with `render`.
- `id` and `aria-describedby` are gone. The tooltip is not read by screen readers: give the trigger an `aria-label`.
- It shows from JavaScript, no longer from CSS: `delay` on the trigger sets the wait, `400` milliseconds by default.
- `open`, `defaultOpen` and `onOpenChange` are new.
- The classes move: `margo-tooltip` is the positioner, `margo-tooltip-content` the bubble.

```tsx
<Tooltip>
  <Button aria-describedby="copy-tip">…</Button>
  <Tooltip.Content id="copy-tip">Copy link</Tooltip.Content>
</Tooltip>
```

becomes

```tsx
<Tooltip>
  <Tooltip.Trigger render={<Button aria-label="Copy link">…</Button>} />
  <Tooltip.Content>copy link</Tooltip.Content>
</Tooltip>
```

## ButtonGroup

- The root is a toolbar, `role="toolbar"`: one stop in the tab order, with the arrows moving between the items. It was a `role="group"` with a tab stop on every item.
- `aria-pressed` is always set. An item without `pressed` toggles on its own, from `defaultPressed`: pass `pressed`, `false` included, to keep it controlled.

## Button, ButtonIndex, ButtonMicro and Item

- `clickable={false}` is gone: use `busy`, or `render={<div />}` for a look with no behavior.
- A `div` passed to `render` no longer behaves as a button: it is only a look. Only a `<button>`, a link or a component stays interactive.
- `ButtonIndex` has `0.5rem` of padding above and below, and now shows the focus outline.
- `ButtonMicro` now shows the focus outline.

## Input and TextArea

- `clickable` is gone from the box and from the control: use `busy` on the control.
- `TextArea.Control` no longer takes `render`.

## ProgressBar

- `data-progress-indeterminate` is now `data-indeterminate`.
- `--rib-progress-value` is gone: the width of the fill is set on the indicator.
- `render` is gone. `min`, `format`, `locale` and `getAriaValueText` are new.

## New components

- [Accordion](./accordion.md): rows that open a panel each, one at a time or several.
- [Collapsible](./collapsible.md): a row that opens a panel under it.
- [Menu](./menu.md): a list of actions that opens from a button.
- [Radio](./radio.md): one choice among a few.
