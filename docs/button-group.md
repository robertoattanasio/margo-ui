# ButtonGroup

A row of joined buttons, one of them the current one. Built on rib-ui's `ButtonGroup`.

```ts
ButtonGroup(props: ButtonGroupProps): JSX.Element
```

| Prop        | Type                    | Required | Default   |                                                                                  |
| ----------- | ----------------------- | -------- | --------- | -------------------------------------------------------------------------------- |
| `render`    | `ReactElement`          |          | `<div />` | the element to render in its place                                               |
| `clickable` | `boolean`               |          | `true`    | `false` makes it non-interactive and out of the tab order, with every item in it |
| `...rest`   | `ComponentProps<"div">` |          |           | spread on the element                                                            |

## Parts

| Part               | Element  | Class                     | Built on                  |                    |
| ------------------ | -------- | ------------------------- | ------------------------- | ------------------ |
| `ButtonGroup.Item` | `button` | `margo-button-group-item` | `ButtonGroup.Item` of rib | one of the buttons |

`ButtonGroup.Item` takes every prop of rib-ui's `Button` (`render`, `clickable`, `disabled`, `type`, `onClick`, `children`, `className`, the props of `<button>`). It also takes:

| Prop      | Type      | Required | Default |                                                                          |
| --------- | --------- | -------- | ------- | ------------------------------------------------------------------------ |
| `pressed` | `boolean` |          |         | the current one: sets `aria-pressed`; left out, the attribute is not set |

## Behavior

- The root has `role="group"`. Each item has `data-button-group-item`, from rib-ui.
- Every item is as wide as the widest one, at least `2rem`, and `1.75rem` high.
- Never wider than its container: items shrink, and the elements inside them end with an ellipsis. They clip only sideways, `overflow-x: clip`, and are trimmed to their cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the item.
- Every item has its own border, overlapping the next one's, and only the first and last have rounded corners.
- Items have muted `0.75rem` text. Pressed, `[aria-pressed="true"]`: a primary border and `on-main` text. Hover: an `on-main` border and text. Keyboard focus: a primary border and a `1px` `on-main` outline. The focused item sits on top, then the hovered one, then the pressed one.
- A `Button.Label` inside an item loses its padding, its own font size and its lowercase.
- Dimmed to 40% opacity and without pointer events when disabled.
- Removed in 8.0: `as` (use `render`) and `active` (now `pressed`, read from `[aria-pressed="true"]`).

Class: `margo-button-group`.

Stylesheet: `margo-ui/button-group.css`, which brings `rib-ui/button-group.css` and `rib-ui/button.css`.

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
