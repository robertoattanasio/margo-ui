# Sheet

A panel that slides in from an edge, with a body and a footer. It goes inside the `Layer.Content` of a [Layer](./layer.md). Built on Base UI's `Dialog.Popup`.

```ts
Sheet(props: SheetProps): JSX.Element
```

| Prop        | Type                                     | Required | Default   |                                    |
| ----------- | ---------------------------------------- | -------- | --------- | ---------------------------------- |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"right"` | the edge it slides from            |
| `render`    | `ReactElement`                           |          | `<div />` | the element to render in its place |
| `...rest`   | `ComponentProps<"div">`                  |          |           | spread on the element              |

Type: `SheetPlacement`.

## Parts

| Part           | Element | Class                | Built on |                             |
| -------------- | ------- | -------------------- | -------- | --------------------------- |
| `Sheet.Body`   | `div`   | `margo-sheet-body`   |          | the scrolling content       |
| `Sheet.Footer` | `div`   | `margo-sheet-footer` |          | actions, aligned to the end |

Both parts take:

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

A [Header](./header.md) before the body gives it a title.

## Data attributes

| Attribute                                  |                                                              |
| ------------------------------------------ | ------------------------------------------------------------ |
| `data-margo-placement`                     | `placement`                                                  |
| `data-margo-travel`                        | always `"true"`: tells the layer it slides instead of fading |
| `data-open`, `data-closed`                 | whether the layer is open                                    |
| `data-starting-style`, `data-ending-style` | present while it enters, and while it leaves                 |

## Behavior

- Sheet is the popup of its layer: it has `role="dialog"` and takes the focus when the layer opens. Opening, closing, the backdrop and the focus belong to [Layer](./layer.md), and it can't be used outside one.
- Name it: `aria-labelledby` pointing at the `id` of its title, or `aria-label`.
- It starts off screen, on its side, and slides in in 450ms; closing, it slides back out before the layer unmounts it.
- Left and right: full height, 85% wide up to `26rem`. Top and bottom: full width, up to 40% high.
- A `border` token wide border on the side facing the page, a `main` background.
- Its content is a column: the body takes the space left and scrolls, the footer has a border on top and `0.5rem` between its buttons.
- Its transition drops to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-sheet`.

Stylesheet: `margo-ui/sheet.css`, which imports no other stylesheet. A sheet always needs `margo-ui/layer.css` too.

## Example

```tsx
<Layer open={open} onOpenChange={setOpen}>
  <Layer.Content>
    <Sheet placement="left" aria-labelledby="menu-title">
      <Header>
        <Header.Title id="menu-title">Menu</Header.Title>
      </Header>
      <Sheet.Body>…</Sheet.Body>
    </Sheet>
  </Layer.Content>
</Layer>
```
