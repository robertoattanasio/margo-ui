# ButtonGroup

A row of joined buttons, one of them the current one. Built on rib-ui's `ButtonGroup`.

```ts
ButtonGroup(props: ButtonGroupProps): JSX.Element
```

| Prop      | Type                 | Default |                                    |
| --------- | -------------------- | ------- | ---------------------------------- |
| `render`  | `ReactElement`       |         | the element to render in its place |
| `...rest` | the props of `<div>` |         | spread on the element              |

## Parts

| Part               | Element  | Class                     |                                                   |
| ------------------ | -------- | ------------------------- | ------------------------------------------------- |
| `ButtonGroup.Item` | `button` | `margo-button-group-item` | a rib-ui `Button` with `pressed`, see below    |

`ButtonGroup.Item` takes every prop of rib-ui's `Button` (`render`, `clickable`, `disabled`, `onClick`, `children`, `className`, the props of `<button>`) and:

| Prop      | Type      | Default |                                      |
| --------- | --------- | ------- | ------------------------------------ |
| `pressed` | `boolean` | `false` | the current one: sets `aria-pressed` |

## Behavior

- The root has `role="group"`.
- Every item is as wide as the widest one.
- Never wider than its container: items shrink, and their `children` end with an ellipsis.
- Every item has its own border, overlapping the next one's, and treats it like a [Button](./button.md): primary when pressed or focused, `on-main` on hover. The focused item sits on top, then the hovered one, then the pressed one.
- While an item is pressed down, its `children` scale down.
- Removed in 8.0: `as` (use `render`) and `active` (now `pressed`, read from `[aria-pressed="true"]`).

Class: `margo-button-group`.

Stylesheet: `margo-ui/button-group.css`, which brings the rib-ui CSS it builds on.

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
