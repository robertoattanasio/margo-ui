# Popover

A floating panel placed next to an anchor. Built on rib-ui's `Popover`.

```ts
Popover(props: PopoverProps): JSX.Element
```

| Prop          | Type                                     | Default    |                                                       |
| ------------- | ---------------------------------------- | ---------- | ----------------------------------------------------- |
| `open`        | `boolean`                                | `false`    | whether it's open                                     |
| `onClose`     | `() => void`                             |            | asked to close, by `Escape` or a pointer down outside |
| `dismissible` | `boolean`                                | `true`     | whether `Escape` and outside clicks ask to close      |
| `placement`   | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | the side of the anchor                                |
| `align`       | `"start" \| "center" \| "end"`           | `"center"` | the alignment along that side                         |
| `render`      | `ReactElement`                           |            | the element to render in its place                    |
| `...rest`     | the props of `<div>`                     |            | spread on the element                                 |

## Parts

| Part              | Element  | Class                   |                                                                                                |
| ----------------- | -------- | ----------------------- | ---------------------------------------------------------------------------------------------- |
| `Popover.Anchor`  | `div`    | `margo-popover-anchor`  | wraps the trigger and the popover: the positioning box                                         |
| `Popover.Trigger` | `button` | `margo-button`          | rib-ui's `Popover.Trigger` dressed as a [Button](./button.md): `expanded` sets `aria-expanded` |
| `Popover.Content` | `div`    | `margo-popover-content` | the scrolling content, 16rem wide, 14rem high at most                                          |

## Data attributes

From rib-ui: `data-open` while open, `data-placement`, `data-align`.

## Behavior

- Positioned with CSS only, `position: absolute` inside `Popover.Anchor`: it doesn't flip or shift to stay on screen.
- A pointer down inside the popover or inside its anchor doesn't close it.
- Closing waits for its animation before unmounting the children: rib-ui does it.
- Fades and scales in and out.
- Removed in 8.0: `as` on the parts (use `render`) and `Popover.Body` (now `Popover.Content`).

Class: `margo-popover`.

Stylesheet: `margo-ui/popover.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Popover.Anchor>
  <Popover.Trigger expanded={open} onClick={() => setOpen(!open)}>
    <Button.Label>Sort</Button.Label>
  </Popover.Trigger>
  <Popover open={open} onClose={() => setOpen(false)} align="start">
    <Popover.Content>
      <Item>
        <Item.Label>Newest</Item.Label>
      </Item>
    </Popover.Content>
  </Popover>
</Popover.Anchor>
```
