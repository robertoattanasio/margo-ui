# Dialog

The box of a modal dialog, with a body and a footer. Put it inside a [Layer](./layer.md).

```ts
Dialog(props: DialogProps): JSX.Element
```

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

## Parts

| Part            | Element | Class                 | Built on |                             |
| --------------- | ------- | --------------------- | -------- | --------------------------- |
| `Dialog.Body`   | `div`   | `margo-dialog-body`   |          | the scrolling content       |
| `Dialog.Footer` | `div`   | `margo-dialog-footer` |          | actions, aligned to the end |

Both parts take:

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

## Behavior

- Dialog only draws the box. Opening, closing, the backdrop and focus belong to `Layer`.
- The box is as wide as the layer minus `1rem` on each side, and at most as high: set a `max-width` from the project for a narrower one.
- A `main` background, a `border` token wide border, the radius and a light shadow. Its content is a column: the body takes the space left and scrolls, the footer has a border on top.
- Inside a `Layer`, as its direct child, it fades in and out with it. It carries `data-layer-exit`, so the layer waits for its fade before closing.
- No client code: it works from Server Components.

Class: `margo-dialog`.

Stylesheet: `margo-ui/dialog.css`, which imports no other stylesheet.

## Example

```tsx
<Layer open={open} onClose={close}>
  <Dialog role="document" aria-labelledby="delete-title">
    <Header>
      <Header.Title id="delete-title">Delete project</Header.Title>
    </Header>
    <Dialog.Body>This can't be undone.</Dialog.Body>
    <Dialog.Footer>
      <Button onClick={close}>
        <Button.Label>Cancel</Button.Label>
      </Button>
      <Button onClick={remove}>
        <Button.Label>Delete</Button.Label>
      </Button>
    </Dialog.Footer>
  </Dialog>
</Layer>
```
