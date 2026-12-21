# ButtonGroup

A row of joined buttons, each one pressed or not: a toolbar, or a choice among a few options. Built on Base UI's `Toolbar` and `Toggle`.

```ts
ButtonGroup(props: ButtonGroupProps): JSX.Element
```

| Prop        | Type                    | Required | Default   |                                                    |
| ----------- | ----------------------- | -------- | --------- | -------------------------------------------------- |
| `disabled`  | `boolean`               |          | `false`   | every item is disabled                             |
| `loopFocus` | `boolean`               |          | `true`    | the arrows go from the last item back to the first |
| `render`    | `ReactElement`          |          | `<div />` | the element to render in its place                 |
| `...rest`   | `ComponentProps<"div">` |          |           | spread on the element                              |

## Parts

| Part               | Element  | Class                     | Built on                                 |                    |
| ------------------ | -------- | ------------------------- | ---------------------------------------- | ------------------ |
| `ButtonGroup.Item` | `button` | `margo-button-group-item` | `Toolbar.Button` and `Toggle` of Base UI | one of the buttons |

`ButtonGroup.Item` takes:

| Prop              | Type                                       | Required | Default      |                                                                         |
| ----------------- | ------------------------------------------ | -------- | ------------ | ----------------------------------------------------------------------- |
| `pressed`         | `boolean`                                  |          |              | whether it is pressed, when controlled: sets `aria-pressed`             |
| `defaultPressed`  | `boolean`                                  |          | `false`      | whether it is pressed at first, when not controlled                     |
| `onPressedChange` | `(pressed: boolean, eventDetails) => void` |          |              | called when a press changes it                                          |
| `disabled`        | `boolean`                                  |          | `false`      | dimmed and not interactive                                              |
| `busy`            | `boolean`                                  |          | `false`      | looks the same, but can't be pressed                                    |
| `render`          | `ReactElement`                             |          | `<button />` | the element to render in its place                                      |
| `...rest`         | `ComponentProps<"button">`                 |          |              | spread on the element: `onClick`, `aria-label`, `children` and the rest |

## Data attributes

| Attribute          | On       |                                                 |
| ------------------ | -------- | ----------------------------------------------- |
| `data-orientation` | both     | `"horizontal"`                                  |
| `data-pressed`     | the item | present while `pressed`, next to `aria-pressed` |
| `data-disabled`    | the item | present while disabled or busy                  |

`busy` is read from `[aria-busy="true"]` on the item.

## Behavior

- The root has `role="toolbar"`: the whole group is one stop in the tab order. Tab enters it and leaves it, the left and right arrows move between the items, and from the last one they go back to the first.
- With `pressed`, an item is controlled and never presses itself: set it from `onClick` or `onPressedChange`, on one item for a single choice or on several for independent toggles. Without it, each item toggles on its own, from `defaultPressed`.
- A disabled item has `aria-disabled="true"` and takes no press, but the arrows still reach it, as in every toolbar: a screen reader user can find out it is there. A busy one works the same way and adds `aria-busy="true"`.
- Give the root an `aria-label`, and one to every item that holds only an icon.
- Every item is as wide as the widest one, at least `2rem`, and `1.75rem` high.
- Never wider than its container: items shrink, and the elements inside them end with an ellipsis. They clip only sideways, `overflow-x: clip`, and are trimmed to their cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the item.
- Every item has its own border, overlapping the next one's, and only the first and last have rounded corners.
- Items have muted `0.75rem` text. Pressed: a `primary` border and `on-main` text. Hover: an `on-main` border and text. Keyboard focus: a `1px` `on-main` outline. The focused item sits on top, then the hovered one, then the pressed one.
- A `Button.Label` inside an item loses its padding, its own font size and its lowercase: the item sets `--margo-button-label-padding`, `--margo-button-label-size` and `--margo-button-label-transform`.
- Dimmed to 40% opacity and without pointer events when disabled. Busy, it only loses the pointer.

Class: `margo-button-group`.

Stylesheet: `margo-ui/button-group.css`, which imports no other stylesheet.

## Example

```tsx
<ButtonGroup aria-label="Align">
  <ButtonGroup.Item pressed={align === "left"} onClick={() => setAlign("left")} aria-label="Left">
    <MdFormatAlignLeft />
  </ButtonGroup.Item>
  <ButtonGroup.Item pressed={align === "right"} onClick={() => setAlign("right")} aria-label="Right">
    <MdFormatAlignRight />
  </ButtonGroup.Item>
</ButtonGroup>
```
