# Toggle

A switch: a native checkbox with `role="switch"`. Built on rib-ui's `Toggle.Control`.

```ts
Toggle(props: ToggleProps): JSX.Element
```

`clickable` and `render` come from rib-ui. Every other prop is spread on the element: the props of `<input>`, without `type` and `role`, `ref` included.

## Custom properties

| Property                | Default |                                     |
| ----------------------- | ------- | ----------------------------------- |
| `--margo-toggle-travel` | `1rem`  | how far the knob moves when checked |

## Behavior

- Controlled or uncontrolled like the native checkbox.
- When checked, the border and the knob turn `--margo-color-primary`.
- Presses down while pressed, unless disabled.

Class: `margo-toggle`.

## Example

```tsx
<Toggle checked={dark} onChange={(event) => setDark(event.target.checked)} aria-label="Dark mode" />
```
