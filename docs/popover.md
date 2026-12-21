# Popover

A floating panel next to the button that opens it. Built on Base UI's `Popover`.

```ts
Popover(props: PopoverProps): JSX.Element
```

| Prop                   | Type                                    | Required | Default |                                                                                                                                     |
| ---------------------- | --------------------------------------- | -------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `open`                 | `boolean`                               |          |         | whether it is open, when controlled                                                                                                 |
| `defaultOpen`          | `boolean`                               |          | `false` | whether it starts open, when not controlled                                                                                         |
| `onOpenChange`         | `(open: boolean, eventDetails) => void` |          |         | called when it asks to open or close                                                                                                |
| `onOpenChangeComplete` | `(open: boolean) => void`               |          |         | called when the popover has finished opening or closing, transitions included                                                       |
| `modal`                | `boolean \| "trap-focus"`               |          | `false` | `false`: the page stays usable. `true`: the page doesn't scroll and takes no pointer. `"trap-focus"`: only the focus is kept inside |
| `actionsRef`           | `RefObject<{ close, unmount }>`         |          |         | Base UI's imperative actions: `close()` closes it from code                                                                         |
| `handle`               | `PopoverHandle`                         |          |         | a handle made with `Popover.createHandle()`, to open it from a trigger written elsewhere                                            |
| `triggerId`            | `string \| null`                        |          |         | the `id` of the trigger it belongs to, when controlled with several triggers                                                        |
| `defaultTriggerId`     | `string \| null`                        |          |         | the same, next to `defaultOpen`                                                                                                     |
| `children`             | `ReactNode`                             |          |         | the parts                                                                                                                           |

`eventDetails` is Base UI's. `eventDetails.reason` says why: `"trigger-press"`, `"close-press"`, `"outside-press"`, `"escape-key"`, `"focus-out"`, `"trigger-hover"`, `"trigger-focus"`, `"imperative-action"` or `"none"`. `eventDetails.cancel()` stops the change, so it stays as it is.

Types: `PopoverPlacement`, `PopoverAlign`.

## Parts

| Part              | Element  | Class                   | Built on                                              |                                               |
| ----------------- | -------- | ----------------------- | ----------------------------------------------------- | --------------------------------------------- |
| `Popover.Trigger` | `button` | `margo-button`          | `Popover.Trigger` of Base UI                          | opens it; dressed as a [Button](./button.md)  |
| `Popover.Content` | `div`    | `margo-popover-content` | `Popover.Portal`, `Positioner` and `Popup` of Base UI | the panel and its scrolling content           |
| `Popover.Close`   | `button` | `margo-button`          | `Popover.Close` of Base UI                            | closes it; dressed as a [Button](./button.md) |

`Popover.Trigger` and `Popover.Close` take every prop of [Button](./button.md) except `render`: they are always a `<button>`. `Popover.Trigger` also takes:

| Prop      | Type            | Required | Default |                                                                            |
| --------- | --------------- | -------- | ------- | -------------------------------------------------------------------------- |
| `handle`  | `PopoverHandle` |          |         | the handle of the popover it opens, when the trigger is written outside it |
| `payload` | `unknown`       |          |         | a value handed to the popover when this trigger opens it                   |

`Popover.Content` takes:

| Prop        | Type                                     | Required | Default    |                                                 |
| ----------- | ---------------------------------------- | -------- | ---------- | ----------------------------------------------- |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"bottom"` | the side of the trigger                         |
| `align`     | `"start" \| "center" \| "end"`           |          | `"center"` | the alignment along that side                   |
| `...rest`   | `ComponentProps<"div">`                  |          |            | spread on the content, the element that scrolls |

## Structure

`Popover` renders no element. `Popover.Content` renders three, in a portal at the end of `<body>`:

| Element                        | Class                      | Base UI part         |
| ------------------------------ | -------------------------- | -------------------- |
| `<div>`                        | `margo-popover-positioner` | `Popover.Positioner` |
| `<div role="dialog">`, the box | `margo-popover`            | `Popover.Popup`      |
| `<div>`, the content           | `margo-popover-content`    |                      |

## Data attributes

| Attribute                                  | On          |                                              |
| ------------------------------------------ | ----------- | -------------------------------------------- |
| `data-popup-open`                          | the trigger | present while the popover is open            |
| `data-open`, `data-closed`                 | the box     | whether it is open                           |
| `data-starting-style`, `data-ending-style` | the box     | present while it enters, and while it leaves |
| `data-side`, `data-align`                  | the box     | where it ended up, after Base UI placed it   |

The trigger also has `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`.

## Behavior

- `Popover.createHandle()` makes a handle: given to the root and to a `Popover.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `PopoverHandle`. A `payload` given to the trigger reaches the popover through a function as its children: `{({ payload }) => …}`.
- Not controlled, the trigger opens and closes it. Controlled, with `open` and `onOpenChange`, the same things ask and your state decides: any button of yours can open it too.
- A click outside, `Escape`, a second click on the trigger, `Popover.Close` and the focus leaving it close it. To keep it open in one of those cases, ignore that `reason` in `onOpenChange`.
- Opening moves the focus to the first element inside that can take it; closing gives it back to the trigger. The page stays usable while it is open.
- It is in the page only while open: it mounts on opening, and unmounts when its closing transition ends.
- Placed `4px` from the trigger, at `z-index: 110`. Base UI places it: it moves to the other side when there is no room, and stays inside the viewport.
- A `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode. Never wider than the viewport minus `2rem`.
- The content is `16rem` wide and `14rem` high at most, then it scrolls. It is a column with `0.25rem` between its children and `0.5rem` of padding: made for a list of [Item](./item.md)s.
- Fades in and scales up from 98%, from the side of the trigger, in 450ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.
- For a list of actions, with arrow keys and the roles of a menu, use [Menu](./menu.md).

Class: `margo-popover`, on the box.

Stylesheet: `margo-ui/popover.css`, which brings `margo-ui/button.css`.

## Example

```tsx
<Popover>
  <Popover.Trigger>
    <Button.Label>sort</Button.Label>
  </Popover.Trigger>
  <Popover.Content align="start">
    <Item active>
      <Item.Label>Newest</Item.Label>
    </Item>
    <Item>
      <Item.Label>Oldest</Item.Label>
    </Item>
  </Popover.Content>
</Popover>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Popover.createHandle();

<Popover.Trigger handle={handle}>
  <Button.Label>open</Button.Label>
</Popover.Trigger>

<Popover handle={handle}>
  <Popover.Content>Opened from elsewhere.</Popover.Content>
</Popover>;
```
