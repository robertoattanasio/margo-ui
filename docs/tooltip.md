# Tooltip

A small bubble shown next to its trigger, on hover and on keyboard focus. Built on Base UI's `Tooltip`.

```ts
Tooltip(props: TooltipProps): JSX.Element
```

| Prop                    | Type                                    | Required | Default  |                                                                                                                                      |
| ----------------------- | --------------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `open`                  | `boolean`                               |          |          | whether it is open, when controlled                                                                                                  |
| `defaultOpen`           | `boolean`                               |          | `false`  | whether it starts open, when not controlled                                                                                          |
| `onOpenChange`          | `(open: boolean, eventDetails) => void` |          |          | called when it asks to open or close                                                                                                 |
| `onOpenChangeComplete`  | `(open: boolean) => void`               |          |          | called when the tooltip has finished opening or closing, transitions included                                                        |
| `disabled`              | `boolean`                               |          | `false`  | it never shows                                                                                                                       |
| `disableHoverablePopup` | `boolean`                               |          | `false`  | Base UI's: whether moving the pointer onto the bubble closes it. The kit's bubble never takes the pointer, so it makes no difference |
| `trackCursorAxis`       | `"none" \| "x" \| "y" \| "both"`        |          | `"none"` | the bubble follows the pointer along an axis                                                                                         |
| `actionsRef`            | `RefObject<{ close, unmount }>`         |          |          | Base UI's imperative actions: `close()` closes it from code                                                                          |
| `handle`                | `TooltipHandle`                         |          |          | a handle made with `Tooltip.createHandle()`, to open it from a trigger written elsewhere                                             |
| `triggerId`             | `string \| null`                        |          |          | the `id` of the trigger it belongs to, when controlled with several triggers                                                         |
| `defaultTriggerId`      | `string \| null`                        |          |          | the same, next to `defaultOpen`                                                                                                      |
| `children`              | `ReactNode`                             |          |          | the parts                                                                                                                            |

`eventDetails` is Base UI's. `eventDetails.reason` says why: `"trigger-hover"`, `"trigger-focus"`, `"trigger-press"`, `"outside-press"`, `"escape-key"`, `"disabled"`, `"imperative-action"` or `"none"`. `eventDetails.cancel()` stops the change, so it stays as it is.

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                 | Class                      | Built on                        |                                                                                               |
| -------------------- | -------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------- |
| `Tooltip.Provider`   |                            | `Tooltip.Provider` of Base UI   | groups the tooltips inside it: once one shows, the next ones show at once; renders no element |
| `Tooltip.Trigger`    | `margo-tooltip-trigger`    | `Tooltip.Trigger` of Base UI    | the element the tooltip describes                                                             |
| `Tooltip.Portal`     |                            | `Tooltip.Portal` of Base UI     | moves the bubble to the end of `<body>`, or to its `container`                                |
| `Tooltip.Positioner` | `margo-tooltip-positioner` | `Tooltip.Positioner` of Base UI | places the bubble; `side` is `"top"` and `sideOffset` is `6` unless you set them              |
| `Tooltip.Popup`      | `margo-tooltip`            | `Tooltip.Popup` of Base UI      | the bubble                                                                                    |
| `Tooltip.Arrow`      |                            | `Tooltip.Arrow` of Base UI      | an arrow toward the trigger, with no look                                                     |
| `Tooltip.Viewport`   |                            | `Tooltip.Viewport` of Base UI   | animates the content when several triggers share one tooltip                                  |

`Tooltip.Trigger` is not dressed as a Button: it is a `<button>` with no look. Its `render` takes the element the tooltip is for: `render={<Button>…</Button>}`. `delay` is the milliseconds of hover before the tooltip shows: Base UI's `600`, unless the trigger or a `Tooltip.Provider` around it sets another.

Where the bubble goes, how far from the trigger and on which side are the props of `Tooltip.Portal` (`container`) and `Tooltip.Positioner` (`side`, `align`, `sideOffset`, `collisionPadding` and the rest): see Base UI's docs.

## Data attributes

| Attribute                                  | On          |                                              |
| ------------------------------------------ | ----------- | -------------------------------------------- |
| `data-popup-open`                          | the trigger | present while the tooltip shows              |
| `data-open`, `data-closed`                 | the popup   | whether it shows                             |
| `data-starting-style`, `data-ending-style` | the popup   | present while it enters, and while it leaves |
| `data-side`, `data-align`                  | the popup   | where it ended up, after Base UI placed it   |

## Behavior

- `Tooltip.createHandle()` makes a handle: given to the root and to a `Tooltip.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `TooltipHandle`. A `payload` given to the trigger reaches the tooltip through a function as its children: `{({ payload }) => …}`.
- Without `render`, the trigger is a bare `<button>` with no look. Pass it the element the tooltip is for: `render={<Button>…</Button>}`.
- A tooltip is only for the eyes: it is not read by a screen reader, and the trigger gets no `aria-describedby`. Give the trigger its own name, an `aria-label` that says what the tooltip says, whenever it holds only an icon.
- Shows after `delay` of hover, and at once on keyboard focus. Leaving the trigger, `Escape` and a click on the trigger hide it.
- It opens on its own; `open` and `onOpenChange` are there to control it.
- The positioner places it above the trigger, `6px` away and centered, at `z-index: 120`. Base UI places it: it moves to the other side when there is no room, and stays inside the viewport.
- The colors are inverted: an `on-main` bubble with `main` text and the extra small radius. The text is `0.75rem`, lowercase and on one line, and fades in and out in 250ms. It is trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, with `0.25rem` of padding above and below and `0.5rem` on its sides, so it sits on the center of the bubble with any font.
- Never takes the pointer.
- Its transition drops to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-tooltip`, on the popup.

Stylesheet: `margo-ui/tooltip.css`, which imports no other stylesheet.

## Example

```tsx
<Tooltip>
  <Tooltip.Trigger
    render={
      <Button aria-label="Copy link" onClick={copy}>
        <Button.Icon>
          <MdLink />
        </Button.Icon>
      </Button>
    }
  />
  <Tooltip.Portal>
    <Tooltip.Positioner>
      <Tooltip.Popup>copy link</Tooltip.Popup>
    </Tooltip.Positioner>
  </Tooltip.Portal>
</Tooltip>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Tooltip.createHandle();

<Tooltip.Trigger handle={handle} aria-label="Copy link">
  <MdLink />
</Tooltip.Trigger>

<Tooltip handle={handle}>
  <Tooltip.Portal>
    <Tooltip.Positioner>
      <Tooltip.Popup>Opened from elsewhere.</Tooltip.Popup>
    </Tooltip.Positioner>
  </Tooltip.Portal>
</Tooltip>;
```

Under the trigger, with a shorter delay:

```tsx
<Tooltip>
  <Tooltip.Trigger delay={100} render={<ButtonMicro />}>
    info
  </Tooltip.Trigger>
  <Tooltip.Portal>
    <Tooltip.Positioner side="bottom">
      <Tooltip.Popup>more about this</Tooltip.Popup>
    </Tooltip.Positioner>
  </Tooltip.Portal>
</Tooltip>
```
