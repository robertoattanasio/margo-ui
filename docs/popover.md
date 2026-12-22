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

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                  | Class                      | Built on                         |                                                                                  |
| --------------------- | -------------------------- | -------------------------------- | -------------------------------------------------------------------------------- |
| `Popover.Trigger`     | `margo-button`             | `Popover.Trigger` of Base UI     | opens it; renders a [Button](./button.md)                                        |
| `Popover.Portal`      |                            | `Popover.Portal` of Base UI      | moves the panel to the end of `<body>`, or to its `container`                    |
| `Popover.Backdrop`    |                            | `Popover.Backdrop` of Base UI    | a layer under the panel, with no look                                            |
| `Popover.Positioner`  | `margo-popover-positioner` | `Popover.Positioner` of Base UI  | places the panel; `sideOffset` is `4` unless you set it                          |
| `Popover.Popup`       | `margo-popover`            | `Popover.Popup` of Base UI       | the panel                                                                        |
| `Popover.Arrow`       |                            | `Popover.Arrow` of Base UI       | an arrow toward the trigger, with no look                                        |
| `Popover.Viewport`    |                            | `Popover.Viewport` of Base UI    | animates the content when several triggers share one popover                     |
| `Popover.Title`       |                            | `Popover.Title` of Base UI       | the title that names it; a `div`, not Base UI's heading, unless you set `render` |
| `Popover.Description` |                            | `Popover.Description` of Base UI | the text that describes the panel                                                |
| `Popover.Close`       | `margo-button`             | `Popover.Close` of Base UI       | closes it; renders a [Button](./button.md)                                       |

`Popover.Trigger` and `Popover.Close` also take every prop of [Button](./button.md), such as `active` and `busy`, which Base UI hands to the Button. Your own `render` takes the place of the Button: `render={<ButtonMicro />}`, or `render={<div />}` with `nativeButton={false}`.

Where the panel goes, how far from the trigger and on which side are the props of `Popover.Portal` (`container`) and `Popover.Positioner` (`side`, `align`, `sideOffset`, `collisionPadding` and the rest): see Base UI's docs.

## Data attributes

| Attribute                                  | On          |                                              |
| ------------------------------------------ | ----------- | -------------------------------------------- |
| `data-popup-open`                          | the trigger | present while the popover is open            |
| `data-open`, `data-closed`                 | the popup   | whether it is open                           |
| `data-starting-style`, `data-ending-style` | the popup   | present while it enters, and while it leaves |
| `data-side`, `data-align`                  | the popup   | where it ended up, after Base UI placed it   |

The trigger also has `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`.

## Behavior

- `Popover.createHandle()` makes a handle: given to the root and to a `Popover.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `PopoverHandle`. A `payload` given to the trigger reaches the popover through a function as its children: `{({ payload }) => …}`.
- Not controlled, the trigger opens and closes it. Controlled, with `open` and `onOpenChange`, the same things ask and your state decides: any button of yours can open it too.
- A click outside, `Escape`, a second click on the trigger, `Popover.Close` and the focus leaving it close it. To keep it open in one of those cases, ignore that `reason` in `onOpenChange`.
- Opening moves the focus to the first element inside that can take it; closing gives it back to the trigger. The page stays usable while it is open.
- It is in the page only while open: it mounts on opening, and unmounts when its closing transition ends.
- The positioner places it `4px` from the trigger, at `z-index: 110`. Base UI places it: it moves to the other side when there is no room, and stays inside the viewport.
- A `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode. Never wider than the viewport minus `2rem`.
- The popup is `16rem` wide and `14rem` high at most, then it scrolls. It is a column with `0.25rem` between its children and `0.5rem` of padding: made for a list of [ButtonMenu](./button-menu.md)s, whose stylesheet you import next to this one.
- Fades in and scales up from 98%, from the side of the trigger, in 450ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.
- For a list of actions, with arrow keys and the roles of a menu, use [Menu](./menu.md).

Class: `margo-popover`, on the popup.

Stylesheet: `margo-ui/popover.css`, which brings `margo-ui/button.css`.

## Example

```tsx
<Popover>
  <Popover.Trigger>
    <Button.Label>sort</Button.Label>
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner align="start">
      <Popover.Popup>
        <ButtonMenu active>
          <ButtonMenu.Label>Newest</ButtonMenu.Label>
        </ButtonMenu>
        <ButtonMenu>
          <ButtonMenu.Label>Oldest</ButtonMenu.Label>
        </ButtonMenu>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Popover.createHandle();

<Popover.Trigger handle={handle}>
  <Button.Label>open</Button.Label>
</Popover.Trigger>

<Popover handle={handle}>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>Opened from elsewhere.</Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover>;
```

A trigger dressed as a [ButtonMicro](./button-micro.md), with the panel kept inside your own element:

```tsx
<Popover>
  <Popover.Trigger render={<ButtonMicro />}>menu</Popover.Trigger>
  <Popover.Portal container={navRef}>
    <Popover.Positioner align="start">
      <Popover.Popup>…</Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover>
```
