# Label

A form label.

```ts
Label(props: LabelProps): JSX.Element
```

| Prop       | Type                      | Required | Default     |                                                                                 |
| ---------- | ------------------------- | -------- | ----------- | ------------------------------------------------------------------------------- |
| `render`   | `ReactElement`            |          | `<label />` | the element to render in its place                                              |
| `disabled` | `boolean`                 |          | `false`     | dims it                                                                         |
| `spaced`   | `boolean`                 |          | `false`     | an indent and a padding below, to sit above a field with no gap between the two |
| `...rest`  | `ComponentProps<"label">` |          |             | spread on the element                                                           |

## Data attributes

| Attribute             |                                               |
| --------------------- | --------------------------------------------- |
| `data-margo-disabled` | `disabled`, always set: `"true"` or `"false"` |
| `data-margo-spaced`   | `spaced`, always set: `"true"` or `"false"`   |

## Behavior

- Small muted uppercase text, spaced out, on one line that ends with an ellipsis.
- Spaced, it gets `0.875rem` of indent on the left and `0.25rem` below.
- Point it at a control with `htmlFor` and the control's `id`: an `Input.Control`, a `TextArea.Control`, a `Select.Trigger`, a [Checkbox](./checkbox.md), a [Toggle](./toggle.md) or a [Radio](./radio.md). A click on the label then focuses the field, or toggles the control, and the field shows its hover while the pointer is on the label: spaced, the label touches the field, so the two read as one surface.
- Disabled, it is dimmed to 40% opacity. It's only a look: the field it names is disabled on its own.
- No client code: it works from Server Components.

Class: `margo-label`.

Stylesheet: `margo-ui/label.css`, which imports no other stylesheet.

## Example

```tsx
<Label spaced htmlFor="email">
  email
</Label>
<Input>
  <Input.Control id="email" />
</Input>
```
