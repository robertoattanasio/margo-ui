# Popover

A floating panel placed next to an anchor. Built on rib-ui's `Popover`.

```ts
Popover(props: PopoverProps): JSX.Element
```

| Prop          | Type                                     | Required | Default    |                                                           |
| ------------- | ---------------------------------------- | -------- | ---------- | --------------------------------------------------------- |
| `open`        | `boolean`                                |          | `false`    | whether it's open                                         |
| `onClose`     | `() => void`                             |          |            | asked to close, by `Escape` or a pointer down outside     |
| `dismissible` | `boolean`                                |          | `true`     | whether `Escape` and outside clicks ask to close          |
| `placement`   | `"top" \| "right" \| "bottom" \| "left"` |          | `"bottom"` | the side of the anchor                                    |
| `align`       | `"start" \| "center" \| "end"`           |          | `"center"` | the alignment along that side                             |
| `render`      | `ReactElement`                           |          | `<div />`  | the element to render in its place                        |
| `clickable`   | `boolean`                                |          | `true`     | `false` makes it non-interactive and out of the tab order |
| `...rest`     | `ComponentProps<"div">`                  |          |            | spread on the element                                     |

Types: `PopoverPlacement`, `PopoverAlign`.

## Parts

| Part              | Element  | Class                   | Built on                 |                                                           |
| ----------------- | -------- | ----------------------- | ------------------------ | --------------------------------------------------------- |
| `Popover.Anchor`  | `div`    | `margo-popover-anchor`  | `Popover.Anchor` of rib  | wraps the trigger and the popover: the positioning box    |
| `Popover.Trigger` | `button` | `margo-button`          | `Popover.Trigger` of rib | dressed as a [Button](./button.md)                        |
| `Popover.Content` | `div`    | `margo-popover-content` | `Popover.Content` of rib | the scrolling content, `16rem` wide, `14rem` high at most |

`Popover.Anchor` and `Popover.Content` take:

| Prop        | Type                    | Required | Default   |                                                          |
| ----------- | ----------------------- | -------- | --------- | -------------------------------------------------------- |
| `render`    | `ReactElement`          |          | `<div />` | the element to render in its place                       |
| `clickable` | `boolean`               |          | `true`    | `false` makes it non-interactive, without pointer events |
| `...rest`   | `ComponentProps<"div">` |          |           | spread on the element                                    |

`Popover.Trigger` takes every prop of [Button](./button.md), `render` included: the element you pass becomes the trigger, with the look of the button and its attributes. It also takes:

| Prop       | Type      | Required | Default |                                                                     |
| ---------- | --------- | -------- | ------- | ------------------------------------------------------------------- |
| `expanded` | `boolean` |          | `false` | sets `aria-expanded`; the trigger also has `aria-haspopup="dialog"` |

## Data attributes

From rib-ui: `data-popover-open` while open, `data-popover-placement`, `data-popover-align`.

## Behavior

- Positioned with CSS only, `position: absolute` inside `Popover.Anchor`, `0.25em` away from it and at `z-index: 20`: it doesn't flip or shift to stay on screen.
- `open` is controlled. A pointer down outside the anchor and `Escape` call `onClose`; a pointer down inside the popover or inside its anchor doesn't.
- Closed, it stays in the page, hidden with `visibility` and without pointer events. Closing waits for its animation before unmounting the children: rib-ui does it.
- A `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode. Never wider than the viewport minus `2rem`.
- Fades in and scales up from 98%, from the side of the anchor, in 450ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.
- Removed in 8.0: `as` on the parts (use `render`) and `Popover.Body` (now `Popover.Content`).

Class: `margo-popover`.

Stylesheet: `margo-ui/popover.css`, which brings `rib-ui/popover.css` and `margo-ui/button.css`.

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
