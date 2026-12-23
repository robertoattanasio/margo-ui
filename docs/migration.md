# Migration from 10.x

Version 11 changes what the kit is built on: [Base UI](https://base-ui.com) takes the place of rib-ui. The look is the same; the behavior, the keyboard and the accessibility now come from Base UI. This page lists what changes in your code, component by component.

## What changed everywhere

- `rib-ui` is no longer a dependency. Remove any `rib-ui/*.css` import of your own: the kit's stylesheets bring everything they need.
- `clickable` is gone from every component. For a control that is waiting, use `busy`; for a button that is only a look, render it as a `div`. See [Disabled and busy](./styling.md#disabled-and-busy).
- `busy` is new, on every interactive component: it looks the same, keeps its place in the tab order and ignores every attempt to press or change it.
- The focus is now only an outline: a `1px` `on-main` line, `1px` away. The border no longer turns `primary` on focus, so it never hides the active or the hover color.
- The `data-*` attributes of rib-ui are gone (`data-clickable`, `data-layer-open`, `data-popover-open`, `data-button-icon` and the others). States are read from Base UI's: see [States](./styling.md#states).
- The CSS layer `components.rib` is now `components.core`. Every stylesheet declares `@layer base, components.core, components.margo;`.
- Every component has the parts of its Base UI counterpart, with the same names, and each part takes every prop of Base UI's: `render`, `className` as a function of the state, and the rest. The pressables and `TextArea.Control` take the props of their native element instead: see [The render prop](./styling.md#the-render-prop).
- Layers, popovers, menus, tooltips and the list of a select are written with Base UI's `Portal`, `Positioner` and `Popup`. The portal renders them at the end of `<body>`, no longer next to their trigger, unless you give it a `container`.
- `isMargoLayerSupported` is removed: nothing depends on `<dialog>` any more.

## Checkbox and Toggle

- The root is a `<button>`, with `role="checkbox"` or `role="switch"`, not a `<label>` around an `<input>`. The input is still there, hidden, for forms.
- `onChange` is now `onCheckedChange`, and it receives the value, not an event.
- `id` goes on the button, and a `Label` with `htmlFor` still toggles it.
- The root is the box itself. The mark is a part, `Checkbox.Indicator`, and the thumb is `Toggle.Thumb`: each is the default content of its root.
- States are read from `[data-checked]`, `[data-unchecked]`, `[data-indeterminate]` and `[data-disabled]`, no longer from `:has(:checked)`.

```tsx
<Toggle checked={dark} onChange={(event) => setDark(event.target.checked)} />
```

becomes

```tsx
<Toggle checked={dark} onCheckedChange={setDark} />
```

## Slider

- It is no longer an `<input type="range">` you style: it is a root with the parts `Slider.Control`, `Slider.Track`, `Slider.Indicator` and `Slider.Thumb`, drawn for you unless you write them. The classes are `margo-slider-control`, `margo-slider-track`, `margo-slider-indicator` and `margo-slider-thumb`. `Slider.Label` and `Slider.Value` are Base UI's, with no look.
- `onChange` is now `onValueChange`, and it receives the number, or the numbers of a range. `onValueCommitted` is new: it is called when the change is done.
- `min`, `max` and `step` are numbers, not strings.
- `aria-label` still names it: it is passed to the thumb.
- `--rib-slider-value` is gone. The `--margo-slider-*` properties are the same.

## Select

It is no longer a native `<select>`: the list is drawn by the kit.

- `Select` now holds the value: `value`, `defaultValue` and `onValueChange` move from `Select.Control` to the root. `onValueChange` receives `null` when the value is cleared.
- `<option>` becomes `Select.Item` with a `Select.ItemText` inside, in a `Select.List`, inside `Select.Portal`, `Select.Positioner` and `Select.Popup`.
- `Select.Value` is new: it shows the chosen option, and the placeholder that used to be a hidden first option.
- Pass the options as `items` too, so the value shows its label.
- The list is as wide as the trigger, and an option too long for it ends with an ellipsis. An option has the look of a [ButtonMenu](./button-menu.md): the chosen one has `primary` text.
- `Select.Control` is now `Select.Trigger`, the box itself, with the class `margo-select`: `active` moves there from the root. `margo-select-control` is gone.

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
<Select value={country} onValueChange={(value) => setCountry(value ?? "")} items={[{ value: "it", label: "Italy" }]}>
  <Select.Trigger>
    <Select.Value placeholder="Choose a country" />
    <Select.Icon />
  </Select.Trigger>
  <Select.Portal>
    <Select.Positioner>
      <Select.Popup>
        <Select.List>
          <Select.Item value="it">
            <Select.ItemText>Italy</Select.ItemText>
          </Select.Item>
        </Select.List>
      </Select.Popup>
    </Select.Positioner>
  </Select.Portal>
</Select>
```

## Layer, Dialog and Sheet

- `Layer` no longer renders the full-screen element: `Layer.Viewport` does, inside `Layer.Portal` and after `Layer.Backdrop`. `className` and the props of the `div` move there, and the popup goes inside it.
- `onClose` is now `onOpenChange`, which receives the next state. `defaultOpen` is new: a layer can open on its own, from the new `Layer.Trigger`.
- `dismissible` is gone. Use `disablePointerDismissal` for the backdrop, and ignore `"escape-key"` in `onOpenChange` for `Escape`: see [Layer](./layer.md#example).
- `Layer.Close` is new: a button that closes the layer from inside.
- `Layer.Popup` is new: a dialog with no look, for content that is neither a `Dialog` nor a `Sheet`. A plain child of `Layer` must now be wrapped in it.
- The backdrop is a part, `Layer.Backdrop`, with the class `margo-layer-backdrop`, not `::backdrop`.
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
  <Layer.Portal>
    <Layer.Backdrop />
    <Layer.Viewport>
      <Dialog>…</Dialog>
    </Layer.Viewport>
  </Layer.Portal>
</Layer>
```

## Popover

- `Popover` is now the root, around the trigger and the content: `Popover.Anchor` is gone.
- The panel is written with Base UI's parts: `Popover.Portal`, `Popover.Positioner` and `Popover.Popup`. `placement` is now `side` and `align` stays, both on `Popover.Positioner`.
- `onClose` is now `onOpenChange`, and `defaultOpen` is new: the trigger opens it without any state of yours.
- `expanded` on `Popover.Trigger` is gone: `aria-expanded` is written for you.
- `dismissible` is gone: ignore the `reason` you don't want in `onOpenChange`.
- `Popover.Close` is new.
- For the rows of a popover there is [ButtonMenu](./button-menu.md), new: import its stylesheet next to the popover's.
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
  <Popover.Portal>
    <Popover.Positioner align="start">
      <Popover.Popup>…</Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover>
```

## Tooltip

- The trigger is now a part, `Tooltip.Trigger`: pass it your element with `render`.
- `id` and `aria-describedby` are gone. The tooltip is not read by screen readers: give the trigger an `aria-label`.
- It shows from JavaScript, no longer from CSS: `delay` on the trigger, or on a `Tooltip.Provider`, sets the wait, `600` milliseconds by default.
- `open`, `defaultOpen` and `onOpenChange` are new.
- The bubble is written with `Tooltip.Portal`, `Tooltip.Positioner` and `Tooltip.Popup`; `placement` is now `side`, on the positioner. The classes: `margo-tooltip-positioner` and `margo-tooltip`, the bubble.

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
  <Tooltip.Portal>
    <Tooltip.Positioner>
      <Tooltip.Popup>copy link</Tooltip.Popup>
    </Tooltip.Positioner>
  </Tooltip.Portal>
</Tooltip>
```

## ButtonGroup

- The root is a toolbar, `role="toolbar"`: one stop in the tab order, with the arrows moving between the items. It was a `role="group"` with a tab stop on every item.
- `ButtonGroup.Item` takes every prop of Base UI's `Toggle`, and the root every prop of `Toolbar.Root`, `orientation` included.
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
- The fill is a part, `ProgressBar.Indicator`, drawn for you unless you write it.
- `--rib-progress-value` is gone: the width of the fill is set on the indicator.
- `min`, `format`, `locale` and `getAriaValueText` are new.

## New components

- [Accordion](./accordion.md): rows that open a panel each, one at a time or several.
- [ButtonMenu](./button-menu.md): the row of a menu, a select or a popover.
- [Collapsible](./collapsible.md): a row that opens a panel under it.
- [Menu](./menu.md): a list of actions that opens from a button.
- [Radio](./radio.md): one choice among a few.
