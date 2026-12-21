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

Type: `TooltipPlacement`.

## Parts

| Part              | Element  | Class                   | Built on                                              |                                   |
| ----------------- | -------- | ----------------------- | ----------------------------------------------------- | --------------------------------- |
| `Tooltip.Trigger` | `button` | `margo-tooltip-trigger` | `Tooltip.Trigger` of Base UI                          | the element the tooltip describes |
| `Tooltip.Content` | `div`    | `margo-tooltip-content` | `Tooltip.Portal`, `Positioner` and `Popup` of Base UI | the bubble                        |

`Tooltip.Trigger` takes:

| Prop      | Type                       | Required | Default      |                                                                            |
| --------- | -------------------------- | -------- | ------------ | -------------------------------------------------------------------------- |
| `render`  | `ReactElement`             |          | `<button />` | the element to render in its place, usually a [Button](./button.md)        |
| `delay`   | `number`                   |          | `400`        | the milliseconds of hover before it shows                                  |
| `handle`  | `TooltipHandle`            |          |              | the handle of the tooltip it shows, when the trigger is written outside it |
| `payload` | `unknown`                  |          |              | a value handed to the tooltip when this trigger shows it                   |
| `...rest` | `ComponentProps<"button">` |          |              | spread on the element                                                      |

`Tooltip.Content` takes:

| Prop        | Type                                     | Required | Default |                         |
| ----------- | ---------------------------------------- | -------- | ------- | ----------------------- |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"top"` | the side of the trigger |
| `...rest`   | `ComponentProps<"div">`                  |          |         | spread on the bubble    |

## Structure

`Tooltip` renders no element. `Tooltip.Content` renders two, in a portal at the end of `<body>`:

| Element             | Class                   | Base UI part         |
| ------------------- | ----------------------- | -------------------- |
| `<div>`             | `margo-tooltip`         | `Tooltip.Positioner` |
| `<div>`, the bubble | `margo-tooltip-content` | `Tooltip.Popup`      |

## Data attributes

| Attribute                                  | On          |                                              |
| ------------------------------------------ | ----------- | -------------------------------------------- |
| `data-popup-open`                          | the trigger | present while the tooltip shows              |
| `data-open`, `data-closed`                 | the bubble  | whether it shows                             |
| `data-starting-style`, `data-ending-style` | the bubble  | present while it enters, and while it leaves |
| `data-side`, `data-align`                  | the bubble  | where it ended up, after Base UI placed it   |

## Behavior

- `Tooltip.createHandle()` makes a handle: given to the root and to a `Tooltip.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `TooltipHandle`. A `payload` given to the trigger reaches the tooltip through a function as its children: `{({ payload }) => …}`.
- Without `render`, the trigger is a bare `<button>` with no look. Pass it the element the tooltip is for: `render={<Button>…</Button>}`.
- A tooltip is only for the eyes: it is not read by a screen reader, and the trigger gets no `aria-describedby`. Give the trigger its own name, an `aria-label` that says what the tooltip says, whenever it holds only an icon.
- Shows after `delay` of hover, and at once on keyboard focus. Leaving the trigger, `Escape` and a click on the trigger hide it.
- It opens on its own; `open` and `onOpenChange` are there to control it.
- Placed `6px` from the trigger, centered on its side, at `z-index: 120`. Base UI places it: it moves to the other side when there is no room, and stays inside the viewport.
- The colors are inverted: an `on-main` bubble with `main` text. The text is `0.75rem`, lowercase and on one line, and fades in and out in 250ms. It is trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, with `0.25rem` of padding above and below, so it sits on the center of the bubble with any font.
- Never takes the pointer.
- Its transition drops to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-tooltip`, on the positioner.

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
  <Tooltip.Content>copy link</Tooltip.Content>
</Tooltip>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Tooltip.createHandle();

<Tooltip.Trigger handle={handle} aria-label="Copy link">
  <MdLink />
</Tooltip.Trigger>

<Tooltip handle={handle}>
  <Tooltip.Content>Opened from elsewhere.</Tooltip.Content>
</Tooltip>;
```
