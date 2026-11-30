# Spinner

A spinning loader.

```ts
Spinner(props: SpinnerProps): JSX.Element
```

| Prop      | Type              | Default     |                                    |
| --------- | ----------------- | ----------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<span />}` by default |
| `label`   | `string`          | `"Loading"` | its accessible name                |
| `...rest` | the props of the element |             | spread on the element              |

## Behavior

- Has `role="status"` and `aria-label`. An `aria-label` passed as a prop wins over `label`.
- Draws with `currentColor`.

Class: `margo-spinner`.

Stylesheet: `margo-ui/spinner.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Spinner label="Saving" />
```
