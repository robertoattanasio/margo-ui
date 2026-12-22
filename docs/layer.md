# Layer

A full-screen modal layer with a backdrop. It holds a [Dialog](./dialog.md), a [Sheet](./sheet.md), or anything else. Built on Base UI's `Dialog`.

```ts
Layer(props: LayerProps): JSX.Element
```

| Prop                      | Type                                        | Required | Default |                                                                                                                                                   |
| ------------------------- | ------------------------------------------- | -------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`                    | `boolean`                                   |          |         | whether it is open, when controlled                                                                                                               |
| `defaultOpen`             | `boolean`                                   |          | `false` | whether it starts open, when not controlled                                                                                                       |
| `onOpenChange`            | `(open: boolean, eventDetails) => void`     |          |         | called when it asks to open or close                                                                                                              |
| `onOpenChangeComplete`    | `(open: boolean) => void`                   |          |         | called when the layer has finished opening or closing, transitions included                                                                       |
| `modal`                   | `boolean \| "trap-focus"`                   |          | `true`  | `true`: focus is trapped, the page doesn't scroll and takes no pointer. `"trap-focus"`: only the focus is trapped. `false`: the page stays usable |
| `disablePointerDismissal` | `boolean`                                   |          | `false` | a click on the backdrop doesn't close it                                                                                                          |
| `actionsRef`              | `RefObject<{ close, unmount }>`             |          |         | Base UI's imperative actions: `close()` closes it from code                                                                                       |
| `handle`                  | `LayerHandle`                               |          |         | a handle made with `Layer.createHandle()`, to open it from a trigger written elsewhere                                                            |
| `triggerId`               | `string \| null`                            |          |         | the `id` of the trigger it belongs to, when controlled with several triggers                                                                      |
| `defaultTriggerId`        | `string \| null`                            |          |         | the same, next to `defaultOpen`                                                                                                                   |
| `children`                | `ReactNode \| (({ payload }) => ReactNode)` |          |         | the parts, or a function that receives the `payload` of the trigger and returns them                                                              |

`eventDetails` is Base UI's. `eventDetails.reason` says why: `"trigger-press"`, `"close-press"`, `"outside-press"` for the backdrop, `"escape-key"`, `"focus-out"`, `"imperative-action"` or `"none"`. `eventDetails.cancel()` stops the change, so it stays as it is.

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                | Class                  | Built on                        |                                                                                  |
| ------------------- | ---------------------- | ------------------------------- | -------------------------------------------------------------------------------- |
| `Layer.Trigger`     | `margo-button`         | `Dialog.Trigger` of Base UI     | opens it; renders a [Button](./button.md)                                        |
| `Layer.Portal`      |                        | `Dialog.Portal` of Base UI      | moves the layer to the end of `<body>`, or to its `container`                    |
| `Layer.Backdrop`    | `margo-layer-backdrop` | `Dialog.Backdrop` of Base UI    | the dark cover over the page, under the popup                                    |
| `Layer.Viewport`    | `margo-layer`          | `Dialog.Viewport` of Base UI    | the full-screen area that holds the popup, in its center                         |
| `Layer.Popup`       | `margo-layer-popup`    | `Dialog.Popup` of Base UI       | the popup, with no look of its own                                               |
| `Layer.Title`       |                        | `Dialog.Title` of Base UI       | the title that names it; a `div`, not Base UI's heading, unless you set `render` |
| `Layer.Description` |                        | `Dialog.Description` of Base UI | the text that describes the popup; a `<p>`                                       |
| `Layer.Close`       | `margo-button`         | `Dialog.Close` of Base UI       | closes it; renders a [Button](./button.md)                                       |

`Layer.Trigger` and `Layer.Close` also take every prop of [Button](./button.md), such as `active` and `busy`, which Base UI hands to the Button. Your own `render` takes the place of the Button: `render={<ButtonMicro />}`, or `render={<div />}` with `nativeButton={false}`.

`Layer` renders no element. `Layer.Backdrop` and `Layer.Viewport` go inside `Layer.Portal`, one after the other. Inside `Layer.Viewport` goes one popup: a [Dialog](./dialog.md), a [Sheet](./sheet.md), or a `Layer.Popup` dressed with `render`. `Dialog` and `Sheet` are popups already: don't wrap them in `Layer.Popup`.

## Data attributes

| Attribute                                  | On                                    |                                              |
| ------------------------------------------ | ------------------------------------- | -------------------------------------------- |
| `data-popup-open`                          | the trigger                           | present while the layer is open              |
| `data-open`, `data-closed`                 | the backdrop, the viewport, the popup | whether it is open                           |
| `data-starting-style`, `data-ending-style` | the backdrop, the viewport, the popup | present while it enters, and while it leaves |

The trigger also has `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`. The popup has `role="dialog"`.

## Behavior

- `Layer.createHandle()` makes a handle: given to the root and to a `Layer.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `LayerHandle`. A `payload` given to the trigger reaches the layer through a function as its children: `{({ payload }) => …}`.
- Not controlled, `Layer.Trigger` opens it and `Layer.Close`, `Escape` or a click on the backdrop close it. Controlled, with `open` and `onOpenChange`, the same things ask and your state decides: any button of yours can open it too.
- To keep it open until the user answers, set `disablePointerDismissal` and ignore `"escape-key"` in `onOpenChange`: see the second example.
- Opening moves the focus inside, to the first element that can take it, and keeps it there. The page behind doesn't scroll and is hidden from assistive technology. Closing gives the focus back to the trigger.
- What is inside `Layer.Portal` is in the page only while the layer is open: it mounts on opening, and unmounts when its closing transition ends.
- The popup, the direct child of `Layer.Viewport`, fades in and out in 450ms, except an element with `data-margo-travel`, such as a Sheet, which slides instead.
- `Layer.Backdrop` is black at 50% with a `4px` blur, fading in and out in 450ms. Left out, the page behind stays visible.
- The backdrop and the viewport are fixed, as large as the screen, at `z-index: 100`. The viewport puts the popup in its center and clips what goes outside.
- Name the dialog: a `Layer.Title` inside the popup names it by itself. Without one, `aria-labelledby` on the popup, pointing at the `id` of its title, or `aria-label`.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-layer`, on the viewport.

Stylesheet: `margo-ui/layer.css`, which brings `margo-ui/button.css`.

## Example

```tsx
<Layer>
  <Layer.Trigger>
    <Button.Label>open</Button.Label>
  </Layer.Trigger>
  <Layer.Portal>
    <Layer.Backdrop />
    <Layer.Viewport>
      <Layer.Popup render={<Card />}>Escape or the backdrop closes it.</Layer.Popup>
    </Layer.Viewport>
  </Layer.Portal>
</Layer>
```

Controlled, and closed only by its own button:

```tsx
<Layer
  open={open}
  disablePointerDismissal
  onOpenChange={(nextOpen, eventDetails) => {
    if (eventDetails.reason !== "escape-key") setOpen(nextOpen);
  }}
>
  <Layer.Portal>
    <Layer.Backdrop />
    <Layer.Viewport>
      <Dialog aria-label="Terms">
        <Dialog.Body>Accept the terms to go on.</Dialog.Body>
        <Dialog.Footer>
          <Layer.Close>
            <Button.Label>accept</Button.Label>
          </Layer.Close>
        </Dialog.Footer>
      </Dialog>
    </Layer.Viewport>
  </Layer.Portal>
</Layer>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Layer.createHandle();

<Layer.Trigger handle={handle}>
  <Button.Label>open</Button.Label>
</Layer.Trigger>

<Layer handle={handle}>
  <Layer.Portal>
    <Layer.Backdrop />
    <Layer.Viewport>
      <Layer.Popup render={<Card />}>Opened from elsewhere.</Layer.Popup>
    </Layer.Viewport>
  </Layer.Portal>
</Layer>;
```
