# Dialog

The box of a modal dialog, with a body and a footer. Put it inside a [Layer](./layer.md).

```ts
Dialog(props: DialogProps): JSX.Element
```

| Prop      | Type              | Default |                                    |
| --------- | ----------------- | ------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<div />}` by default |
| `...rest` | the props of the element |         | spread on the element              |

## Parts

| Part            | Element | Class                 |                                         |
| --------------- | ------- | --------------------- | --------------------------------------- |
| `Dialog.Body`   | `div`   | `margo-dialog-body`   | the scrolling content. Takes `render`       |
| `Dialog.Footer` | `div`   | `margo-dialog-footer` | actions, aligned to the end. Takes `render` |

## Behavior

- Dialog only draws the box. Opening, closing, the backdrop and focus belong to `Layer`.
- Inside a `Layer` it fades in and out with it.

Class: `margo-dialog`.

Stylesheet: `margo-ui/dialog.css`, which brings the rib-ui CSS it builds on.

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
