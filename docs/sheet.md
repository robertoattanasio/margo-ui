# Sheet

A panel that slides in from an edge, with a body and a footer. Put it inside a [Layer](./layer.md).

```ts
Sheet(props: SheetProps): JSX.Element
```

| Prop        | Type                                     | Required | Default   |                                    |
| ----------- | ---------------------------------------- | -------- | --------- | ---------------------------------- |
| `render`    | `ReactElement`                           |          | `<div />` | the element to render in its place |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"right"` | the edge it slides from            |
| `...rest`   | `ComponentProps<"div">`                  |          |           | spread on the element              |

Type: `SheetPlacement`.

## Parts

| Part           | Element | Class                |                             |
| -------------- | ------- | -------------------- | --------------------------- |
| `Sheet.Body`   | `div`   | `margo-sheet-body`   | the scrolling content       |
| `Sheet.Footer` | `div`   | `margo-sheet-footer` | actions, aligned to the end |

Both parts take `render`, default `<div />`, and the props of `<div>`.

## Data attributes

| Attribute              |                                                              |
| ---------------------- | ------------------------------------------------------------ |
| `data-margo-placement` | `placement`                                                  |
| `data-margo-travel`    | always `"true"`: tells the Layer it slides instead of fading |

## Behavior

- Slides in, in 450ms, when an open `<dialog>` with `data-open` contains it, such as a Layer, and out when `data-open` goes.
- Left and right: full height, 85% wide up to `26rem`. Top and bottom: full width, up to 40% high.
- A `border` token wide border on the side facing the page, a `main` background.
- Its content is a column: the body takes the space left and scrolls, the footer has a border on top.
- Its transition drops to `1ms` under `prefers-reduced-motion: reduce`.
- No client code: it works from Server Components.

Class: `margo-sheet`.

Stylesheet: `margo-ui/sheet.css`, which imports no other stylesheet.

## Example

```tsx
<Layer open={open} onClose={close}>
  <Sheet placement="left">
    <Header>
      <Header.Title>Menu</Header.Title>
    </Header>
    <Sheet.Body>…</Sheet.Body>
  </Sheet>
</Layer>
```
