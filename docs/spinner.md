# Spinner

A spinning loader.

```ts
Spinner(props: SpinnerProps): JSX.Element
```

| Prop      | Type                     | Required | Default     |                                    |
| --------- | ------------------------ | -------- | ----------- | ---------------------------------- |
| `render`  | `ReactElement`           |          | `<span />`  | the element to render in its place |
| `label`   | `string`                 |          | `"Loading"` | its accessible name                |
| `...rest` | `ComponentProps<"span">` |          |             | spread on the element              |

## Behavior

- Has `role="status"` and `aria-label`. An `aria-label` passed as a prop wins over `label`.
- Draws an SVG ring, class `margo-spinner-icon`, with `currentColor`: a faint full circle and a quarter arc. `children` passed as a prop replace it.
- A `1rem` square that turns once a second, without end.
- Put it inside a busy [Button](./button.md) to show that something is happening: `busy` itself changes nothing in the look.
- No client code: it works from Server Components.

Class: `margo-spinner`.

Stylesheet: `margo-ui/spinner.css`, which imports no other stylesheet.

## Example

```tsx
<Spinner label="Saving" />
```
