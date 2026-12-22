# Dialog

The box of a modal dialog, with a body and a footer. It goes inside the `Layer.Viewport` of a [Layer](./layer.md). Built on Base UI's `Dialog.Popup`.

```ts
Dialog(props: DialogProps): JSX.Element
```

| Prop      | Type                                             | Required | Default   |                                    |
| --------- | ------------------------------------------------ | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement \| (props, state) => ReactElement` |          | `<div />` | the element to render in its place |
| `...rest` | every prop of Base UI's `Dialog.Popup`           |          |           | spread on the element              |

## Parts

`Dialog` is Base UI's `Dialog.Popup`, dressed: it takes every prop of it. Its parts are margo-ui's own, plain `div`s with a look.

| Part            | Class                 | Built on |                             |
| --------------- | --------------------- | -------- | --------------------------- |
| `Dialog.Body`   | `margo-dialog-body`   |          | the scrolling content       |
| `Dialog.Footer` | `margo-dialog-footer` |          | actions, aligned to the end |

Both parts take:

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

A [Header](./header.md) before the body gives it a title. The other parts of a dialog are [Layer](./layer.md)'s: `Layer.Title`, `Layer.Description` and `Layer.Close` work inside it.

## Data attributes

| Attribute                                  |                                              |
| ------------------------------------------ | -------------------------------------------- |
| `data-open`, `data-closed`                 | whether the layer is open                    |
| `data-starting-style`, `data-ending-style` | present while it enters, and while it leaves |

## Behavior

- Dialog is the popup of its layer: it has `role="dialog"`, and the focus moves inside it when the layer opens. Opening, closing, the backdrop and the focus belong to [Layer](./layer.md), and it can't be used outside one.
- Name it: a `Layer.Title` inside names it by itself. Without one, `aria-labelledby` pointing at the `id` of its title, or `aria-label`.
- The box is as wide as the layer minus `1rem` on each side, and at most as high: set a `max-width` from the project for a narrower one.
- A `main` background, a `border` token wide border, the radius and a light shadow. Its content is a column: the body takes the space left and scrolls, the footer has a border on top and `0.5rem` between its buttons.
- As the direct child of `Layer.Viewport`, it fades in and out with the layer, in 450ms.
- Close it from inside with `Layer.Close`, or from your own state when the layer is controlled.

Class: `margo-dialog`.

Stylesheet: `margo-ui/dialog.css`, which imports no other stylesheet. A dialog always needs `margo-ui/layer.css` too.

## Example

```tsx
<Layer>
  <Layer.Trigger>
    <Button.Label>delete</Button.Label>
  </Layer.Trigger>
  <Layer.Portal>
    <Layer.Backdrop />
    <Layer.Viewport>
      <Dialog aria-labelledby="delete-title">
        <Header>
          <Header.Title id="delete-title">Delete project</Header.Title>
        </Header>
        <Dialog.Body>This can't be undone.</Dialog.Body>
        <Dialog.Footer>
          <Layer.Close>
            <Button.Label>cancel</Button.Label>
          </Layer.Close>
          <Layer.Close active onClick={remove}>
            <Button.Label>delete</Button.Label>
          </Layer.Close>
        </Dialog.Footer>
      </Dialog>
    </Layer.Viewport>
  </Layer.Portal>
</Layer>
```
