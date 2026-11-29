# Checkbox

A native checkbox, styled, with an indeterminate state. Built on rib-ui's `Checkbox.Control`.

```ts
Checkbox(props: CheckboxProps): JSX.Element
```

| Prop            | Type                                                   | Default |                                                        |
| --------------- | ------------------------------------------------------ | ------- | ------------------------------------------------------ |
| `indeterminate` | `boolean`                                              | `false` | sets the native `indeterminate` property               |
| `clickable`     | `boolean`                                              | `true`  | `false` makes it non-interactive, out of the tab order |
| `render`        | `ReactElement`                                         |         | the element to render in its place                     |
| `...rest`       | the props of `<input>`, without `type`, `ref` included |         | spread on the element                                  |

## Behavior

- Renders `<input type="checkbox">`: controlled or uncontrolled like the native one.
- `indeterminate` has no HTML attribute: rib-ui writes it on the element through the ref.
- Presses down while pressed, unless disabled.

Class: `margo-checkbox`.

## Example

```tsx
<Label>
  <Checkbox checked={all} indeterminate={some && !all} onChange={toggleAll} />
  Select all
</Label>
```
