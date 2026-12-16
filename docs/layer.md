# Layer

A full-screen modal `<dialog>` with a backdrop. It holds a [Dialog](./dialog.md), a [Sheet](./sheet.md), or anything else, and keeps it mounted until its closing animation ends. Built on rib-ui's `Layer`.

```ts
Layer(props: LayerProps): JSX.Element
```

| Prop          | Type                                                     | Required | Default      |                                                        |
| ------------- | -------------------------------------------------------- | -------- | ------------ | ------------------------------------------------------ |
| `open`        | `boolean`                                                |          | `false`      | whether it's open                                      |
| `onClose`     | `() => void`                                             |          |              | asked to close, by `Escape` or a click on the backdrop |
| `dismissible` | `boolean`                                                |          | `true`       | whether `Escape` and the backdrop ask to close         |
| `render`      | `ReactElement`                                           |          | `<dialog />` | the element to render in its place                     |
| `...rest`     | `ComponentProps<"dialog">`, without `open` and `onClose` |          |              | spread on the element                                  |

## Data attributes

| Attribute         |                                         |
| ----------------- | --------------------------------------- |
| `data-layer-open` | set while `open` is `true`, from rib-ui |

## Behavior

- `open` is controlled: the layer never closes itself. `Escape` and a click outside its children call `onClose`, and the parent sets `open` to `false`. With `dismissible={false}` neither does anything.
- Opening calls `showModal()`: the page behind is inert and focus moves inside. The page doesn't scroll while it's open: `html` gets `overflow: clip`.
- Closing removes `data-layer-open` first, waits for the layer's own animations, its backdrop and the elements inside marked `data-layer-exit`, then closes the dialog and unmounts the children. `Dialog` and `Sheet` carry the mark; write it on an element of yours to hold the close for its animation. Until then it keeps showing the children of its last open render.
- Opening, closing, `Escape`, the backdrop click and the wait for the closing animation are rib-ui's.
- Its direct children fade in and out in 450ms, except an element with `data-margo-travel`, such as a Sheet, which slides.
- The backdrop is black at 50% with a 4px blur, fading in and out, on `::backdrop`. Styles key on `data-layer-open`, so the layer animates out while still modal.
- Fixed, full viewport, `z-index: 100`, children centered. Closed, it ignores the pointer.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.
- Without `<dialog>` support, children mount and unmount with `open`. `isMargoLayerSupported()`, exported by the package, tells whether it's supported.
- Never hidden with `visibility`: `showModal()` could not move the focus inside.

Class: `margo-layer`.

Stylesheet: `margo-ui/layer.css`, which brings `rib-ui/layer.css`.

## Example

```tsx
<Layer open={open} onClose={() => setOpen(false)}>
  <Dialog>…</Dialog>
</Layer>
```
